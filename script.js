// Cara menjalankan: buka index.html di browser, lalu tekan F12 untuk melihat Console.
// Baris di bawah mencari elemen <p> di dalam <footer> dan mengganti teksnya.

const tahun = new Date().getFullYear();
const footerText = document.querySelector("footer p");

footerText.textContent = `© ${tahun} — dibuat sendiri, baris per baris.`;

console.log("Script berjalan. Tahun:", tahun);
