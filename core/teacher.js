/* =========================================================================
   TEACHER MODE (Phase 4)
   Pure-JS SHA-256 so authentication works 100% offline (file:// and Netlify).
   ========================================================================= */

import { renderGutter } from "./editor.js";

function sha256Hex(ascii) {
  function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
  const mathPow = Math.pow, maxWord = mathPow(2, 32), lengthProperty = "length";
  let i, j, result = "";
  const words = [], asciiBitLength = ascii[lengthProperty] * 8;
  let hash = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const k = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  ascii += "\x80";
  while (ascii[lengthProperty] % 64 - 56) ascii += "\x00";
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << ((3 - i % 4) * 8);
  }
  words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
  words[words[lengthProperty]] = (asciiBitLength);
  for (j = 0; j < words[lengthProperty];) {
    const w = words.slice(j, j += 16), oldHash = hash;
    hash = hash.slice(0, 8);
    for (i = 0; i < 64; i++) {
      const i2 = i + j, w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (
          w[i - 16]
          + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
          + w[i - 7]
          + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
        ) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
        + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (i = 0; i < 8; i++) {
    for (j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : "") + b.toString(16);
    }
  }
  return result;
}

/* SHA-256 digest of the teacher passcode (stored as hash only).
   Replace the value below with sha256Hex("your-passcode") to set your own. */
const TEACHER_PWD_HASH = "925da08610a49f94c6bdea9b4c1dce35a72e773bbdb133266b3e4d957df7d2c4";

let teacherModeActive = false;

export function verifyTeacherPassword(inputPwd) {
  return sha256Hex(String(inputPwd || "").trim()) === TEACHER_PWD_HASH;
}

export function setTeacherMode(active, els, state) {
  teacherModeActive = !!active;
  els.teacherDrawer.hidden = !teacherModeActive;
  els.teacherBtn.classList.toggle("unlocked", teacherModeActive);
  els.teacherBtn.textContent = teacherModeActive ? "👩‍🏫 Teacher Mode (Active)" : "👩‍🏫 Teacher Mode";
  if (!teacherModeActive) {
    els.teacherOut.hidden = true;
    els.teacherOut.textContent = "";
    els.ex.textContent = "";
    els.ex.hidden = true;
    els.peek.hidden = true;
  } else {
    renderTeacherNotes(els, state);
  }
}

export function renderTeacherSolution(els, state) {
  if (!teacherModeActive) return;
  const lesson = state.LESSONS[state.cur];
  const out = els.teacherOut;
  out.hidden = false;
  out.textContent = "";
  const title = document.createElement("b");
  title.textContent = `1. Canonical Solution (${lesson.title}):`;
  const pre = document.createElement("pre");
  pre.textContent = lesson.solution;
  const btn = document.createElement("button");
  btn.className = "t-act";
  btn.style.marginTop = "6px";
  btn.textContent = "📥 Load Solution into Editor";
  btn.onclick = () => {
    state.exitStep();
    els.code.value = lesson.solution;
    renderGutter();
  };
  out.append(title, pre, btn);
}

export function renderTeacherNotes(els, state) {
  if (!teacherModeActive) return;
  const lesson = state.LESSONS[state.cur];
  const out = els.teacherOut;
  out.hidden = false;
  out.textContent = "";
  const head = document.createElement("b");
  head.textContent = `2. Teaching Notes (${lesson.concept}):`;
  out.appendChild(head);
  out.appendChild(document.createElement("br"));
  const expl = document.createTextNode(lesson.teacherExplanation || "");
  out.appendChild(expl);
  if ((lesson.commonMistakes || []).length) {
    out.appendChild(document.createElement("br"));
    const mHead = document.createElement("b");
    mHead.textContent = "Common Student Mistakes: ";
    out.appendChild(mHead);
    const mText = document.createTextNode(lesson.commonMistakes.join(" · "));
    out.appendChild(mText);
  }
}

export function demonstrateStepExecution(els, state) {
  if (!teacherModeActive) return;
  if (state.forceFreeMode) state.forceFreeMode();
  state.exitStep();
  els.code.value = state.LESSONS[state.cur].solution;
  renderGutter();
  state.run();
}

export function renderExpectedTestResults(els, state, py) {
  if (!teacherModeActive) return;
  const lesson = state.LESSONS[state.cur];
  const out = els.teacherOut;
  out.hidden = false;
  out.textContent = "";
  const head = document.createElement("b");
  head.textContent = "4. Expected Test Results:";
  out.appendChild(head);
  const table = document.createElement("table");
  table.style.cssText = "width:100%;margin-top:6px;border-collapse:collapse;font-size:.84rem";
  const thead = document.createElement("tr");
  thead.style.cssText = "background:#fef3c7;text-align:left";
  ["#", "Scenario Label", "Environment", "Expected Action"].forEach(h => {
    const th = document.createElement("th");
    th.style.cssText = "padding:4px 8px";
    th.textContent = h;
    thead.appendChild(th);
  });
  table.appendChild(thead);
  (lesson.tests || []).forEach((t, idx) => {
    const envStr = Object.entries(t.environment || {}).map(([k, v]) => `${k}=${py(v)}`).join(", ") || "(base)";
    const tr = document.createElement("tr");
    const cells = [
      `Test ${idx + 1}`,
      t.label || envStr,
      envStr,
      `${t.want}()`
    ];
    cells.forEach((c, ci) => {
      const td = document.createElement("td");
      td.style.cssText = "padding:4px 8px;border-bottom:1px solid #eee";
      if (ci === 3) { td.style.fontWeight = "700"; td.style.color = "#12a150"; }
      if (ci === 2) { const code = document.createElement("code"); code.textContent = c; td.appendChild(code); }
      else td.textContent = c;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
  out.appendChild(table);
}

export function resetStudentView(els, state, load) {
  setTeacherMode(false, els, state);
  load(state.cur);
}

export function isTeacherActive() { return teacherModeActive; }
/* =========================================================================
   GUIDED TYPING SELECTION (teacher-controlled, per module)
   Recap Ex 1 (0-based 0) is enabled by default for every module;
   teachers can add or remove any exercise from the drawer.
   ========================================================================= */

const guidedKey = moduleId => "plp_gt_" + moduleId;
const DEFAULT_GUIDED = [0];

export function getGuidedSet(moduleId, lessons) {
  const max = Math.max(0, (lessons || []).length - 1);
  let arr = null;
  try {
    const raw = localStorage.getItem(guidedKey(moduleId));
    if (raw) arr = JSON.parse(raw);
  } catch (e) { arr = null; }
  if (!Array.isArray(arr)) arr = DEFAULT_GUIDED.slice();
  return new Set(arr.filter(i => typeof i === "number" && i >= 0 && i <= max));
}

export function saveGuidedSet(moduleId, set) {
  try {
    localStorage.setItem(guidedKey(moduleId), JSON.stringify([...set].sort((a, b) => a - b)));
  } catch (e) { /* storage blocked */ }
}

export function isGuidedExercise(moduleId, index, lessons) {
  return getGuidedSet(moduleId, lessons).has(index);
}

export function renderGuidedTypingPanel(els, state, onApply) {
  if (!teacherModeActive) return;
  const list = els.tgExerciseList;
  if (!list) return;
  const moduleId = state.moduleInfo && state.moduleInfo.id;
  const set = getGuidedSet(moduleId, state.LESSONS);
  list.innerHTML = "";
  (state.LESSONS || []).forEach((L, i) => {
    const lab = document.createElement("label");
    lab.className = "tg-check";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.value = String(i);
    cb.checked = set.has(i);
    const span = document.createElement("span");
    span.textContent = "Ex " + (i + 1) + (L.tier ? " · " + L.tier : "");
    lab.append(cb, span);
    list.appendChild(lab);
  });
  if (els.tgApplyMsg) els.tgApplyMsg.textContent = "";
  if (els.tgSelectAll) els.tgSelectAll.onclick = () => list.querySelectorAll("input").forEach(c => { c.checked = true; });
  if (els.tgClearAll) els.tgClearAll.onclick = () => list.querySelectorAll("input").forEach(c => { c.checked = false; });
  if (els.tgApply) els.tgApply.onclick = () => {
    const next = new Set();
    list.querySelectorAll("input:checked").forEach(c => next.add(Number(c.value)));
    saveGuidedSet(moduleId, next);
    if (els.tgApplyMsg) els.tgApplyMsg.textContent = "Saved — guided typing set for " + next.size + " exercise(s).";
    if (onApply) onApply();
  };
}

/* =========================================================================
   LOCKDOWN — teacher can pause all student browsers via server-side state.
   Students poll the Netlify function every 5 seconds for lock state.
   ========================================================================= */

const LOCKDOWN_API = "/api/lockdown";
const POLL_INTERVAL = 5000;

let lockdownPollTimer = null;

function toggleOverlay(show) {
  const overlay = document.getElementById("lockdownOverlay");
  if (overlay) overlay.hidden = !show;
}

// Teacher escape: double-click overlay when teacher mode active
document.addEventListener("dblclick", e => {
  const o = document.getElementById("lockdownOverlay");
  if (o && !o.hidden && teacherModeActive) {
    o.hidden = true;
    // Re-hide after 30s so teacher can unlock
    setTimeout(() => {
      if (localStorage.getItem("plp_lockdown") === "true" || document.getElementById("lockdownBtn")?.textContent?.includes("Unlock")) {
        o.hidden = false;
      }
    }, 30000);
  }
});

async function fetchLockState() {
  try {
    const res = await fetch(LOCKDOWN_API);
    const data = await res.json();
    console.log("[lockdown] poll:", data);
    toggleOverlay(!!data.locked);
  } catch (e) {
    console.warn("[lockdown] poll failed, fallback localStorage:", e);
    toggleOverlay(localStorage.getItem("plp_lockdown") === "true");
  }
}

export function initLockdown() {
  fetchLockState();
  if (lockdownPollTimer) clearInterval(lockdownPollTimer);
  lockdownPollTimer = setInterval(fetchLockState, POLL_INTERVAL);
  // Fallback: localStorage listener for same-browser local dev
  window.addEventListener("storage", e => {
    if (e.key === "plp_lockdown") fetchLockState();
  });
  // Emergency reset via URL param: ?unlock
  const params = new URLSearchParams(window.location.search);
  if (params.has("unlock")) {
    fetch(LOCKDOWN_API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ locked: false })
    }).catch(() => {});
  }
}

export async function toggleLockdown(btn) {
  try {
    console.log("[lockdown] toggling...");
    const res = await fetch(LOCKDOWN_API);
    const data = await res.json();
    console.log("[lockdown] GET response:", data);
    const newLocked = !data.locked;
    const postRes = await fetch(LOCKDOWN_API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ locked: newLocked })
    });
    const postData = await postRes.json();
    console.log("[lockdown] POST response:", postData);
    btn.textContent = newLocked ? "🔓 Unlock student screens" : "🔒 Lock student screens";
    toggleOverlay(newLocked);
  } catch (e) {
    console.warn("[lockdown] API failed, using localStorage fallback:", e);
    const current = localStorage.getItem("plp_lockdown") === "true";
    const newLocked = !current;
    localStorage.setItem("plp_lockdown", newLocked ? "true" : "");
    btn.textContent = newLocked ? "🔓 Unlock student screens" : "🔒 Lock student screens";
    toggleOverlay(newLocked);
  }
}
