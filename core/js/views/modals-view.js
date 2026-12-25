window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Views = window.STUDY_HUB.Views || {};

window.STUDY_HUB.Views.Modals = (function () {
  let syncAuthTab = "login"; // login | signup | config
  let syncMsg = { text: "", kind: "" };

  function openStatsModal(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    if (!state.subject) return;
    const s = state.subject;
    const allQ = window.STUDY_HUB.Registry.getAllStaticQuestions(s);
    const chLbl = s.chapterLabel || "Chương";
    if (el.statsModalTitle) {
      el.statsModalTitle.textContent = `Thống kê tỷ lệ đúng theo ${chLbl.toLowerCase()} · ${s.code}`;
    }
    const rows = (s.chapters || []).map(c => {
      const qs = allQ.filter(q => q.chapter === c.num);
      let done = 0, ok = 0;
      qs.forEach(q => {
        const a = state.answers[q.id];
        if (a && a.checked) { done++; if (a.ok) ok++; }
      });
      const pct = done ? Math.round((100 * ok) / done) : 0;
      const barColor = !done ? "var(--mute)" : (pct >= 70 ? "var(--ok)" : (pct >= 50 ? "var(--flag)" : "var(--bad)"));
      return `<div class="ch-stat-row" data-ch="${c.num}">
        <div>
          <div class="ch-stat-name">${chLbl} ${c.num}: ${c.title}</div>
          <div class="ch-stat-slide">${c.slide ? c.slide + " · " : ""}Đã làm ${done}/${qs.length} câu · Đúng ${ok}</div>
        </div>
        <div class="ch-stat-bar"><i style="width:${done ? pct : 0}%;background:${barColor}"></i></div>
        <div class="ch-stat-pct" style="color:${barColor}">${done ? `${pct}%` : "—"}</div>
      </div>`;
    }).join("");
    el.statsModalBody.innerHTML = `<p style="margin:0 0 12px;font-size:13px;color:var(--mute)">Nhấn vào một ${chLbl.toLowerCase()} để chuyển nhanh sang ôn tập.</p>${rows}`;
    el.statsModalBody.querySelectorAll(".ch-stat-row").forEach(r => {
      r.onclick = () => {
        state.tab = "chapters";
        state.filters.ch = r.dataset.ch;
        state.cur = 0;
        state.hintOpen = false;
        state.essayOpen = false;
        state.pinnedId = null;
        ctx.populateFilters();
        closeStatsModal(ctx);
        ctx.renderTabs();
        ctx.renderMain();
      };
    });
    el.statsModalBackdrop.classList.remove("hidden");
  }

  function closeStatsModal(ctx) {
    if (ctx.el.statsModalBackdrop) ctx.el.statsModalBackdrop.classList.add("hidden");
  }

  function openAddSubjectModal(ctx) {
    if (ctx.el.addSubjModalBackdrop) ctx.el.addSubjModalBackdrop.classList.remove("hidden");
  }

  function closeAddSubjectModal(ctx) {
    if (ctx.el.addSubjModalBackdrop) ctx.el.addSubjModalBackdrop.classList.add("hidden");
  }

  function formatSyncTime(iso) {
    if (!iso) return "Chưa đồng bộ lần nào";
    try {
      const d = new Date(iso);
      return d.toLocaleString("vi-VN", { hour12: false });
    } catch (e) {
      return iso;
    }
  }

  function openSyncModal(ctx) {
    syncMsg = { text: "", kind: "" };
    const CS = window.STUDY_HUB.CloudSync;
    if (CS && !CS.isConfigured()) syncAuthTab = "config";
    else if (syncAuthTab === "config" && CS && CS.isConfigured()) syncAuthTab = "login";
    renderSyncModal(ctx);
    if (ctx.el.syncModalBackdrop) ctx.el.syncModalBackdrop.classList.remove("hidden");
  }

  function closeSyncModal(ctx) {
    if (ctx.el.syncModalBackdrop) ctx.el.syncModalBackdrop.classList.add("hidden");
  }

  function renderSyncModal(ctx) {
    const el = ctx.el;
    const E = ctx.E;
    const Media = window.STUDY_HUB.Media;
    const CS = window.STUDY_HUB.CloudSync;
    const body = el.syncModalBody;
    if (!body || !CS) return;

    const cfg = CS.getConfig();
    const sess = CS.getSession();
    const st = CS.getStatus();
    const msgHtml = syncMsg.text
      ? `<div class="sync-msg ${syncMsg.kind}">${Media.esc(syncMsg.text)}</div>`
      : "";

    if (sess) {
      body.innerHTML = `
        <div class="sync-box">
          <div class="sync-status-row">
            <span class="sync-dot ${st.state}"></span>
            <div>
              <b>${Media.esc(sess.user.email || "Đã đăng nhập")}</b>
              <div class="sync-meta">${Media.esc(st.message || "Sẵn sàng")} · Lần cuối: ${Media.esc(formatSyncTime(st.lastSyncAt))}</div>
            </div>
          </div>
          <p class="sync-note">
            Mỗi khi bạn trả lời câu hỏi, gắn cờ, đánh dấu flashcard hoặc đọc xong lý thuyết, Study Hub sẽ tự động gộp và đồng bộ tiến độ giữa máy tính và điện thoại.
          </p>
          ${msgHtml}
          <div class="actions" style="margin-top:14px">
            <button type="button" class="btn pri" id="syncNowBtn">↻ Đồng bộ ngay</button>
            <span class="sp"></span>
            <button type="button" class="btn danger-btn" id="syncLogoutBtn">Đăng xuất</button>
          </div>
        </div>
      `;
      E("syncNowBtn").onclick = async () => {
        syncMsg = { text: "Đang đồng bộ hai chiều…", kind: "info" };
        renderSyncModal(ctx);
        const ids = window.STUDY_HUB.Registry.getSubjects().map(s => s.id);
        const res = await CS.syncAll(ids);
        syncMsg = { text: res.message, kind: res.ok ? "ok" : "err" };
        if (res.ok) ctx.refreshAfterSync();
        renderSyncModal(ctx);
      };
      E("syncLogoutBtn").onclick = async () => {
        await CS.signOut();
        syncMsg = { text: "Đã đăng xuất. Tiến độ cục bộ trên máy vẫn giữ nguyên.", kind: "info" };
        syncAuthTab = "login";
        renderSyncModal(ctx);
      };
      return;
    }

    const tabsHtml = `
      <div class="sync-tabs">
        <button type="button" class="pill${syncAuthTab === "login" ? " on" : ""}" data-stab="login">Đăng nhập</button>
        <button type="button" class="pill${syncAuthTab === "signup" ? " on" : ""}" data-stab="signup">Đăng ký</button>
        <button type="button" class="pill${syncAuthTab === "config" ? " on" : ""}" data-stab="config">Cấu hình Supabase</button>
      </div>
    `;

    let pane = "";
    if (syncAuthTab === "config") {
      pane = `
        <div class="sync-form">
          <p class="sync-note">
            Dán <b>Project URL</b> và <b>Anon / Publishable Key</b> từ Supabase (Project Settings → API).
            Nhớ chạy file <code>supabase/schema.sql</code> trong SQL Editor của Supabase trước khi đăng nhập.
          </p>
          <label for="syncCfgUrl">Supabase Project URL</label>
          <input type="text" id="syncCfgUrl" placeholder="https://xxxxxx.supabase.co" value="${Media.esc(cfg.url)}">
          <label for="syncCfgKey">Anon / Publishable Key</label>
          <input type="text" id="syncCfgKey" placeholder="eyJhbGciOi... hoặc sb_publishable_..." value="${Media.esc(cfg.anonKey)}">
          ${msgHtml}
          <div class="actions" style="margin-top:12px">
            <button type="button" class="btn pri" id="syncCfgSaveBtn">Lưu cấu hình</button>
            <button type="button" class="btn" id="syncCfgClearBtn">Xóa ghi đè cục bộ</button>
          </div>
        </div>
      `;
    } else {
      const isLogin = syncAuthTab === "login";
      const cfgWarn = !CS.isConfigured()
        ? `<div class="sync-msg err">Chưa có URL/Key Supabase. Hãy mở tab <b>Cấu hình Supabase</b> trước.</div>`
        : "";
      pane = `
        <div class="sync-form">
          <p class="sync-note">
            ${isLogin ? "Đăng nhập tài khoản để tự động kéo tiến độ từ cloud và đồng bộ các lần làm bài mới." : "Tạo tài khoản đồng bộ miễn phí (lưu bằng Supabase Auth + RLS chỉ riêng bạn đọc được)."}
          </p>
          ${cfgWarn}
          <label for="syncEmail">Email</label>
          <input type="email" id="syncEmail" placeholder="you@example.com" autocomplete="email">
          <label for="syncPass">Mật khẩu (tối thiểu 6 ký tự)</label>
          <input type="password" id="syncPass" placeholder="••••••" autocomplete="${isLogin ? "current-password" : "new-password"}">
          ${msgHtml}
          <div class="actions" style="margin-top:12px">
            <button type="button" class="btn pri" id="syncAuthSubmitBtn" ${!CS.isConfigured() ? "disabled" : ""}>${isLogin ? "Đăng nhập & Đồng bộ" : "Tạo tài khoản"}</button>
          </div>
        </div>
      `;
    }

    body.innerHTML = `<div class="sync-box">${tabsHtml}${pane}</div>`;
    body.querySelectorAll("[data-stab]").forEach(b => {
      b.onclick = () => {
        syncAuthTab = b.dataset.stab;
        syncMsg = { text: "", kind: "" };
        renderSyncModal(ctx);
      };
    });

    if (syncAuthTab === "config") {
      E("syncCfgSaveBtn").onclick = () => {
        const u = E("syncCfgUrl").value;
        const k = E("syncCfgKey").value;
        if (!u.trim() || !k.trim()) {
          syncMsg = { text: "Hãy nhập đủ cả Project URL và Anon Key.", kind: "err" };
          renderSyncModal(ctx);
          return;
        }
        CS.saveConfig(u, k);
        syncMsg = { text: "Đã lưu cấu hình Supabase trên thiết bị này!", kind: "ok" };
        syncAuthTab = "login";
        renderSyncModal(ctx);
      };
      E("syncCfgClearBtn").onclick = () => {
        CS.saveConfig("", "");
        syncMsg = { text: "Đã xóa cấu hình ghi đè cục bộ.", kind: "info" };
        renderSyncModal(ctx);
      };
    } else if (E("syncAuthSubmitBtn")) {
      E("syncAuthSubmitBtn").onclick = async () => {
        const email = E("syncEmail").value.trim();
        const pass = E("syncPass").value;
        if (!email || pass.length < 6) {
          syncMsg = { text: "Nhập email hợp lệ và mật khẩu ít nhất 6 ký tự.", kind: "err" };
          renderSyncModal(ctx);
          return;
        }
        syncMsg = { text: "Đang xử lý…", kind: "info" };
        const res = syncAuthTab === "login"
          ? await CS.signIn(email, pass)
          : await CS.signUp(email, pass);
        if (res.ok && !res.needsConfirm) {
          const ids = window.STUDY_HUB.Registry.getSubjects().map(s => s.id);
          const sres = await CS.syncAll(ids);
          syncMsg = { text: sres.message, kind: sres.ok ? "ok" : "err" };
          if (sres.ok) ctx.refreshAfterSync();
        } else {
          syncMsg = { text: res.message, kind: res.ok ? "ok" : "err" };
        }
        renderSyncModal(ctx);
      };
    }
  }

  return {
    openStatsModal,
    closeStatsModal,
    openAddSubjectModal,
    closeAddSubjectModal,
    openSyncModal,
    closeSyncModal,
    renderSyncModal
  };
})();
