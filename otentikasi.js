/**
 * File: otentikasi.js
 * Fungsi untuk melakukan otentikasi login
 */

function login() {
    // 1. Definisikan kredensial yang benar
    const USERNAME_BENAR = "user";
    const PASSWORD_BENAR = "pass";

    // 2. Ambil nilai dari input form HTML
    const inputUsername = document.getElementById("username").value;
    const inputPassword = document.getElementById("password").value;

    // 3. Lakukan pengecekan otentikasi
    if (inputUsername === USERNAME_BENAR && inputPassword === PASSWORD_BENAR) {
        // --- KASUS SUKSES ---
        alert("Login Berhasil! Selamat datang.");
        
        // Redirect ke halaman sukses
        window.location.href = "berhasil.html";
        
    } else {
        // --- KASUS GAGAL ---
        alert("Login Gagal! Cek kembali Username dan Password Anda.");
        
        // Optional: Bersihkan field password setelah gagal
        document.getElementById("password").value = "";
    }
}