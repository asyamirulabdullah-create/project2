// 1. Data contoh (nanti baru sambung ke database)
const subjek = [
  { id: 1, nama: "DET101 (Repeat)", hari: "Isnin", mula: 8, tamat: 10 },
  { id: 2, nama: "DEC201 (Baru)",   hari: "Isnin", mula: 9, tamat: 11 },
  { id: 3, nama: "DEE202 (Baru)",   hari: "Isnin", mula: 11, tamat: 13 },
  { id: 4, nama: "MPU210 (Baru)",   hari: "Selasa", mula: 8, tamat: 10 }
];

// 2. Paparkan checkbox subjek
const bekas = document.getElementById("senarai-subjek");
subjek.forEach(s => {
  bekas.innerHTML += `
    <label class="item-subjek">
      <input type="checkbox" value="${s.id}">
      ${s.nama} — ${s.hari} (${s.mula}:00 - ${s.tamat}:00)
    </label>
  `;
});

// 3. Fungsi semak pertindihan masa
function semakClash() {
  const dipilih = [...document.querySelectorAll("input:checked")]
    .map(cb => subjek.find(s => s.id === Number(cb.value)));

  const output = document.getElementById("keputusan");
  const senaraiClash = [];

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
