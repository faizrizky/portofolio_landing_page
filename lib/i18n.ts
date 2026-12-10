// UI strings in Indonesian (baku, mengikuti KBBI) and English, plus a helper
// that swaps CMS fields for their English translation when available.
export const LANGS = ["id", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_COOKIE = "lang";

export const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang);

const id = {
  nav: { work: "Karya", about: "Tentang", services: "Layanan", contact: "Kontak", cta: "Mulai proyek", resume: "CV Saya", switchTo: "Ganti bahasa ke Inggris" },
  hero: { primary: "Diskusikan proyek", secondary: "Lihat proyek" },
  about: { hello: "Halo, saya", cta: "Mari berdiskusi", photoAlt: "Foto" },
  signpost: { before: "Produk tanpa arah yang jelas tidak hanya", highlight: "membingungkan tim,", after: "tetapi juga membuang waktu dan biaya" },
  approach: {
    title: "Dari kebingungan produk menuju keputusan yang lebih jelas",
    label: "Pendekatan saya:",
    items: [
      {
        question: "Bingung fitur mana yang harus didahulukan?",
        problem: "Daftar fitur terus bertambah tanpa urutan yang jelas sehingga tim sibuk, tetapi produk tidak kunjung siap dipakai.",
        approach: ["Menggali kebutuhan pengguna dan bisnis", "Menentukan cakupan dan prioritas MVP", "Menyusun peta jalan dan rencana sprint"],
      },
      {
        question: "Membangun tanpa rancangan?",
        problem: "Langsung menulis kode tanpa desain sistem berujung pada tampilan yang tidak konsisten, biaya yang membengkak, dan banyak pekerjaan ulang.",
        approach: ["Merancang alur dan arsitektur sebelum menulis kode", "Mencatat keputusan teknis (ADR)", "Menyelaraskan solusi dengan target bisnis"],
      },
      {
        question: "Kemajuan proyek tidak terlihat?",
        problem: "Pemangku kepentingan tidak tahu sejauh mana pekerjaan berjalan, dan risiko baru ketahuan menjelang tenggat.",
        approach: ["Sprint Scrum dengan demo rutin", "Mengelola risiko dan perubahan cakupan sejak awal", "Laporan kemajuan yang jujur dan terukur"],
      },
    ],
  },
  services: {
    title: "Pilih layanan yang tepat untuk produk kamu",
    subtitle: "Dari ide baru hingga produk yang siap digunakan, mulailah dari tahap yang kamu butuhkan sekarang.",
    why: "Mengapa diperlukan",
    discuss: "Diskusikan",
  },
  testimonials: { title: "Kata mereka yang pernah bekerja sama", stars: "dari 5 bintang" },
  experience: {
    title: "Inilah yang akan kamu rasakan saat bekerja sama dengan saya",
    items: [
      "Fokus dan tanggung jawab penuh pada setiap proyek",
      "Bekerja langsung dengan saya, manajer proyek TI sekaligus pengembang dengan pengalaman lebih dari tujuh tahun",
      "Satu orang yang memahami sisi bisnis dan teknis, tanpa rantai komunikasi yang panjang",
      "Proses Scrum dengan sprint dan demo rutin",
      "Rencana yang disesuaikan dengan tujuan bisnis kamu",
      "Keputusan teknis yang terdokumentasi dengan jelas",
      "Tahapan dan target yang diselesaikan tepat waktu",
      "Mitra teknis yang dapat kamu percaya",
    ],
    cta: "Mari berdiskusi",
  },
  faq: {
    title: "Pertanyaan yang sering diajukan",
    items: [
      { q: "Saya sudah membangun produk dengan alat AI. Bisakah kamu membantu?", a: "Bisa. Saya meninjau prototipe atau MVP kamu, merapikan arsitektur dan kodenya, lalu bersama-sama menentukan apa yang perlu diperbaiki atau dibangun berikutnya agar siap dipakai pengguna sungguhan." },
      { q: "Berapa lama sebuah proyek biasanya berjalan?", a: "Bergantung pada cakupannya. Setelah tahap riset kebutuhan, saya menyusun estimasi jadwal per tahap. MVP sederhana biasanya dapat dirilis dalam hitungan minggu, sedangkan sistem yang lebih kompleks dikerjakan bertahap per sprint." },
      { q: "Apakah kamu bekerja dengan bisnis kecil yang tidak memiliki tim teknis?", a: "Ya. Saya menjelaskan setiap keputusan dengan bahasa yang mudah dipahami dan dapat menangani seluruh prosesnya, mulai dari perencanaan hingga peluncuran." },
      { q: "Apakah masukan dan revisi sudah termasuk?", a: "Sudah. Setiap sprint diakhiri dengan demo sehingga masukan kamu langsung masuk ke iterasi berikutnya." },
      { q: "Seberapa cepat kamu merespons?", a: "Saya berusaha membalas pesan pada hari kerja yang sama dan mengirim laporan kemajuan secara berkala, termasuk jika ada kendala." },
      { q: "Bagaimana skema biayanya?", a: "Biaya disepakati di awal berdasarkan cakupan dan tahapan pekerjaan sehingga tidak ada kejutan. Pembayaran dapat dibagi per tahap." },
      { q: "Bisakah saya hanya memakai beberapa tahap layanan?", a: "Bisa. Kamu dapat memulai dari tahap yang paling dibutuhkan, misalnya hanya riset kebutuhan atau hanya pengembangan MVP." },
      { q: "Apakah kamu bisa bekerja jarak jauh?", a: "Bisa. Saya terbiasa bekerja jarak jauh melalui rapat daring, papan tugas bersama, dan laporan kemajuan yang terjadwal." },
    ],
  },
  marquee: { top: ["DARI IDE", "JADI PRODUK"], bottom: "TEPAT WAKTU, TANPA DRAMA", pillTop: "Terencana & tuntas ✅", pillBottom: "Yuk, ngobrol dulu ☕" },
  work: { pill: "Karya", title: "Proyek yang sudah", titleAccent: "saya kerjakan", empty: "Belum ada proyek yang dipublikasikan.", featured: "Unggulan" },
  footer: {
    title: "Siap bekerja sama?",
    cta: "Mulai proyek",
    latest: "Proyek terbaru",
    explore: "Jelajahi",
    talk: "Mari berdiskusi",
    rights: "Hak cipta dilindungi.",
  },
  project: {
    resultSignpost: { before: "Strategi sudah berjalan.", highlight: "Ini hasilnya", after: "bagi para penggunanya." },
    back: "Semua proyek",
    role: "Peran",
    context: "Konteks",
    problem: "Masalahnya",
    myRole: "Peran saya",
    stack: "Teknologi",
    strategyEyebrow: "Strategi & taktik",
    strategyTitle: "Cara saya menyelesaikannya",
    proofEyebrow: "Bukti konsep",
    proofTitle: "Lihat hasilnya",
    live: "Demo langsung",
    source: "Kode sumber",
    metricEyebrow: "Hasil",
    metricTitle: "Manfaat yang dirasakan",
    reflection: "Refleksi",
    upNextEyebrow: "Selanjutnya",
    upNextTitle: "Proyek lainnya",
    screenshot: "tangkapan layar",
  },
  contact: "Hubungi saya",
  close: "Tutup",
  loadError: "Gagal memuat konten. Pastikan NEXT_PUBLIC_API_URL mengarah ke panel admin yang sedang berjalan.",
  waMessage: (name: string) => `Halo ${name}, saya tertarik berdiskusi tentang proyek.`,
};

const en: typeof id = {
  nav: { work: "Work", about: "About", services: "Services", contact: "Contact", cta: "Start a project", resume: "My Resume", switchTo: "Switch language to Indonesian" },
  hero: { primary: "Discuss a project", secondary: "View projects" },
  about: { hello: "Hi, I'm", cta: "Let's talk", photoAlt: "Photo of" },
  signpost: { before: "A product without clear direction doesn't just", highlight: "confuse the team,", after: "it wastes time and money" },
  approach: {
    title: "From product confusion to clearer decisions",
    label: "My approach:",
    items: [
      {
        question: "Unsure which features come first?",
        problem: "The feature list keeps growing without a clear order, so the team stays busy but the product never feels ready to use.",
        approach: ["Uncover user and business needs", "Define the MVP scope and priorities", "Build a roadmap and sprint plan"],
      },
      {
        question: "Building without a plan?",
        problem: "Jumping straight into code without a system design leads to inconsistent screens, rising costs, and a lot of rework.",
        approach: ["Design flows and architecture before coding", "Record technical decisions (ADRs)", "Align the solution with business goals"],
      },
      {
        question: "Can't see how the project is going?",
        problem: "Stakeholders don't know how far along the work is, and risks only surface as the deadline approaches.",
        approach: ["Scrum sprints with regular demos", "Manage risks and scope changes early", "Honest, measurable progress reports"],
      },
    ],
  },
  services: {
    title: "Find the service that's right for your product",
    subtitle: "From a new idea to a live product, start with the step you need right now.",
    why: "Why it's needed",
    discuss: "Discuss",
  },
  testimonials: { title: "What people I've worked with say", stars: "out of 5 stars" },
  experience: {
    title: "Here's what you'll experience when we work together",
    items: [
      "Focus, care, and ownership on every project",
      "Working directly with me, an IT project manager and developer with 7+ years of experience",
      "One person who understands both business and tech, with no long chain of hand-offs",
      "A Scrum process with sprints and regular demos",
      "A plan tailored to your business goals",
      "Clearly documented technical decisions",
      "Stages and milestones delivered on time",
      "A technical partner you can trust",
    ],
    cta: "Let's talk",
  },
  faq: {
    title: "People also ask",
    items: [
      { q: "I've built my product with AI tools. Can you help?", a: "Yes. I review your prototype or MVP, tidy up its architecture and code, and then we decide together what to fix or build next so it's ready for real users." },
      { q: "How long does a project usually take?", a: "It depends on the scope. After the discovery stage, I put together a timeline for each stage. A simple MVP can usually ship within weeks, while more complex systems are built step by step, sprint by sprint." },
      { q: "Do you work with small businesses that don't have a tech team?", a: "Yes. I explain every decision in plain language and can handle the whole process, from planning to launch." },
      { q: "Are feedback and revisions included?", a: "They are. Every sprint ends with a demo, so your feedback goes straight into the next iteration." },
      { q: "How quickly do you respond?", a: "I aim to reply on the same working day and share regular progress updates, including when something gets in the way." },
      { q: "How does pricing work?", a: "The fee is agreed upfront based on the scope and stages of work, so there are no surprises. Payments can be split by stage." },
      { q: "Can I use only some of the service stages?", a: "Of course. You can start with the stage you need most, such as discovery only or MVP development only." },
      { q: "Can you work remotely?", a: "Yes. I'm used to working remotely through online meetings, shared task boards, and scheduled progress reports." },
    ],
  },
  marquee: { top: ["BOLD IDEAS", "CLEAN CODE"], bottom: "YOUR TECH PARTNER", pillTop: "Bold ideas 💪", pillBottom: "Let's chat! ☕" },
  work: { pill: "Work", title: "Projects I've", titleAccent: "worked on", empty: "No projects have been published yet.", featured: "Featured" },
  footer: {
    title: "Ready to work together?",
    cta: "Start a project",
    latest: "Latest projects",
    explore: "Explore",
    talk: "Let's talk",
    rights: "All rights reserved.",
  },
  project: {
    resultSignpost: { before: "The strategy is in place.", highlight: "Here's the result", after: "for the people using it." },
    back: "All projects",
    role: "Role",
    context: "Context",
    problem: "The problem",
    myRole: "My role",
    stack: "Tech stack",
    strategyEyebrow: "Strategy & tactics",
    strategyTitle: "How I solved it",
    proofEyebrow: "Proof of concept",
    proofTitle: "See the result",
    live: "Live demo",
    source: "Source code",
    metricEyebrow: "Results",
    metricTitle: "The impact",
    reflection: "Reflection",
    upNextEyebrow: "Up next",
    upNextTitle: "More projects",
    screenshot: "screenshot",
  },
  contact: "Contact me",
  close: "Close",
  loadError: "Couldn't load the content. Make sure NEXT_PUBLIC_API_URL points to a running admin panel.",
  waMessage: (name: string) => `Hi ${name}, I'd like to discuss a project.`,
};

export const dictionaries = { id, en };
export type Dict = typeof id;

// Returns the record with its English fields applied when lang is "en".
export function localize<T extends { translations?: string | null }>(record: T, lang: Lang): T {
  if (lang === "id" || !record.translations) return record;
  try {
    const t = JSON.parse(record.translations)?.[lang];
    return t && typeof t === "object" ? { ...record, ...t } : record;
  } catch {
    return record;
  }
}
