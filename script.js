const newsContainer = document.getElementById('news-container');
const searchInput = document.getElementById('search');

// Dummy berita terbaru dengan deskripsi panjang
let allNews = [
  {
    title: "Presiden Prabowo Terima Kunjungan Marc Marquez di Istana Merdeka",
    description: "Presiden Republik Indonesia, Prabowo Subianto, menerima kunjungan juara dunia MotoGP Marc Marquez bersama dua pembalap muda Indonesia, Mario Aji dan Veda Ega Pratama, di Istana Merdeka, Jakarta, pada Selasa, 30 September 2025. Pertemuan ini menegaskan komitmen Indonesia dalam mengembangkan sport tourism dan melahirkan generasi baru pembalap Tanah Air. Dalam kesempatan tersebut, Presiden Prabowo menyampaikan dukungannya terhadap pembinaan pembalap muda Indonesia dan menyambut baik kerja sama internasional dalam bidang olahraga otomotif. Marc Marquez juga mengungkapkan kekagumannya terhadap fasilitas latihan yang tersedia di Indonesia dan berharap dapat memberikan inspirasi bagi generasi muda.",
    url: "#",
    urlToImage: "motogp.jpg"
  },
  {
    title: "Demo Buruh 30 September 2025 Ditunda, Ini Penjelasannya",
    description: "Aksi demo buruh yang awalnya dijadwalkan pada 30 September 2025 di depan gedung DPR RI resmi ditunda. Penundaan dilakukan setelah pimpinan DPR RI memutuskan untuk menerima langsung delegasi buruh untuk membahas tuntutan mereka terkait kenaikan upah minimum tahun 2026. Para buruh sebelumnya menuntut kenaikan upah antara 8,5% hingga 10,5% agar menyesuaikan dengan inflasi dan kebutuhan hidup yang semakin meningkat. Pemerintah juga memastikan akan mendengarkan masukan dari serikat pekerja, seraya menekankan pentingnya dialog dan kerja sama untuk menjaga stabilitas ekonomi.",
    url: "#",
    urlToImage: "demo.jpg"
  },
  {
    title: "Samsung Galaxy S25 FE Resmi Diluncurkan di Indonesia",
    description: "Samsung secara resmi meluncurkan Galaxy S25 FE di Indonesia. Smartphone ini dilengkapi dengan teknologi AI flagship terbaru, layar AMOLED 120Hz, dan kamera yang ditingkatkan untuk menghasilkan foto berkualitas tinggi. Samsung Galaxy S25 FE hadir dengan harga yang lebih terjangkau dibandingkan seri sebelumnya, sehingga memberikan pilihan yang menarik bagi konsumen yang mencari performa tinggi dengan budget lebih efisien. Selain itu, Samsung juga menambahkan berbagai fitur keamanan dan software terbaru untuk meningkatkan pengalaman pengguna secara keseluruhan.",
    url: "#",
    urlToImage: "samsung s25.jpg"
  },
  {
    title: "Cuaca Ekstrem Diperkirakan Terjadi di Beberapa Wilayah Indonesia",
    description: "BMKG mengeluarkan peringatan dini terkait cuaca ekstrem yang diperkirakan akan terjadi di beberapa wilayah Indonesia mulai 30 September hingga 6 Oktober 2025. Peringatan ini meliputi potensi hujan lebat, angin kencang, dan gelombang tinggi di daerah pesisir. Masyarakat diimbau untuk selalu memantau perkembangan cuaca melalui media resmi dan mengambil langkah antisipasi, termasuk menunda perjalanan bila diperlukan dan memperhatikan keamanan rumah serta lingkungan sekitar. BMKG juga menegaskan pentingnya kesiapsiagaan semua pihak untuk menghadapi kondisi cuaca yang tidak menentu.",
    url: "#",
    urlToImage: "cuaca ekstream.jpg" // nama file sudah sesuai
  }
];

// Fungsi tampilkan berita
function displayNews(newsArray) {
  newsContainer.innerHTML = '';
  newsArray.forEach((article, index) => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.style.animationDelay = `${index * 0.2}s`; // stagger fade-in
    card.innerHTML = `
      <img src="${article.urlToImage}" alt="Gambar Berita">
      <div class="content">
        <h3>${article.title}</h3>
        <p>${article.description}</p>
        <a href="${article.url}" target="_blank">Baca Selengkapnya</a>
      </div>
    `;
    newsContainer.appendChild(card);
  });
}

// Fungsi search
function searchNews() {
  const query = searchInput.value.toLowerCase();
  const filtered = allNews.filter(article =>
    article.title.toLowerCase().includes(query) ||
    article.description.toLowerCase().includes(query)
  );
  displayNews(filtered);
}

// Initialize
displayNews(allNews);
