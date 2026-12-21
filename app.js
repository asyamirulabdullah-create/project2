// Slot rujukan jadual DTK3B (hari + blok slot) untuk semakan pertindihan awal
const COURSES = [
  // Rujukan jadual waktu DTK3B (Sesi 1 2026/2027)
  { code: "DBM30193", name: "Electrical Engineering Mathematics", sem: 3, prereq: ["DBM20173"], slots: ["Isn:1-2", "Rab:4"] },
  { code: "DEC30173", name: "Computer Networking Fundamentals", sem: 3, prereq: [], slots: ["Isn:4", "Isn:5", "Rab:5"] },
  { code: "DEC30182", name: "Embedded System Applications", sem: 3, prereq: ["DEC20162"], slots: ["Isn:7-8", "Isn:9-10"] },
  { code: "DEE30163", name: "Electronic Circuits", sem: 3, prereq: [], slots: ["Sel:4", "Jum:1", "Jum:2"] },
  { code: "DUE30072", name: "Technical English 2", sem: 3, prereq: [], slots: ["Sel:5", "Kha:4-5"] },
  { code: "DEE30191", name: "Electronic Computer Aided Design", sem: 3, prereq: [], slots: ["Rab:1-2"] },
  { code: "DEC30252", name: "Internet of Things Devices Applications", sem: 3, prereq: [], slots: ["Kha:1", "Kha:2", "Kha:4"] },

  // Senarai kursus DTK (Semester 1 - 5) tanpa slot jadual tetap
  { code: "MPU21082", name: "Perlembagaan dan Masyarakat Berintegriti", sem: 1, prereq: [], slots: [] },
  { code: "MPU24071", name: "Sukan 1", sem: 1, prereq: [], slots: [] },
  { code: "MPU24081", name: "Kelab / Persatuan 1", sem: 1, prereq: [], slots: [] },
  { code: "MPU24XX1", name: "Unit Beruniform 1", sem: 1, prereq: [], slots: [] },
  { code: "DUW10042", name: "Occupational Safety and Health for Engineering", sem: 1, prereq: [], slots: [] },
  { code: "DBS10082", name: "Engineering Science", sem: 1, prereq: [], slots: [] },
  { code: "DEE30181", name: "Computer Aided Electrical Drawing", sem: 1, prereq: [], slots: [] },
  { code: "DET10103", name: "Electrical Circuit 1", sem: 1, prereq: [], slots: [] },
  { code: "DET10112", name: "Electrical Wiring", sem: 1, prereq: [], slots: [] },

  { code: "MPU24051", name: "Sukan 2", sem: 2, prereq: ["MPU24031"], slots: [] },
  { code: "MPU24061", name: "Kelab / Persatuan 2", sem: 2, prereq: ["MPU24041"], slots: [] },
  { code: "MPU24XX2", name: "Unit Beruniform 2", sem: 2, prereq: ["MPU24XX1"], slots: [] },
  { code: "MPU23182", name: "Sains Teknologi dan Kejuruteraan Islam", sem: 2, prereq: [], slots: [] },
  { code: "MPU23172", name: "Nilai Masyarakat Malaysia", sem: 2, prereq: [], slots: [] },
  { code: "DBM20173", name: "Engineering Mathematics 2", sem: 2, prereq: ["DBM10163"], slots: [] },
  { code: "DET20123", name: "Electrical Circuits 2", sem: 2, prereq: ["DET10103"], slots: [] },
  { code: "DEE20143", name: "Semiconductor Devices", sem: 2, prereq: [], slots: [] },
  { code: "DEE20153", name: "Digital Electronics", sem: 2, prereq: [], slots: [] },
  { code: "DEC20162", name: "Programming Fundamentals", sem: 2, prereq: [], slots: [] },

  { code: "DUE50082", name: "Technical English 3", sem: 4, prereq: [], slots: [] },
  { code: "DEE40252", name: "Technopreneur in the Engineering World", sem: 4, prereq: [], slots: [] },
  { code: "DEC40213", name: "Computer Vision Programming", sem: 4, prereq: ["DEC20162"], slots: [] },
  { code: "DEC40193", name: "Database System", sem: 4, prereq: [], slots: [] },
  { code: "DEC40283", name: "Microprocessor", sem: 4, prereq: [], slots: [] },
  { code: "DEE40202", name: "Project 1", sem: 4, prereq: [], slots: [] },

  { code: "MPU22071", name: "Kursus Integriti dan Antirasuah", sem: 5, prereq: [], slots: [] },
  { code: "DEC50263", name: "CMOS Integrated Circuit Design and Fabrication", sem: 5, prereq: ["DEE20143", "DEE20153"], slots: [] },
  { code: "DEC50223", name: "Operating System", sem: 5, prereq: [], slots: [] },
  { code: "DEC50233", name: "Computer System Diagnosis and Maintenance", sem: 5, prereq: [], slots: [] },
  { code: "DEE50233", name: "Project 2", sem: 5, prereq: ["DEE40202"], slots: [] },
  { code: "DEC50242", name: "Embedded Robotic (Elective)", sem: 5, prereq: [], slots: [] }
];

const repeatListEl = document.getElementById("repeatList");
const newListEl = document.getElementById("newList");
const semFilterEl = document.getElementById("semFilter");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const resultBoxEl = document.getElementById("resultBox");

const selectedRepeat = new Set();
const selectedNew = new Set();

function renderLists() {
  const semFilter = semFilterEl.value;

  repeatListEl.innerHTML = COURSES.map((c) => createCheckboxRow(c, "repeat", selectedRepeat.has(c.code))).join("");

  const filteredNew = semFilter === "all"
    ? COURSES
    : COURSES.filter((c) => String(c.sem) === semFilter);

  newListEl.innerHTML = filteredNew.map((c) => createCheckboxRow(c, "new", selectedNew.has(c.code))).join("");
}

function createCheckboxRow(course, group, checked) {
  const slotText = course.slots.length ? course.slots.join(", ") : "Slot belum ditetapkan";
  return `
    <label class="course-item">
      <input type="checkbox" data-group="${group}" value="${course.code}" ${checked ? "checked" : ""} />
      <div>
        <div class="course-code">${course.code} — ${course.name}</div>
        <div class="course-meta">Sem ${course.sem} • ${slotText}</div>
      </div>
    </label>
  `;
}

function expandSlots(slots) {
  const expanded = [];
  for (const s of slots) {
    const [day, range] = s.split(":");
    if (range.includes("-")) {
      const [start, end] = range.split("-").map(Number);
      for (let i = start; i <= end; i++) expanded.push(`${day}:${i}`);
    } else {
      expanded.push(`${day}:${Number(range)}`);
    }
  }
  return expanded;
}

function checkTimetable() {
  const chosenCodes = [...new Set([...selectedRepeat, ...selectedNew])];
  const chosen = COURSES.filter((c) => chosenCodes.includes(c.code));

  if (chosen.length < 2) {
    resultBoxEl.innerHTML = `<div class="alert alert-warn">Pilih sekurang-kurangnya 2 subjek untuk menyemak clash.</div>`;
    return;
  }

  const clashes = [];
  const noSlotNotes = [];
  const prereqWarnings = [];

  for (let i = 0; i < chosen.length; i++) {
    const a = chosen[i];
    if (!a.slots.length) {
      noSlotNotes.push(`${a.code} (${a.name}) tiada slot jadual dalam rujukan DTK3B — perlu semak manual dengan jadual sesi baru.`);
    }

    const aSlots = new Set(expandSlots(a.slots));
    for (let j = i + 1; j < chosen.length; j++) {
      const b = chosen[j];
      const bSlots = expandSlots(b.slots);
      const overlap = bSlots.filter((slot) => aSlots.has(slot));
      if (overlap.length) {
        clashes.push(`<strong>${a.code}</strong> &amp; <strong>${b.code}</strong> bertindih pada slot: ${overlap.join(", ")}`);
      }
    }

    if (selectedNew.has(a.code) && a.prereq.length) {
      const missing = a.prereq.filter((p) => !selectedRepeat.has(p));
      if (missing.length) {
        prereqWarnings.push(`<strong>${a.code}</strong> memerlukan prasyarat <strong>${missing.join(", ")}</strong> (tidak ditanda dalam senarai repeat yang dipilih).`);
      }
    }
  }

  const html = [];
  if (clashes.length) {
    html.push(`<div class="alert alert-clash"><strong>Clash Dikesan:</strong><br>${clashes.join("<br>")}</div>`);
  } else {
    html.push(`<div class="alert alert-ok">Tiada pertindihan slot jadual dikesan pada subjek yang mempunyai data slot.</div>`);
  }

  if (prereqWarnings.length) {
    html.push(`<div class="alert alert-warn"><strong>Semakan Prasyarat:</strong><br>${prereqWarnings.join("<br>")}</div>`);
  }

  if (noSlotNotes.length) {
    html.push(`<div class="alert alert-warn"><strong>Catatan Slot:</strong><br>${[...new Set(noSlotNotes)].join("<br>")}</div>`);
  }

  resultBoxEl.innerHTML = html.join("");
}

document.addEventListener("change", (e) => {
  const input = e.target;
  if (input.matches('input[type="checkbox"][data-group]')) {
    const targetSet = input.dataset.group === "repeat" ? selectedRepeat : selectedNew;
    if (input.checked) targetSet.add(input.value);
    else targetSet.delete(input.value);
  }
});

semFilterEl.addEventListener("change", renderLists);
checkBtn.addEventListener("click", checkTimetable);
clearBtn.addEventListener("click", () => {
  selectedRepeat.clear();
  selectedNew.clear();
  renderLists();
  resultBoxEl.innerHTML = `<p class="muted">Pilihan dikosongkan.</p>`;
});

renderLists();

  for (let i = 0; i < dipilih.length; i++) {
    for (let j = i + 1; j < dipilih.length; j++) {
      const a = dipilih[i];
      const b = dipilih[j];

      // Syarat clash: hari sama DAN masa bertindih
      if (a.hari === b.hari && a.mula < b.tamat && b.mula < a.tamat) {
        senaraiClash.push(`${a.nama} clash dengan ${b.nama} (${a.hari})`);
      }
    }
  }

  if (senaraiClash.length > 0) {
    output.innerHTML = `<div class="clash"><b>Ada Clash:</b><br>${senaraiClash.join("<br>")}</div>`;
  } else {
    output.innerHTML = `<div class="ok">Jadual OK, tiada clash!</div>`;
  }
}
