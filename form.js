document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("FormSaya");
  const hasil = document.getElementById("gatau");

  form.addEventListener("submit", function (dahtau) {
    dahtau.preventDefault();

    const apaan = document.getElementById("loe").value;
    const orang = document.getElementById("sue").value;

    hasil.style.display = "block";
    hasil.innerHTML = `
      <h2>Kisah Cerpen Romantis</h2>
      <p>Di bawah hujan sore itu, Dina berlari kecil sambil menutupi kepalanya dengan buku. 
      Tiba-tiba, ${orang} datang membawa ${cuk} dan tersenyum hangat.
      “Kamu bakal sakit kalau terus begitu,” ucapnya lembut. 
      Dina hanya ${apaan}, menyembunyikan wajah yang memerah.</p>

      <p>Sejak hari itu, mereka sering berjalan pulang bersama di bawah ${cuk} yang sama. 
      Langkah demi langkah terasa lebih dekat, seakan jarak hati ikut ${hah}. 
      Dina mulai sadar, kehangatan yang ia cari bukan lagi dari matahari. 
      Melainkan dari tatapan Arka yang tak pernah berpaling darinya.</p>
    `;
  });
});
