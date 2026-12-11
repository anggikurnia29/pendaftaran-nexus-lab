document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formPendaftaran");
  const alertBox = document.getElementById("alertSuccess");
  const alertMessage = document.getElementById("alertMessage");
  const closeAlert = document.getElementById("closeAlert");
  const tabelPendaftar = document.getElementById("tabelPendaftar");
  const totalPendaftarStat = document.getElementById("totalPendaftarStat");
  const btnExportCsv = document.getElementById("btnExportCsv");

  // Input Elements
  const inputNama = document.getElementById("nama");
  const inputNim = document.getElementById("nim");
  const inputProdi = document.getElementById("prodi");
  const inputEmail = document.getElementById("email");
  const inputAlasan = document.getElementById("alasan");

  // Live Preview Elements
  const prevNama = document.getElementById("prevNama");
  const prevNim = document.getElementById("prevNim");
  const prevProdi = document.getElementById("prevProdi");
  const prevEmail = document.getElementById("prevEmail");

  // Ambil data dari localStorage jika sudah ada
  let daftarAnggota = JSON.parse(localStorage.getItem("nexus_pendaftar")) || [];

  // Fitur Interaktif 1: Live Preview Kartu Calon Anggota saat mengetik
  inputNama.addEventListener("input", () => {
    prevNama.textContent = inputNama.value.trim() || "Nama Lengkap Anda";
  });

  inputNim.addEventListener("input", () => {
    prevNim.textContent = inputNim.value.trim()
      ? `NIM: ${inputNim.value.trim()}`
      : "NIM: -";
  });

  inputProdi.addEventListener("change", () => {
    prevProdi.textContent = inputProdi.value || "Program Studi";
  });

  inputEmail.addEventListener("input", () => {
    prevEmail.textContent = inputEmail.value.trim() || "email@domain.com";
  });

  // Fungsi menampilkan/menghapus pesan error validasi
  function setError(inputEl, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (message) {
      inputEl.classList.add("invalid");
      errEl.textContent = message;
      return false;
    } else {
      inputEl.classList.remove("invalid");
      errEl.textContent = "";
      return true;
    }
  }

  // Validasi format email menggunakan Regex
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // Validasi seluruh input
  function validateForm() {
    const namaVal = inputNama.value.trim();
    const nimVal = inputNim.value.trim();
    const prodiVal = inputProdi.value;
    const emailVal = inputEmail.value.trim();
    const alasanVal = inputAlasan.value.trim();

    const validNama = setError(
      inputNama,
      "errNama",
      namaVal === "" ? "Nama lengkap wajib diisi." : "",
    );

    let nimError = "";
    if (nimVal === "") {
      nimError = "NIM wajib diisi.";
    } else if (!/^\d+$/.test(nimVal)) {
      nimError = "NIM hanya boleh berisi angka.";
    }
    const validNim = setError(inputNim, "errNim", nimError);

    const validProdi = setError(
      inputProdi,
      "errProdi",
      prodiVal === "" ? "Silakan pilih program studi." : "",
    );

    let emailError = "";
    if (emailVal === "") {
      emailError = "Email wajib diisi.";
    } else if (!isValidEmail(emailVal)) {
      emailError = "Format email tidak valid (contoh: nama@kampus.ac.id).";
    }
    const validEmail = setError(inputEmail, "errEmail", emailError);

    const validAlasan = setError(
      inputAlasan,
      "errAlasan",
      alasanVal === "" ? "Alasan bergabung wajib diisi." : "",
    );

    return validNama && validNim && validProdi && validEmail && validAlasan;
  }

  // Render tabel rekap pendaftar & statistik
  function renderData() {
    totalPendaftarStat.textContent = daftarAnggota.length;

    if (daftarAnggota.length === 0) {
      tabelPendaftar.innerHTML = `<tr><td colspan="3" class="empty-row">Belum ada data pendaftar.</td></tr>`;
      return;
    }

    tabelPendaftar.innerHTML = daftarAnggota
      .map(
        (item) => `
        <tr>
          <td>${escapeHtml(item.nama)}</td>
          <td>${escapeHtml(item.nim)}</td>
          <td>${escapeHtml(item.prodi)}</td>
        </tr>
      `,
      )
      .join("");
  }

  // Mencegah XSS saat merender input pengguna ke HTML
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Handle Submit Form
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const kodeReg = "NX-" + Math.floor(1000 + Math.random() * 9000);
    const dataBaru = {
      kode: kodeReg,
      nama: inputNama.value.trim(),
      nim: inputNim.value.trim(),
      prodi: inputProdi.value,
      email: inputEmail.value.trim(),
      alasan: inputAlasan.value.trim(),
      waktu: new Date().toLocaleString("id-ID"),
    };

    daftarAnggota.unshift(dataBaru);
    localStorage.setItem("nexus_pendaftar", JSON.stringify(daftarAnggota));
    renderData();

    // Tampilkan notifikasi pendaftaran berhasil
    alertMessage.textContent = `Terima kasih, ${dataBaru.nama} (${dataBaru.prodi}). Kode registrasi Anda: ${kodeReg}.`;
    alertBox.classList.remove("hidden");
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });

    // Reset form & live preview
    form.reset();
    prevNama.textContent = "Nama Lengkap Anda";
    prevNim.textContent = "NIM: -";
    prevProdi.textContent = "Program Studi";
    prevEmail.textContent = "email@domain.com";
  });

  // Tutup notifikasi
  closeAlert.addEventListener("click", () => {
    alertBox.classList.add("hidden");
  });

  // Fitur Tambahan: Export Data ke CSV untuk Panitia
  btnExportCsv.addEventListener("click", () => {
    if (daftarAnggota.length === 0) {
      alert("Belum ada data pendaftar untuk diunduh.");
      return;
    }

    const header = [
      "Kode Registrasi",
      "Nama Lengkap",
      "NIM",
      "Program Studi",
      "Email",
      "Alasan",
      "Waktu Daftar",
    ];
    const rows = daftarAnggota.map((d) => [
      d.kode,
      `"${d.nama.replace(/"/g, '""')}"`,
      d.nim,
      `"${d.prodi}"`,
      d.email,
      `"${d.alasan.replace(/"/g, '""')}"`,
      `"${d.waktu}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "data_pendaftar_nexus_lab.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // Inisialisasi tampilan awal
  renderData();
});
