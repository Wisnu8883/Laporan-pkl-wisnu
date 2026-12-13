
// ================= DATA DETAIL PRODUK RED SYSTEM =================

const appsData = {
  forstaff: {
    title: "Forstaff",
    sub: "HR Management System",
    tagline: "Manage Your People, Maximize Their Potential",
    gradient: "linear-gradient(155deg, #004BB5 0%, #003587 100%)",
    desc: "Forstaff adalah sistem manajemen sumber daya manusia (HRIS) terpadu dari RED System yang memudahkan perusahaan dalam mengelola absensi digital berbasis lokasi, pengajuan cuti, penjadwalan shift kerja, hingga perhitungan penggajian (payroll) karyawan secara otomatis."
  },

  akunta: {
    title: "Akunta",
    sub: "Accounting & Financial Management System",
    tagline: "Smarter Accounting, Better Business Decisions.",
    gradient: "linear-gradient(155deg, #F07B22 0%, #E06210 100%)",
    desc: "Akunta merupakan perangkat lunak akuntansi berbasis cloud yang dirancang untuk membantu pelaku usaha dan UMKM mencatat transaksi keuangan harian, mengelola arus kas, faktur, serta menyusun laporan laba rugi dan neraca secara real-time."
  },

  redpos: {
    title: "RedPOS",
    sub: "Point of Sale & Business Management System",
    tagline: "Sell Smarter, Manage Faster, Grow Bigger.",
    gradient: "linear-gradient(155deg, #870F0A 0%, #5B0603 100%)",
    desc: "RedPOS adalah sistem kasir pintar (Point of Sale) yang mempercepat proses transaksi penjualan, memantau ketersediaan stok barang secara akurat, serta menyajikan analisis performa penjualan cabang untuk mendukung pertumbuhan bisnis."
  },

  neomr: {
    title: "Neo MR",
    sub: "Electronic Medical Record System",
    tagline: "Smarter Healthcare, Better Patient Care.",
    gradient: "linear-gradient(155deg, #00A8A8 0%, #00869B 100%)",
    desc: "Neo MR merupakan sistem rekam medis elektronik (Electronic Medical Record) terintegrasi yang membantu klinik, praktik dokter, dan fasilitas layanan kesehatan dalam mendigitalkan riwayat medis pasien, antrean, serta administrasi layanan."
  },

  pulsain: {
    title: "Pulsain",
    sub: "PPOB & Digital Payment System",
    tagline: "One Platform, Endless Digital Transactions.",
    gradient: "linear-gradient(145deg, #2D49A6 0%, #4E8B63 65%, #75B332 100%)",
    desc: "Pulsain adalah platform layanan pembayaran digital dan PPOB serba ada untuk pengisian pulsa, paket data, token listrik, serta pembayaran berbagai tagihan bulanan dengan proses transaksi yang cepat dan andal."
  }
};


// ================= DATA DETAIL PROJEK MAGANG =================

const projects = {
  "nusa-medika": {
    cat: "Web Development — 2026",
    title: "Nusa medika",
    role: "Frontend & Web Developer",
    tools: "HTML5, CSS3, JavaScript",

    mainImg: "rumah sakit.png",

    sub1: "tentang.png",

    cap1: "Halaman About",

    sub2: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",

    cap2: "Antarmuka Jadwal Dokter & Pendaftaran Poliklinik",

    desc1: "Nusa medika merupakan pengembangan sistem informasi berbasis web untuk layanan rumah sakit yang dirancang agar pasien dan pengunjung dapat memperoleh informasi medis secara cepat, akurat, dan terstruktur.",

    desc2: "Fokus utama pengerjaan meliputi penyusunan hierarki informasi jadwal praktik dokter, alur pendaftaran konsultasi poliklinik, direktori fasilitas rawat inap, serta layanan kontak darurat yang responsif pada perangkat desktop maupun ponsel.",

    next: "kilatfood"
  },

  "kilatfood": {
    cat: "UI/UX Design — 2026",
    title: "KilatFood",
    role: "UI/UX Designer",
    tools: "Figma, Wireframing, Interactive Prototype",

    mainImg: "utama.webp",

    sub1: "ui 1.webp",

    cap1: "Eksplorasi Katalog Menu & Sistem Komponen UI",

    sub2: "ui 2.png",

    cap2: "Alur Pemesanan Cepat & Ringkasan Keranjang",

    desc1: "KilatFood adalah perancangan antarmuka (UI) dan pengalaman pengguna (UX) untuk platform pemesanan website restoran makanan cepat saji dengan orientasi pada kecepatan transaksi pelanggan.",

    desc2: "Tahapan perancangan mencakup penyusunan wireframe alur pemesanan, pembuatan komponen design system yang konsisten, penataan katalog menu yang mudah dipindai, hingga prototipe interaktif dari pemilihan paket hingga konfirmasi pesanan.",

    next: "nusa-medika"
  }
};


// ================= ELEMENT SELECTOR =================

const $ = (id) => document.getElementById(id);

let activeId = "nusa-medika";
let lastScroll = 0;


// ================= NAVIGASI MOBILE =================

$("menu-btn").onclick = () => {
  const isOpen = $("menu").classList.toggle("open");

  $("menu-btn").setAttribute(
    "aria-expanded",
    String(isOpen)
  );
};

$("menu").onclick = (e) => {
  if (e.target.tagName === "A") {
    document.querySelectorAll("#menu a").forEach((a) => {
      a.classList.remove("active");
    });

    e.target.classList.add("active");
  }

  $("menu").classList.remove("open");

  $("menu-btn").setAttribute(
    "aria-expanded",
    "false"
  );
};


// ================= FITUR GANTI FOTO HERO =================

$("portrait-upload-btn").onclick = () => {
  $("portrait-file-input").click();
};

$("portrait-file-input").onchange = (e) => {
  const file = e.target.files && e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = (ev) => {
    $("hero-portrait-img").src = ev.target.result;
  };

  reader.readAsDataURL(file);
};


// ================= MODAL DETAIL PRODUK =================

const appModal = $("app-modal");

document.querySelectorAll(".rs-explore-btn").forEach((btn) => {

  btn.onclick = () => {

    const app = appsData[btn.dataset.app];

    if (!app) return;

    $("modal-app-banner").style.background = app.gradient;

    $("modal-app-sub").textContent = app.sub;

    $("modal-app-title").textContent = app.title;

    $("modal-app-desc").textContent = app.desc;

    $("modal-app-tagline").textContent = `"${app.tagline}"`;

    appModal.classList.add("open");

    $("modal-app-close").focus();
  };

});


// ================= TUTUP MODAL =================

function closeAppModal() {
  appModal.classList.remove("open");
}

$("modal-app-close").onclick = closeAppModal;

appModal.onclick = (e) => {
  if (e.target === appModal) {
    closeAppModal();
  }
};


// ================= BUKA DETAIL PROJEK =================

function openProject(id) {

  const p = projects[id];

  if (!p) return;

  activeId = id;

  lastScroll = window.scrollY;

  $("menu").classList.remove("open");

  $("menu-btn").setAttribute(
    "aria-expanded",
    "false"
  );

  $("d-cat").textContent = p.cat;

  $("d-title").textContent = p.title;

  $("d-role").textContent = p.role;

  $("d-tools").textContent = p.tools;

  $("d-main-img").src = p.mainImg;

  $("d-main-img").alt = p.title;

  $("d-sub1").src = p.sub1;

  $("d-sub1").alt = p.cap1;

  $("d-cap1").textContent = p.cap1;

  $("d-sub2").src = p.sub2;

  $("d-sub2").alt = p.cap2;

  $("d-cap2").textContent = p.cap2;

  $("d-desc1").textContent = p.desc1;

  $("d-desc2").textContent = p.desc2;

  $("home-view").hidden = true;

  $("detail-view").hidden = false;

  $("menu").style.display = "none";

  $("menu-btn").style.display = "none";

  $("back-btn").hidden = false;

  window.scrollTo(0, 0);
}


// ================= KEMBALI KE HALAMAN UTAMA =================

function closeProject() {

  $("detail-view").hidden = true;

  $("home-view").hidden = false;

  $("menu").style.display = "";

  $("menu-btn").style.display = "";

  $("back-btn").hidden = true;

  window.scrollTo(0, lastScroll);
}


// ================= EVENT KLIK PROJEK =================

document.querySelectorAll(".work").forEach((el) => {

  el.onclick = () => {
    openProject(el.dataset.id);
  };

  el.onkeydown = (e) => {

    if (e.key === "Enter" || e.key === " ") {

      e.preventDefault();

      openProject(el.dataset.id);
    }

  };

});


// ================= TOMBOL NAVIGASI DETAIL =================

$("back-btn").onclick = closeProject;

$("back-footer").onclick = closeProject;

$("next-btn").onclick = () => {
  openProject(projects[activeId].next);
};


// ================= KLIK LOGO KEMBALI KE HOME =================

$("logo").onclick = () => {

  document.querySelectorAll("#menu a").forEach((a) => {
    a.classList.remove("active");
  });

  document.querySelector('#menu a[href="#perkenalan"]')
    .classList.add("active");

  if (!$("detail-view").hidden) {
    closeProject();
  }

};


// ================= KEYBOARD ESCAPE =================

document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    if (appModal.classList.contains("open")) {
      closeAppModal();
    }

    if ($("menu").classList.contains("open")) {

      $("menu").classList.remove("open");

      $("menu-btn").setAttribute(
        "aria-expanded",
        "false"
      );

    }

  }

});
