/**
 * File: script.js
 * (Tidak ada perubahan pada logika, hanya desain HTML/CSS yang diubah)
 */
function displaySelectedImage() {
    const selectElement = document.getElementById('imageSelect');
    const selectedImageFile = selectElement.value; 

    const imageElement = document.getElementById('displayImage');

    if (selectedImageFile) {
        // Tampilkan gambar dan alert
        imageElement.src = selectedImageFile; 
        imageElement.style.display = 'block'; 

        alert("Ini gambar " + selectedImageFile);

    } else {
        // Sembunyikan gambar
        imageElement.src = ""; 
        imageElement.style.display = 'none'; 
    }
}