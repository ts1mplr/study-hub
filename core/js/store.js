window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.Store = (function () {
  const GLOBAL_KEY = "study_hub_v1:global";
  const LEGACY_IT4593_KEY = "it4593_study_v1";
  const saveListeners = [];

  function onSave(fn) {
    if (typeof fn === "function") saveListeners.push(fn);
  }

  function mergeSubjectData(localRaw, remoteRaw) {
    const local = normalizeSubjectData(localRaw);
    const remote = normalizeSubjectData(remoteRaw);
    const merged = {
      answers: {},
      flags: {},
      fcStatus: {},
      theoryRead: {},
      lectureRead: {},
      orders: Object.assign({}, remote.orders, local.orders),
      updatedAt: null
    };

    // Answers: union by question ID; prefer checked > unchecked, newer timestamp when both exist
    const ansKeys = new Set(Object.keys(local.answers).concat(Object.keys(remote.answers)));
    const localNewer = (local.updatedAt || "") >= (remote.updatedAt || "");
    ansKeys.forEach(k => {
      const a = local.answers[k];
      const b = remote.answers[k];
      if (a && !b) merged.answers[k] = a;
      else if (b && !a) merged.answers[k] = b;
      else if (a && b) {
        if (a.checked && !b.checked) merged.answers[k] = a;
        else if (b.checked && !a.checked) merged.answers[k] = b;
        else merged.answers[k] = localNewer ? a : b;
      }
    });

    // Flags & theoryRead: union of true entries
    Object.keys(remote.flags).forEach(k => { if (remote.flags[k]) merged.flags[k] = true; });
    Object.keys(local.flags).forEach(k => { if (local.flags[k]) merged.flags[k] = true; });
    Object.keys(remote.theoryRead).forEach(k => { if (remote.theoryRead[k]) merged.theoryRead[k] = true; });
    Object.keys(local.theoryRead).forEach(k => { if (local.theoryRead[k]) merged.theoryRead[k] = true; });
    Object.keys(remote.lectureRead).forEach(k => { if (remote.lectureRead[k]) merged.lectureRead[k] = true; });
    Object.keys(local.lectureRead).forEach(k => { if (local.lectureRead[k]) merged.lectureRead[k] = true; });

    // Flashcards: prefer "known" over "review" over absent
    const fcKeys = new Set(Object.keys(local.fcStatus).concat(Object.keys(remote.fcStatus)));
    fcKeys.forEach(k => {
      const a = local.fcStatus[k];
      const b = remote.fcStatus[k];
      if (a === "known" || b === "known") merged.fcStatus[k] = "known";
      else merged.fcStatus[k] = a || b;
    });

    merged.updatedAt = localNewer ? (local.updatedAt || remote.updatedAt) : (remote.updatedAt || local.updatedAt);
    return merged;
  }

  function subjectKey(id) {
    return "study_hub_v1:sub:" + id;
  }

  function safeParse(raw) {
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function emptySubjectData() {
    return {
      answers: {},
      flags: {},
      fcStatus: {},
      theoryRead: {},
      lectureRead: {},
      orders: {},
      updatedAt: null
    };
  }

  function normalizeSubjectData(raw) {
    if (!raw || typeof raw !== "object") return emptySubjectData();
    return {
      answers: raw.answers && typeof raw.answers === "object" ? raw.answers : {},
      flags: raw.flags && typeof raw.flags === "object" ? raw.flags : {},
      fcStatus: raw.fcStatus && typeof raw.fcStatus === "object" ? raw.fcStatus : {},
      theoryRead: raw.theoryRead && typeof raw.theoryRead === "object" ? raw.theoryRead : {},
      lectureRead: raw.lectureRead && typeof raw.lectureRead === "object" ? raw.lectureRead : {},
      orders: raw.orders && typeof raw.orders === "object" ? raw.orders : {},
      updatedAt: raw.updatedAt || null
    };
  }

  function loadGlobal() {
    try {
      const parsed = safeParse(localStorage.getItem(GLOBAL_KEY));
      return {
        theme: parsed && (parsed.theme === "dark" || parsed.theme === "light") ? parsed.theme : "light",
        lastSubject: parsed && typeof parsed.lastSubject === "string" ? parsed.lastSubject : null
      };
    } catch (e) {
      return { theme: "light", lastSubject: null };
    }
  }

  function saveGlobal(patch) {
    try {
      const next = Object.assign(loadGlobal(), patch || {});
      localStorage.setItem(GLOBAL_KEY, JSON.stringify(next));
      return next;
    } catch (e) {
      return loadGlobal();
    }
  }

  function loadSubject(id) {
    try {
      const parsed = safeParse(localStorage.getItem(subjectKey(id)));
      return normalizeSubjectData(parsed);
    } catch (e) {
      return emptySubjectData();
    }
  }

  function saveSubject(id, data, opts) {
    const normalized = normalizeSubjectData(data);
    normalized.updatedAt = (opts && opts.preserveTimestamp && normalized.updatedAt)
      ? normalized.updatedAt
      : new Date().toISOString();
    try {
      localStorage.setItem(subjectKey(id), JSON.stringify(normalized));
    } catch (e) {}
    if (!(opts && opts.silent)) {
      saveListeners.forEach(fn => {
        try { fn(id, normalized); } catch (e) {}
      });
    }
    return normalized;
  }

  function migrateLegacyIT4593() {
    try {
      if (localStorage.getItem(subjectKey("it4593"))) return false;
      const legacyRaw = localStorage.getItem(LEGACY_IT4593_KEY);
      if (!legacyRaw) return false;
      const legacy = safeParse(legacyRaw);
      if (!legacy || typeof legacy !== "object") return false;

      saveSubject("it4593", {
        answers: legacy.answers || {},
        flags: legacy.flags || {},
        fcStatus: legacy.fcStatus || {},
        theoryRead: legacy.theoryRead || {},
        orders: legacy.orders || {}
      });

      const globalRaw = localStorage.getItem(GLOBAL_KEY);
      if (!globalRaw && (legacy.theme === "dark" || legacy.theme === "light")) {
        saveGlobal({ theme: legacy.theme });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function computeSubjectSummary(subject) {
    const Registry = window.STUDY_HUB.Registry;
    const allQ = Registry.getAllStaticQuestions(subject);
    const data = loadSubject(subject.id);
    const totalStatic = allQ.length;
    let done = 0, ok = 0, bad = 0;

    allQ.forEach(q => {
      const a = data.answers[q.id];
      if (a && a.checked) {
        done++;
        if (a.ok) ok++;
        else bad++;
      }
    });

    const fcList = (subject.data && subject.data.flashcards) || [];
    const fcKnown = fcList.filter(f => data.fcStatus[f.id] === "known").length;
    const thList = (subject.data && subject.data.theoryNotes) || [];
    const theoryDone = thList.filter(t => data.theoryRead[t.chapter]).length;

    return {
      totalStatic,
      done,
      ok,
      bad,
      pctDone: totalStatic ? Math.round((100 * done) / totalStatic) : 0,
      pctAcc: done ? Math.round((100 * ok) / done) : 0,
      fcKnown,
      fcTotal: fcList.length,
      theoryDone,
      theoryTotal: thList.length,
      genCount: ((subject.data && subject.data.generators) || []).length,
      oldCount: ((subject.data && subject.data.oldExams) || []).length,
      chCount: ((subject.data && subject.data.chapterQuestionsFlat) || []).length
    };
  }

  function buildSubjectExport(subjectId) {
    return {
      app: "StudyHub",
      version: 2,
      scope: "subject",
      subjectId,
      exportedAt: new Date().toISOString(),
      theme: loadGlobal().theme,
      data: loadSubject(subjectId)
    };
  }

  function buildAllExport(subjects) {
    const map = {};
    (subjects || []).forEach(s => {
      map[s.id] = loadSubject(s.id);
    });
    return {
      app: "StudyHub",
      version: 2,
      scope: "all",
      exportedAt: new Date().toISOString(),
      global: loadGlobal(),
      subjects: map
    };
  }

  function parseAndImport(jsonObj, targetSubjectIdOrNull, registeredIds) {
    if (!jsonObj || typeof jsonObj !== "object") {
      return { ok: false, message: "File JSON không hợp lệ.", importedSubjectIds: [], theme: null };
    }
    const known = new Set(registeredIds || []);
    const imported = [];
    let theme = null;

    // 1) StudyHub v2: scope = "all"
    if (jsonObj.app === "StudyHub" && jsonObj.scope === "all" && jsonObj.subjects && typeof jsonObj.subjects === "object") {
      Object.keys(jsonObj.subjects).forEach(sid => {
        if (!targetSubjectIdOrNull || sid === targetSubjectIdOrNull) {
          if (!known.size || known.has(sid)) {
            saveSubject(sid, jsonObj.subjects[sid]);
            imported.push(sid);
          }
        }
      });
      if (jsonObj.global && (jsonObj.global.theme === "dark" || jsonObj.global.theme === "light")) {
        theme = jsonObj.global.theme;
        saveGlobal({ theme });
      }
      if (!imported.length) {
        return { ok: false, message: "Không tìm thấy dữ liệu môn nào khớp để nhập.", importedSubjectIds: [], theme };
      }
      return {
        ok: true,
        message: `Đã nhập tiến độ cho ${imported.length} môn: ${imported.join(", ")}.`,
        importedSubjectIds: imported,
        theme
      };
    }

    // 2) StudyHub v2: scope = "subject"
    if (jsonObj.app === "StudyHub" && jsonObj.scope === "subject" && jsonObj.data && typeof jsonObj.data === "object") {
      const sid = targetSubjectIdOrNull || jsonObj.subjectId;
      if (!sid) {
        return { ok: false, message: "Không xác định được mã môn trong file JSON.", importedSubjectIds: [], theme: null };
      }
      if (known.size && !known.has(sid)) {
        return { ok: false, message: `Môn "${sid}" chưa được cài trong Study Hub này.`, importedSubjectIds: [], theme: null };
      }
      if (targetSubjectIdOrNull && jsonObj.subjectId && jsonObj.subjectId !== targetSubjectIdOrNull) {
        return {
          ok: false,
          message: `File này thuộc môn "${jsonObj.subjectId}", không khớp với môn đang mở ("${targetSubjectIdOrNull}").`,
          importedSubjectIds: [],
          theme: null
        };
      }
      saveSubject(sid, jsonObj.data);
      imported.push(sid);
      if (jsonObj.theme === "dark" || jsonObj.theme === "light") {
        theme = jsonObj.theme;
        saveGlobal({ theme });
      }
      return { ok: true, message: `Đã nhập tiến độ môn ${sid} thành công!`, importedSubjectIds: imported, theme };
    }

    // 3) Legacy IT4593-StudyApp v1
    if ((jsonObj.app === "IT4593-StudyApp" || typeof jsonObj.answers === "object") && jsonObj.answers) {
      const sid = targetSubjectIdOrNull || "it4593";
      if (known.size && !known.has(sid)) {
        return { ok: false, message: `Không tìm thấy môn "${sid}" để nhập dữ liệu cũ.`, importedSubjectIds: [], theme: null };
      }
      saveSubject(sid, {
        answers: jsonObj.answers || {},
        flags: jsonObj.flags || {},
        fcStatus: jsonObj.fcStatus || {},
        theoryRead: jsonObj.theoryRead || {},
        orders: jsonObj.orders || {}
      });
      imported.push(sid);
      if (jsonObj.theme === "dark" || jsonObj.theme === "light") {
        theme = jsonObj.theme;
        saveGlobal({ theme });
      }
      return { ok: true, message: `Đã nhập tiến độ (định dạng IT4593 cũ) vào môn ${sid}!`, importedSubjectIds: imported, theme };
    }

    return { ok: false, message: "File JSON không đúng định dạng StudyHub hoặc IT4593.", importedSubjectIds: [], theme: null };
  }

  return {
    GLOBAL_KEY,
    LEGACY_IT4593_KEY,
    subjectKey,
    loadGlobal,
    saveGlobal,
    loadSubject,
    saveSubject,
    mergeSubjectData,
    onSave,
    migrateLegacyIT4593,
    computeSubjectSummary,
    buildSubjectExport,
    buildAllExport,
    parseAndImport
  };
})();
