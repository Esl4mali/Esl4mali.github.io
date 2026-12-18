/* Admin core (pure, testable) + UI. Data lives in data/projects.json. */
const AdminCore = {
  blank() {
    return { id: "new-project", category: "packaging", client: "", agency: "", year: "",
      flagship: false, visible: true,
      title: { en: "", ar: "" }, summary: { en: "", ar: "" }, role: { en: "", ar: "" },
      deliverables: { en: "", ar: "" }, markets: { en: "", ar: "" }, outcome: { en: "", ar: "" },
      images: [] };
  },
  add(projects, project) { return [...projects, project]; },
  update(projects, index, project) { return projects.map((p, i) => (i === index ? project : p)); },
  remove(projects, index) { return projects.filter((_, i) => i !== index); },
  move(projects, index, dir) {
    const j = index + dir;
    if (j < 0 || j >= projects.length) return projects;
    const next = [...projects];
    [next[index], next[j]] = [next[j], next[index]];
    return next;
  },
  uniqueId(projects, base) {
    let id = base || "new-project", n = 2;
    while (projects.some((p) => p.id === id)) id = `${base}-${n++}`;
    return id;
  },
  exportJson(projects) { return JSON.stringify({ projects }, null, 1); }
};
if (typeof module !== "undefined") module.exports = AdminCore;

if (typeof document !== "undefined") {
  const DRAFT_KEY = "ea-portfolio-draft";
  const TOKEN_KEY = "ea-github-token";
  let projects = [];
  let selected = -1;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const status = (msg) => { $("#status").textContent = msg; };

  function saveDraft() {
    localStorage.setItem(DRAFT_KEY, AdminCore.exportJson(projects));
    status("حُفظت المسودة في متصفحك — لم تُنشر بعد.");
  }

  function renderList() {
    $("#count").textContent = projects.length;
    $("#projectList").innerHTML = projects.map((p, i) => `
      <li class="${i === selected ? "selected" : ""}">
        <img src="${esc(p.images?.[0]?.src || "")}" alt="">
        <div class="grow"><strong>${esc(p.title?.ar || p.title?.en || p.id)}</strong>
        <span>${esc(p.client)} · ${esc(p.year)}</span>
        ${p.flagship ? '<span class="badge">رئيسي</span>' : ""}
        ${p.visible === false ? '<span class="badge hidden-badge">مخفي</span>' : ""}</div>
        <button type="button" class="small" data-act="up" data-i="${i}" title="لأعلى">↑</button>
        <button type="button" class="small" data-act="down" data-i="${i}" title="لأسفل">↓</button>
        <button type="button" class="small" data-act="edit" data-i="${i}">تعديل</button>
      </li>`).join("");
    document.querySelectorAll("#projectList [data-act]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.dataset.i);
        if (b.dataset.act === "edit") select(i);
        if (b.dataset.act === "up") { projects = AdminCore.move(projects, i, -1); selected = Math.max(0, i - 1); saveDraft(); renderList(); }
        if (b.dataset.act === "down") { projects = AdminCore.move(projects, i, 1); selected = Math.min(projects.length - 1, i + 1); saveDraft(); renderList(); }
      }));
    const srcs = [...new Set(projects.flatMap((p) => (p.images || []).map((im) => im.src)).filter((s) => !s.startsWith("data:")))];
    $("#existingImages").innerHTML = srcs.map((s) => `<option value="${esc(s)}">`).join("");
  }

  function imageRow(im, i) {
    return `<div class="img-row" data-img="${i}">
      <img src="${esc(im.src)}" alt="">
      <div>
        <label style="margin-top:0">مسار الصورة</label>
        <input class="im-src" list="existingImages" value="${esc(im.src.startsWith("data:") ? "" : im.src)}" placeholder="media/... أو ارفع صورة">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem">
          <div><label>وصف EN</label><input class="im-en" value="${esc(im.alt?.en || "")}"></div>
          <div><label>وصف AR</label><input class="im-ar" value="${esc(im.alt?.ar || "")}"></div>
        </div>
      </div>
      <div style="display:grid;gap:.4rem">
        <button type="button" class="small" data-img-act="up">↑</button>
        <button type="button" class="small" data-img-act="down">↓</button>
        <button type="button" class="small danger" data-img-act="del">حذف</button>
      </div>
    </div>`;
  }

  let draftImages = [];
  function renderImages() {
    $("#imageRows").innerHTML = draftImages.map(imageRow).join("");
    document.querySelectorAll("[data-img-act]").forEach((b) =>
      b.addEventListener("click", () => {
        collectImages();
        const i = Number(b.closest("[data-img]").dataset.img);
        if (b.dataset.imgAct === "del") draftImages.splice(i, 1);
        if (b.dataset.imgAct === "up" && i > 0) [draftImages[i - 1], draftImages[i]] = [draftImages[i], draftImages[i - 1]];
        if (b.dataset.imgAct === "down" && i < draftImages.length - 1) [draftImages[i + 1], draftImages[i]] = [draftImages[i], draftImages[i + 1]];
        renderImages();
      }));
    document.querySelectorAll(".im-src").forEach((inp) =>
      inp.addEventListener("change", () => { collectImages(); renderImages(); }));
  }
  function collectImages() {
    document.querySelectorAll("[data-img]").forEach((row) => {
      const i = Number(row.dataset.img);
      const srcInput = row.querySelector(".im-src").value.trim();
      if (srcInput) draftImages[i].src = srcInput;
      draftImages[i].alt = { en: row.querySelector(".im-en").value, ar: row.querySelector(".im-ar").value };
    });
    draftImages = draftImages.filter((im) => im.src);
  }

  function select(i) {
    selected = i;
    const p = projects[i];
    if (!p) return;
    $("#editForm").hidden = false;
    $("#formTitle").textContent = "تعديل: " + (p.title?.ar || p.title?.en || p.id);
    const f = $("#editForm").elements;
    f.namedItem("id").value = p.id; f.namedItem("client").value = p.client || "";
    f.namedItem("year").value = p.year || "";
    f.namedItem("category").value = p.category || "packaging";
    f.namedItem("agency").value = p.agency || "";
    f.namedItem("flagship").checked = !!p.flagship;
    f.namedItem("visible").checked = p.visible !== false;
    for (const k of ["title", "summary", "role", "deliverables", "markets", "outcome"]) {
      f.namedItem(k + "_en").value = p[k]?.en || "";
      f.namedItem(k + "_ar").value = p[k]?.ar || "";
    }
    draftImages = JSON.parse(JSON.stringify(p.images || []));
    renderImages(); renderList();
  }

  $("#editForm").addEventListener("submit", (e) => {
    e.preventDefault();
    collectImages();
    const f = e.target.elements;
    const val = (n) => f.namedItem(n).value.trim();
    const prev = projects[selected] || {};
    const p = { ...prev,
      id: val("id"), client: val("client"), year: val("year"),
      category: f.namedItem("category").value, agency: val("agency"),
      flagship: f.namedItem("flagship").checked,
      visible: f.namedItem("visible").checked, images: draftImages };
    for (const k of ["title", "summary", "role", "deliverables", "markets", "outcome"])
      p[k] = { en: val(k + "_en"), ar: val(k + "_ar") };
    projects = AdminCore.update(projects, selected, p);
    saveDraft(); renderList(); select(selected);
  });

  $("#addBtn").addEventListener("click", () => {
    const p = AdminCore.blank();
    p.id = AdminCore.uniqueId(projects, "new-project");
    projects = AdminCore.add(projects, p);
    saveDraft(); select(projects.length - 1);
  });
  $("#deleteBtn").addEventListener("click", () => {
    if (selected < 0 || !confirm("حذف هذا المشروع من المسودة؟")) return;
    projects = AdminCore.remove(projects, selected);
    selected = -1; $("#editForm").hidden = true;
    $("#formTitle").textContent = "اختر مشروعًا للتعديل";
    saveDraft(); renderList();
  });
  $("#discardBtn").addEventListener("click", () => {
    if (!confirm("تجاهل المسودة والرجوع لنسخة الموقع المنشورة؟")) return;
    localStorage.removeItem(DRAFT_KEY); location.reload();
  });
  $("#addImageBtn").addEventListener("click", () => {
    collectImages();
    draftImages.push({ src: "", alt: { en: "", ar: "" } });
    renderImages();
  });
  $("#uploadInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      collectImages();
      draftImages.push({ src: reader.result, alt: { en: file.name, ar: "" }, uploadName: file.name });
      renderImages();
      status("أُضيفت الصورة للمعاينة. عند الحفظ على GitHub ستُرفع إلى media/uploads/.");
    };
    reader.readAsDataURL(file);
  });

  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([AdminCore.exportJson(projects)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "projects.json"; a.click();
    URL.revokeObjectURL(a.href);
    status("نُزّل projects.json — ارفعه إلى data/projects.json في الريبو للنشر.");
  });
  $("#importInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      projects = data.projects || [];
      selected = -1; saveDraft(); renderList();
      status("استُورد الملف إلى المسودة.");
    } catch { status("الملف غير صالح."); }
  });

  /* GitHub direct save — token stays in this browser only. */
  const ghToken = $("#ghToken");
  ghToken.value = localStorage.getItem(TOKEN_KEY) || "";
  ghToken.addEventListener("change", () => localStorage.setItem(TOKEN_KEY, ghToken.value.trim()));
  $("#ghForgetBtn").addEventListener("click", () => {
    localStorage.removeItem(TOKEN_KEY); ghToken.value = ""; status("حُذف التوكن من متصفحك.");
  });

  async function ghPut(path, contentB64, message) {
    const [owner, repo] = $("#ghRepo").value.trim().split("/");
    const branch = $("#ghBranch").value.trim() || "main";
    const headers = { Authorization: `Bearer ${ghToken.value.trim()}`, Accept: "application/vnd.github+json" };
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    let sha;
    const get = await fetch(`${url}?ref=${branch}`, { headers });
    if (get.ok) sha = (await get.json()).sha;
    const res = await fetch(url, { method: "PUT", headers,
      body: JSON.stringify({ message, content: contentB64, branch, ...(sha ? { sha } : {}) }) });
    if (!res.ok) throw new Error(`${path}: ${res.status} ${(await res.text()).slice(0, 200)}`);
  }
  const toB64 = (str) => btoa(unescape(encodeURIComponent(str)));

  $("#ghSaveBtn").addEventListener("click", async () => {
    if (!ghToken.value.trim()) { status("أدخل التوكن أولًا (يُحفظ في متصفحك فقط)."); return; }
    status("جارٍ الحفظ على GitHub…");
    try {
      const out = JSON.parse(JSON.stringify(projects));
      for (const p of out) {
        for (const im of p.images || []) {
          if (im.src.startsWith("data:")) {
            const name = (im.uploadName || "image.png").replace(/[^\w.\-]/g, "-");
            const path = `media/uploads/${p.id}-${Date.now()}-${name}`;
            await ghPut(path, im.src.split(",")[1], `Upload image for ${p.id}`);
            im.src = path; delete im.uploadName;
          }
        }
      }
      await ghPut("data/projects.json", toB64(AdminCore.exportJson(out)), "Update portfolio projects from admin");
      projects = out; saveDraft(); renderList();
      status("تم الحفظ على GitHub. الموقع سيتحدث خلال دقائق.");
    } catch (err) { status("فشل الحفظ: " + err.message); }
  });

  (async () => {
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      try { projects = JSON.parse(draft).projects || []; renderList(); status("حُمّلت مسودتك المحلية."); return; } catch {}
    }
    try {
      const r = await fetch("data/projects.json");
      projects = (await r.json()).projects || [];
    } catch { status("تعذر تحميل data/projects.json — شغّل خادمًا محليًا (انظر README)."); }
    renderList();
  })();
}
