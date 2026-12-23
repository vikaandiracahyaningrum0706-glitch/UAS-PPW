// Data simulasi praktikum
const kegiatan = [
  { nama: "Seminar karier", kategori: "Pengembangan diri", deskripsi: "Dapatkan wawasan karier dan persiapan memasuki dunia kerja.", waktu: "09.00", lokasi: "Aula FTTK" },
  { nama: "Workshop portofolio", kategori: "Akademik", deskripsi: "Susun karya dan portofolio melalui kegiatan praktik.", waktu: "13.00", lokasi: "Lab Komputer" },
  { nama: "Aksi bersih pesisir", kategori: "Sosial", deskripsi: "Ikut menjaga kebersihan lingkungan pesisir.", waktu: "08.00", lokasi: "Titik kumpul kampus" }
];

const $ = (id) => document.getElementById(id);
const tombolFilter = document.querySelectorAll("[data-kategori]");
const form = $("form-minat");
let kategoriAktif = "Semua";

// Tampilkan kartu dan jadwal sesuai kata kunci dan kategori
function tampilkan() {
  const kunci = $("cari").value.trim().toLowerCase();
  const hasil = kegiatan.filter((k) =>
    (kategoriAktif === "Semua" || k.kategori === kategoriAktif) &&
    [k.nama, k.kategori, k.deskripsi, k.lokasi].join(" ").toLowerCase().includes(kunci)
  );

  $("kartu").innerHTML = hasil.map((k) => `
    <article class="kartu">
      <span class="kategori">${k.kategori}</span>
      <h3>${k.nama}</h3>
      <p>${k.deskripsi}</p>
      <p class="info">${k.waktu}, ${k.lokasi}</p>
      <button type="button" data-minat="${k.nama}">Saya berminat</button>
    </article>`).join("");

  $("jadwal").innerHTML = hasil.map((k) => `
    <tr>
      <td>${k.nama}</td>
      <td data-label="Waktu">${k.waktu}</td>
      <td data-label="Lokasi">${k.lokasi}</td>
    </tr>`).join("");

  $("jumlah").textContent = `Menampilkan ${hasil.length} kegiatan`;
  $("kosong").hidden = hasil.length > 0;
  $("bagian-jadwal").hidden = hasil.length === 0;
}

$("cari").addEventListener("input", tampilkan);

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    kategoriAktif = tombol.dataset.kategori;
    tombolFilter.forEach((t) => t.setAttribute("aria-pressed", t === tombol));
    tampilkan();
  });
});

// Tombol "Saya berminat" mengisi formulir
$("kartu").addEventListener("click", (e) => {
  const nama = e.target.dataset.minat;
  if (!nama) return;
  $("topik").value = "Pendaftaran";
  $("pesan").value = `Saya berminat mengikuti ${nama}.`;
  form.scrollIntoView();
  $("nama").focus({ preventScroll: true });
});

// Validasi formulir
function cek(input) {
  let pesan = "";
  if (!input.value.trim()) pesan = "Bagian ini wajib diisi.";
  else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()))
    pesan = "Email belum valid. Contoh: nama@email.com";
  input.setAttribute("aria-invalid", pesan !== "");
  input.parentElement.querySelector("small").textContent = pesan;
  return pesan === "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const isian = [...form.querySelectorAll("input, select, textarea")];
  const salah = isian.filter((i) => !cek(i));
  $("sukses").textContent = "";
  if (salah.length) return salah[0].focus();
  $("sukses").textContent = `Terima kasih, ${$("nama").value.trim()}! Minatmu sudah dicatat (simulasi aja).`;
  form.reset();
  isian.forEach((i) => i.removeAttribute("aria-invalid"));
});

tampilkan();
