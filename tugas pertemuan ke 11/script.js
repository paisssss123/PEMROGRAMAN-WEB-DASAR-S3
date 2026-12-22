// Mengambil elemen form dan input menggunakan document.querySelector()
const contactForm = document.querySelector("#contactForm");
const inputNama = document.querySelector("#nama");
const inputEmail = document.querySelector("#email");
const inputPesan = document.querySelector("#pesan");

// Mengambil elemen pesan error dan sukses
const errorNama = document.querySelector("#errorNama");
const errorEmail = document.querySelector("#errorEmail");
const errorPesan = document.querySelector("#errorPesan");
const successMsg = document.querySelector("#successMsg");

// --- Fungsi Validasi Per-Field (Agar bisa dipakai ulang di berbagai event) ---
function validasiNama() {
  const nilai = inputNama.value.trim();
  if (nilai === "") {
    errorNama.textContent = "Nama wajib diisi.";
    inputNama.classList.add("input-error");
    return false;
  } else {
    errorNama.textContent = "";
    inputNama.classList.remove("input-error");
    return true;
  }
}

function validasiEmail() {
  const nilai = inputEmail.value.trim();
  if (nilai === "") {
    errorEmail.textContent = "Email wajib diisi.";
    inputEmail.classList.add("input-error");
    return false;
  } else if (!nilai.includes("@")) {
    errorEmail.textContent = "Email tidak valid (harus mengandung karakter '@').";
    inputEmail.classList.add("input-error");
    return false;
  } else {
    errorEmail.textContent = "";
    inputEmail.classList.remove("input-error");
    return true;
  }
}

function validasiPesan() {
  const nilai = inputPesan.value.trim();
  if (nilai === "") {
    errorPesan.textContent = "Pesan wajib diisi.";
    inputPesan.classList.add("input-error");
    return false;
  } else if (nilai.length < 10) {
    errorPesan.textContent = `Pesan terlalu pendek (minimal 10 karakter, saat ini ${nilai.length}).`;
    inputPesan.classList.add("input-error");
    return false;
  } else {
    errorPesan.textContent = "";
    inputPesan.classList.remove("input-error");
    return true;
  }
}

// --- Event Tambahan (Nilai Plus): Validasi langsung saat pengguna mengetik / pindah field ---
inputNama.addEventListener("input", validasiNama);
inputEmail.addEventListener("change", validasiEmail);
inputPesan.addEventListener("input", validasiPesan);

// --- Event Utama: Validasi saat form disubmit ---
contactForm.addEventListener("submit", function (event) {
  // Mencegah halaman me-reload
  event.preventDefault();

  // Jalankan semua fungsi validasi
  const isNamaValid = validasiNama();
  const isEmailValid = validasiEmail();
  const isPesanValid = validasiPesan();

  // Reset pesan sukses sebelumnya
  successMsg.textContent = "";

  // Jika SEMUA field valid
  if (isNamaValid && isEmailValid && isPesanValid) {
    // Hapus semua pesan error yang tersisa
    errorNama.textContent = "";
    errorEmail.textContent = "";
    errorPesan.textContent = "";

    // Tampilkan notifikasi sukses
    alert("Pesan berhasil dikirim!");
    successMsg.textContent = "Terima kasih! Pesan Anda berhasil dikirim.";

    // Kosongkan form setelah berhasil dikirim
    contactForm.reset();
  }
});
