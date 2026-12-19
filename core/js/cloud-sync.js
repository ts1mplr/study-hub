window.STUDY_HUB = window.STUDY_HUB || {};

// Zero-dependency Supabase REST Cloud Sync for Study Hub.
// Safe on file:// and offline PWA: silently skips network calls and queues pending subjects.
window.STUDY_HUB.CloudSync = (function () {
  const CFG_KEY = "study_hub_v1:cloud_cfg";
  const SESSION_KEY = "study_hub_v1:cloud_session";
  const PENDING_KEY = "study_hub_v1:cloud_pending";
  const LAST_SYNC_KEY = "study_hub_v1:cloud_last_sync";

  let statusListener = null;
  let statusState = { state: "idle", message: "Chưa đồng bộ", lastSyncAt: null };
  let pushTimer = null;
  let activeSync = false;

  function readJson(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function writeJson(key, val) {
    try {
      if (val === null || val === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function cleanUrl(u) {
    return String(u || "").trim().replace(/\/+$/, "");
  }

  function getConfig() {
    const localCfg = readJson(CFG_KEY);
    if (localCfg && localCfg.url && localCfg.anonKey) {
      return { url: cleanUrl(localCfg.url), anonKey: String(localCfg.anonKey).trim(), source: "local" };
    }
    const def = (typeof window !== "undefined" && window.STUDY_HUB_SUPABASE) || {};
    return { url: cleanUrl(def.url), anonKey: String(def.anonKey || "").trim(), source: "default" };
  }

  function saveConfig(url, anonKey) {
    const u = cleanUrl(url);
    const k = String(anonKey || "").trim();
    if (!u || !k) {
      writeJson(CFG_KEY, null);
      emit("idle", isConfigured() ? "Đã dùng cấu hình mặc định" : "Chưa cấu hình Supabase");
      return getConfig();
    }
    writeJson(CFG_KEY, { url: u, anonKey: k });
    emit("idle", "Đã lưu cấu hình Supabase");
    return getConfig();
  }

  function isConfigured() {
    const c = getConfig();
    return !!(c.url && c.anonKey);
  }

  function getSession() {
    const s = readJson(SESSION_KEY);
    return s && s.access_token && s.user && s.user.id ? s : null;
  }

  function isSignedIn() {
    return !!getSession();
  }

  function isOnlineCapable() {
    if (typeof window === "undefined") return false;
    if (window.location && window.location.protocol === "file:") return false;
    if (typeof fetch !== "function") return false;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
    return true;
  }

  function getPending() {
    const p = readJson(PENDING_KEY);
    return Array.isArray(p) ? p : [];
  }

  function addPending(subjectId) {
    if (!subjectId) return;
    const set = new Set(getPending());
    set.add(subjectId);
    writeJson(PENDING_KEY, Array.from(set));
  }

  function clearPending(subjectIds) {
    const rm = new Set(subjectIds || []);
    const next = getPending().filter(id => !rm.has(id));
    writeJson(PENDING_KEY, next.length ? next : null);
  }

  function emit(state, message) {
    const lastSyncAt = readJson(LAST_SYNC_KEY);
    statusState = { state: state, message: message || "", lastSyncAt: lastSyncAt || null };
    if (typeof statusListener === "function") {
      try { statusListener(Object.assign({}, statusState)); } catch (e) {}
    }
  }

  function getStatus() {
    return Object.assign({}, statusState);
  }

  function baseHeaders(cfg, token) {
    const h = {
      "Content-Type": "application/json",
      "apikey": cfg.anonKey
    };
    if (token) h["Authorization"] = "Bearer " + token;
    return h;
  }

  async function refreshSessionIfNeeded() {
    const sess = getSession();
    if (!sess) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (sess.expires_at && sess.expires_at - 60 > nowSec) return sess;
    if (!sess.refresh_token || !isOnlineCapable()) return sess;

    const cfg = getConfig();
    const res = await fetch(cfg.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: baseHeaders(cfg, null),
      body: JSON.stringify({ refresh_token: sess.refresh_token })
    });
    if (!res.ok) {
      writeJson(SESSION_KEY, null);
      emit("err", "Phiên đăng nhập hết hạn — hãy đăng nhập lại");
      return null;
    }
    const data = await res.json();
    const next = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || sess.refresh_token,
      expires_at: data.expires_at || (nowSec + (data.expires_in || 3600)),
      user: data.user || sess.user
    };
    writeJson(SESSION_KEY, next);
    return next;
  }

  function extractErrMsg(body, fallback) {
    if (!body) return fallback;
    return body.msg || body.error_description || body.message || body.error || fallback;
  }

  async function authRequest(path, payload) {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, message: "Chưa cấu hình URL và Anon Key của Supabase." };
    }
    if (!isOnlineCapable()) {
      return { ok: false, message: "Đang offline hoặc mở dạng file:// — không thể kết nối máy chủ." };
    }
    emit("busy", "Đang kết nối…");
    try {
      const res = await fetch(cfg.url + path, {
        method: "POST",
        headers: baseHeaders(cfg, null),
        body: JSON.stringify(payload)
      });
      const body = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        const msg = extractErrMsg(body, "Lỗi xác thực (" + res.status + ")");
        emit("err", msg);
        return { ok: false, message: msg };
      }
      if (body.access_token && body.user) {
        const nowSec = Math.floor(Date.now() / 1000);
        writeJson(SESSION_KEY, {
          access_token: body.access_token,
          refresh_token: body.refresh_token || "",
          expires_at: body.expires_at || (nowSec + (body.expires_in || 3600)),
          user: { id: body.user.id, email: body.user.email || payload.email }
        });
        emit("ok", "Đã đăng nhập " + (body.user.email || payload.email));
        return { ok: true, needsConfirm: false, message: "Đăng nhập thành công!" };
      }
      emit("idle", "Đã gửi email xác nhận");
      return { ok: true, needsConfirm: true, message: "Đăng ký thành công! Hãy kiểm tra email xác nhận trước khi đăng nhập." };
    } catch (e) {
      const msg = "Không kết nối được Supabase: " + (e && e.message ? e.message : String(e));
      emit("err", msg);
      return { ok: false, message: msg };
    }
  }

  function signUp(email, password) {
    return authRequest("/auth/v1/signup", { email: String(email || "").trim(), password: String(password || "") });
  }

  function signIn(email, password) {
    return authRequest("/auth/v1/token?grant_type=password", { email: String(email || "").trim(), password: String(password || "") });
  }

  async function signOut() {
    const cfg = getConfig();
    const sess = getSession();
    if (cfg.url && cfg.anonKey && sess && isOnlineCapable()) {
      try {
        await fetch(cfg.url + "/auth/v1/logout", {
          method: "POST",
          headers: baseHeaders(cfg, sess.access_token)
        });
      } catch (e) {}
    }
    writeJson(SESSION_KEY, null);
    writeJson(PENDING_KEY, null);
    emit("idle", "Đã đăng xuất");
  }

  async function pushOne(cfg, sess, subjectId) {
    const Store = window.STUDY_HUB.Store;
    const data = Store.loadSubject(subjectId);
    const nowIso = new Date().toISOString();
    const res = await fetch(cfg.url + "/rest/v1/study_progress?on_conflict=user_id,subject_id", {
      method: "POST",
      headers: Object.assign(baseHeaders(cfg, sess.access_token), {
        "Prefer": "resolution=merge-duplicates,return=minimal"
      }),
      body: JSON.stringify([{
        user_id: sess.user.id,
        subject_id: subjectId,
        data: data,
        updated_at: data.updatedAt || nowIso
      }])
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(function () { return ""; });
      throw new Error("Push " + subjectId + " lỗi (" + res.status + "): " + errTxt.slice(0, 120));
    }
    clearPending([subjectId]);
  }

  async function syncAll(subjectIds) {
    if (activeSync) return { ok: false, message: "Đang đồng bộ…" };
    if (!isConfigured()) {
      emit("idle", "Chưa cấu hình cloud");
      return { ok: false, message: "Chưa cấu hình Supabase." };
    }
    if (!isSignedIn()) {
      emit("idle", "Chưa đăng nhập");
      return { ok: false, message: "Hãy đăng nhập để đồng bộ." };
    }
    if (!isOnlineCapable()) {
      emit("offline", "Đang offline");
      return { ok: false, message: "Đang offline — tiến độ vẫn lưu an toàn trên máy." };
    }

    activeSync = true;
    emit("busy", "Đang đồng bộ…");
    try {
      const sess = await refreshSessionIfNeeded();
      if (!sess) {
        activeSync = false;
        return { ok: false, message: "Phiên đăng nhập hết hạn." };
      }
      const cfg = getConfig();
      const Store = window.STUDY_HUB.Store;
      const res = await fetch(cfg.url + "/rest/v1/study_progress?select=subject_id,data,updated_at", {
        method: "GET",
        headers: baseHeaders(cfg, sess.access_token)
      });
      if (!res.ok) {
        const msg = "Không đọc được dữ liệu cloud (" + res.status + ")";
        emit("err", msg);
        activeSync = false;
        return { ok: false, message: msg };
      }

      const rows = await res.json();
      const remoteMap = {};
      (Array.isArray(rows) ? rows : []).forEach(r => {
        if (r && r.subject_id) {
          remoteMap[r.subject_id] = Object.assign({}, r.data || {}, { updatedAt: r.updated_at || (r.data && r.data.updatedAt) || null });
        }
      });

      const idSet = new Set((subjectIds || []).concat(Object.keys(remoteMap)).concat(getPending()));
      const updatedIds = [];
      for (const sid of idSet) {
        const local = Store.loadSubject(sid);
        const remote = remoteMap[sid];
        if (remote) {
          const merged = Store.mergeSubjectData(local, remote);
          Store.saveSubject(sid, merged, { silent: true, preserveTimestamp: true });
          updatedIds.push(sid);
          if (JSON.stringify(merged.answers) !== JSON.stringify(remote.answers)
            || JSON.stringify(merged.flags) !== JSON.stringify(remote.flags)
            || JSON.stringify(merged.fcStatus) !== JSON.stringify(remote.fcStatus)
            || JSON.stringify(merged.theoryRead) !== JSON.stringify(remote.theoryRead)) {
            await pushOne(cfg, sess, sid);
          }
        } else if (Object.keys(local.answers).length || Object.keys(local.flags).length
          || Object.keys(local.fcStatus).length || Object.keys(local.theoryRead).length) {
          await pushOne(cfg, sess, sid);
          updatedIds.push(sid);
        }
      }

      const syncedAt = new Date().toISOString();
      writeJson(LAST_SYNC_KEY, syncedAt);
      clearPending(Array.from(idSet));
      emit("ok", "Đã đồng bộ");
      return { ok: true, message: "Đồng bộ thành công!", updatedIds: updatedIds, syncedAt: syncedAt };
    } catch (e) {
      const msg = "Lỗi đồng bộ: " + (e && e.message ? e.message : String(e));
      emit("err", msg);
      return { ok: false, message: msg };
    } finally {
      activeSync = false;
    }
  }

  function schedulePush(subjectId) {
    if (!subjectId) return;
    if (!isConfigured() || !isSignedIn()) return;
    addPending(subjectId);
    if (!isOnlineCapable()) {
      emit("offline", "Đang offline (chờ mạng để đồng bộ)");
      return;
    }
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(async function () {
      pushTimer = null;
      const pending = getPending();
      if (!pending.length) return;
      try {
        const sess = await refreshSessionIfNeeded();
        if (!sess) return;
        const cfg = getConfig();
        emit("busy", "Đang lưu cloud…");
        for (const sid of pending) {
          await pushOne(cfg, sess, sid);
        }
        writeJson(LAST_SYNC_KEY, new Date().toISOString());
        emit("ok", "Đã đồng bộ");
      } catch (e) {
        emit("err", "Tạm lưu cục bộ (sẽ thử lại khi có mạng)");
      }
    }, 1500);
  }

  function init(onStatusChange) {
    statusListener = onStatusChange || null;
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("online", function () {
        if (isConfigured() && isSignedIn() && getPending().length) {
          syncAll(getPending());
        }
      });
      window.addEventListener("offline", function () {
        if (isConfigured() && isSignedIn()) emit("offline", "Đang offline");
      });
    }
    if (!isConfigured()) emit("idle", "Chưa cấu hình cloud");
    else if (!isSignedIn()) emit("idle", "Chưa đăng nhập");
    else if (!isOnlineCapable()) emit("offline", "Đang offline");
    else emit("ok", "Sẵn sàng đồng bộ");
  }

  return {
    init,
    getConfig,
    saveConfig,
    isConfigured,
    getSession,
    isSignedIn,
    getStatus,
    signUp,
    signIn,
    signOut,
    syncAll,
    schedulePush
  };
})();
