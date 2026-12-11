export type NewsCategory =
  | "Group Announcements"
  | "Business Developments"
  | "New Partnerships"
  | "Company Milestones"
  | "Industry Insights";

export interface NewsSection {
  heading: string;
  intro?: string;
  bullets?: { label: string; text: string }[];
  table?: {
    headers: string[];
    rows: string[][];
    totalRow?: string[];
  };
  closingNote?: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface NewsArticle {
  slug: string;
  title: string;
  subtitle?: string;
  category: NewsCategory;
  publishedLabel: string;
  entity: string;
  readTime: string;
  summary: string;
  salutation?: string;
  content: string[];
  signatories?: { name: string; role: string }[];
  sections?: NewsSection[];
  footerMotto?: string;
  complianceNote?: string;
  isEditableTemplate?: boolean;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Group Announcements",
  "Business Developments",
  "New Partnerships",
  "Company Milestones",
  "Industry Insights",
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "quarterly-institutional-briefing-q4-2026-outlook-2027",
    title: "Dari Meja Direksi: Memperkuat Fondasi Ekosistem Lintas Generasi",
    subtitle:
      "PT ARTHA ADIKARA GROUP · PERPETUAL CAPITAL & PRIVATE INVESTMENT HOLDING · QUARTERLY INSTITUTIONAL BRIEFING — Q4 2026 / OUTLOOK 2027",
    category: "Group Announcements",
    publishedLabel: "Jakarta, Desember 2026",
    entity: "PT Artha Adikara Group",
    readTime: "6 min read",
    summary:
      "Ringkasan pencapaian portofolio grup sepanjang akhir 2026, pengesahan Rencana Kerja & Anggaran Strategis (RKAP) 2027 sebesar IDR 10,00 Miliar, kerangka kemitraan strategis, dan komitmen filantropi lintas generasi.",
    salutation:
      "Kepada Yth. Mitra Strategis, Pemangku Kepentingan, dan Rekan Institusi,",
    content: [
      "Menutup tahun buku 2026 dan menyongsong tahun 2027, PT Artha Adikara Group terus meneguhkan posisinya sebagai perpetual private holding yang berfokus pada kepemilikan jangka panjang dan penciptaan nilai operasional lintas sektor. Berbeda dengan struktur investasi jangka pendek, pendekatan modal permanen (patient capital) memungkinkan kami bersama seluruh anak usaha memprioritaskan ketahanan arus kas, efisiensi rantai pasok, serta tata kelola perusahaan yang disiplin.",
      "Pada edisi buletin ini, kami merangkum pencapaian utama portofolio grup sepanjang akhir 2026, prioritas alokasi modal tahun 2027, serta komitmen berkelanjutan kami di bidang filantropi dan pelestarian lingkungan.",
    ],
    signatories: [
      {
        name: "Hansel Varian Putra Purnomo",
        role: "President Director",
      },
      {
        name: "Andrias Ruddy P",
        role: "Director, Strategy & Business Development",
      },
      {
        name: "Angel Christina P",
        role: "Director, Finance & Capital Stewardship",
      },
    ],
    sections: [
      {
        heading: "1. Sorotan Portofolio & Ekosistem Operasional",
        intro:
          "Sepanjang tahun 2026, PT Artha Adikara Group menjaga keseimbangan struktur aset antara Ekuitas Perusahaan Privat (77,00%) pada enam entitas inti dan Cadangan Ekuitas Publik BEI (23,00%) untuk likuiditas strategis:",
        bullets: [
          {
            label: "Logistik Maritim (Hansai Shipping Line)",
            text: "Penguatan kapasitas armada pengangkutan laut guna mendukung kelancaran distribusi komoditas dan kargo antarpulau maupun regional.",
          },
          {
            label:
              "Perdagangan Ekspor & Rantai Pasok (PT Global Expor Indonesia & Zhonglian Supply)",
            text: "Perluasan jaringan pengadaan (sourcing) dan ekspor komoditas industri ke mitra dagang internasional dengan integrasi logistik hulu-hilir.",
          },
          {
            label:
              "Energi, Agribisnis & Distribusi Pangan (Emerald Energies, AgriNusa Industries, & FreshMarket)",
            text: "Optimalisasi hilirisasi energi serta rantai distribusi pangan segar dan produk olahan pertanian untuk memenuhi permintaan pasar domestik dan regional.",
          },
          {
            label: "Cadangan Likuiditas Publik",
            text: "Portofolio terukur pada emiten infrastruktur, jasa pertambangan, dan energi di Bursa Efek Indonesia (ADHI, DEWA, BREN, BUMI) sebagai penyangga likuiditas grup.",
          },
        ],
      },
      {
        heading: "2. Rencana Kerja & Anggaran Strategis (RKAP) 2027",
        intro:
          "Direksi telah mengesahkan kerangka alokasi modal strategis tahun buku 2027 sebesar IDR 10.000.000.000 (IDR 10,00 Miliar) yang difokuskan pada ekspansi kapasitas riil dan penguatan tata kelola:",
        table: {
          headers: [
            "Pilar Alokasi Anggaran 2027",
            "Porsi (%)",
            "Alokasi Dana (IDR)",
            "Fokus Penggunaan",
          ],
          rows: [
            [
              "Ekspansi Armada & Logistik Maritim (Hansai Shipping Line)",
              "30,00%",
              "3.000.000.000",
              "Penambahan kapasitas armada dan peningkatan efisiensi operasional maritim.",
            ],
            [
              "Modal Kerja Perdagangan & Rantai Pasok (PT Global Expor Indonesia & Zhonglian)",
              "25,00%",
              "2.500.000.000",
              "Pembiayaan kontrak ekspor, pengadaan komoditas, dan distribusi B2B.",
            ],
            [
              "Hilirisasi Energi & Agribisnis-Pangan (Emerald, AgriNusa, FreshMarket)",
              "20,00%",
              "2.000.000.000",
              "Pengembangan fasilitas pengolahan dan perluasan jaringan distribusi pangan.",
            ],
            [
              "Cadangan Ekuitas Publik BEI (ADHI, DEWA, BREN, BUMI)",
              "15,00%",
              "1.500.000.000",
              "Cadangan likuiditas institusional dan pengelolaan portofolio saham publik.",
            ],
            [
              "Filantropi & Tanggung Jawab Sosial (kasihsetia.idn & Konservasi)",
              "5,00%",
              "500.000.000",
              "Dukungan berkelanjutan panti asuhan, pendidikan, dan rehabilitasi lingkungan.",
            ],
            [
              "Tata Kelola Korporat & Operasional Induk",
              "5,00%",
              "500.000.000",
              "Audit, kepatuhan hukum, sistem ERP/pelaporan, dan administrasi holding.",
            ],
          ],
          totalRow: [
            "TOTAL RENCANA ANGGARAN 2027",
            "100,00%",
            "10.000.000.000",
            "Penguatan Fundamental Ekosistem Grup",
          ],
        },
      },
      {
        heading: "3. Kemitraan Strategis & Co-Investment",
        intro:
          "Memasuki tahun 2027, PT Artha Adikara Group membuka pintu penjajakan selektif bagi mitra institusional, family office, maupun pemilik bisnis mapan melalui tiga skema utama:",
        bullets: [
          {
            label: "Strategic Co-Investment",
            text: "Penyertaan modal bersama pada proyek ekspansi armada maritim, infrastruktur energi, dan fasilitas hilirisasi.",
          },
          {
            label: "Majority Acquisition & Succession",
            text: "Solusi alih kelola jangka panjang bagi pendiri perusahaan mapan yang mengutamakan kesinambungan operasional dan warisan usaha.",
          },
          {
            label: "Joint Venture & Trade Alliance",
            text: "Kerja sama pengadaan komoditas ekspor dan distribusi regional yang terintegrasi langsung dengan jaringan logistik grup.",
          },
        ],
        closingNote:
          "(Seluruh pengajuan proposal kemitraan ditinjau secara rahasia melalui Komite Investasi di portal Partner With Us).",
        link: {
          label: "Kunjungi Portal Partner With Us",
          href: "/partner-with-us",
        },
      },
      {
        heading:
          "4. Filantropi & Tanggung Jawab Sosial (Stewardship Beyond Capital)",
        intro:
          "Sejalan dengan komitmen pertumbuhan jangka panjang, grup terus menyalurkan dukungan sosial dan lingkungan yang melibatkan partisipasi aktif relawan dari seluruh anak usaha:",
        bullets: [
          {
            label: "Kemitraan Utama — Yayasan Yatim Piatu kasihsetia.idn",
            text: "Dukungan berkelanjutan bagi pengasuhan anak yatim piatu, pemenuhan gizi dan kesehatan, serta beasiswa pendidikan formal dan pelatihan vokasi.",
          },
          {
            label: "Rehabilitasi Pesisir & Penghijauan",
            text: "Pelaksanaan gerakan penanaman mangrove untuk mitigasi abrasi pesisir bersama lini maritim grup, serta penanaman pohon produktif di lahan darat untuk menjaga daerah resapan air.",
          },
          {
            label: "Penyaluran Bantuan Pangan Masyarakat",
            text: "Distribusi rutin paket kebutuhan pokok (sembako) bagi keluarga prasejahtera dan lansia di wilayah operasional grup.",
          },
        ],
        link: {
          label: "Lihat Halaman Social & Events",
          href: "/social-impact",
        },
      },
    ],
    footerMotto:
      "PT ARTHA ADIKARA GROUP — Perpetual Capital • Operational Excellence • Enduring Stewardship",
    complianceNote:
      "Catatan Kepatuhan: Buletin ini diterbitkan untuk kepentingan informasi korporat bagi mitra bisnis, perbankan, dan pemangku kepentingan PT Artha Adikara Group, serta bukan merupakan penawaran umum efek.",
  },
  {
    slug: "artha-adikara-group-central-corporate-portal-launch",
    title: "Artha Adikara Group Introduces Centralized Corporate Holding Portal",
    category: "Group Announcements",
    publishedLabel: "[Corporate Release — Editable Date]",
    entity: "Artha Adikara Group",
    readTime: "3 min read",
    isEditableTemplate: true,
    summary:
      "The Group unveils a unified corporate holding platform connecting stakeholders to its six operating subsidiaries across agro-industry, trade, maritime shipping, supply chain warehousing, modern retail, and energy infrastructure.",
    content: [
      "Artha Adikara Group has established a centralized digital corporate portal designed to communicate the Group's long-term holding philosophy, governance framework, and portfolio architecture.",
      "Rather than replacing the dedicated platforms of its operating companies, the Group portal functions as an institutional gateway linking institutional partners, prospective clients, and stakeholders to Agrinusa Industries, Global Expor Indonesia, Hansai Shipping Line, Zhonglian Supply Indonesia, Freshway Supermarket, and Emerald Energies.",
      "This CMS-ready newsroom section can be updated directly from src/data/news.ts or connected to a headless CMS endpoint without structural code changes.",
    ],
  },
  {
    slug: "strengthening-industrial-warehousing-and-port-connectivity",
    title: "Advancing Warehousing & Port Logistics Readiness Across Key Trade Corridors",
    category: "Business Developments",
    publishedLabel: "[Business Update — Editable Date]",
    entity: "Zhonglian Supply Indonesia & Hansai Shipping Line",
    readTime: "4 min read",
    isEditableTemplate: true,
    summary:
      "An editorial overview of how structured warehousing capacity and reliable maritime logistics support resilient Indonesian B2B supply chains.",
    content: [
      "Growing cross-border trade volumes place increasing importance on reliable maritime schedules and well-managed inland storage infrastructure.",
      "Within the Artha Adikara Group portfolio, Hansai Shipping Line addresses ocean freight and intermodal port movement while Zhonglian Supply Indonesia focuses on dry and temperature-controlled industrial warehousing.",
      "[Editable CMS body paragraph: Insert verified operational announcements, facility updates, or capacity milestones when confirmed.]",
    ],
  },
  {
    slug: "strategic-partnership-framework-for-regional-expansion",
    title: "Partnership Framework for Long-Term Industrial & Trade Cooperation",
    category: "New Partnerships",
    publishedLabel: "[Partnership Notice — Editable Date]",
    entity: "Artha Adikara Group",
    readTime: "3 min read",
    isEditableTemplate: true,
    summary:
      "Artha Adikara Group outlines its structured approach to institutional co-investment, supplier alliances, and international trade partnerships.",
    content: [
      "Strategic partnerships remain a cornerstone of Artha Adikara Group's mission to build competitive businesses through integrity and responsible growth.",
      "The Group welcomes dialogue with domestic and international counterparties seeking long-term alignment in export sourcing, maritime logistics, industrial storage, and energy infrastructure.",
      "[Editable CMS body paragraph: Replace with confirmed joint venture announcements, MOU signings, or strategic supplier agreements as published.]",
    ],
  },
  {
    slug: "portfolio-governance-and-subsidiary-stewardship-milestone",
    title: "Formalizing Group Governance Standards Across Six Strategic Sectors",
    category: "Company Milestones",
    publishedLabel: "[Corporate Milestone — Editable Date]",
    entity: "Artha Adikara Group",
    readTime: "4 min read",
    isEditableTemplate: true,
    summary:
      "Reinforcing unified risk management, compliance accountability, and ethical business standards across all operating subsidiaries.",
    content: [
      "As a diversified Indonesian family-owned holding company, Artha Adikara Group balances entrepreneurial subsidiary agility with disciplined institutional governance.",
      "Our six-pillar governance framework—covering corporate governance principles, business ethics, risk management, compliance, transparency, and responsible business practices—provides a consistent foundation across all operating companies.",
      "[Editable CMS body paragraph: Add verified milestone dates, corporate restructuring updates, or annual review highlights here.]",
    ],
  },
  {
    slug: "indonesia-trade-maritime-and-energy-infrastructure-outlook",
    title: "Perspective: Connecting Export Trade, Maritime Logistics & Energy Infrastructure in Indonesia",
    category: "Industry Insights",
    publishedLabel: "[Industry Brief — Editable Date]",
    entity: "Group Strategy & Research",
    readTime: "5 min read",
    isEditableTemplate: true,
    summary:
      "Why Indonesia's industrial competitiveness increasingly depends on dependable export supply chains, maritime connectivity, modern warehousing, and resilient power systems.",
    content: [
      "Indonesia's position as an archipelagic economy and global commodity producer creates structural demand across six interconnected sectors: agro-industrial processing, export-grade sourcing, ocean shipping, industrial warehousing, modern fresh retail, and reliable electrical infrastructure.",
      "Agrinusa Industries, Global Expor Indonesia, Hansai Shipping Line, Zhonglian Supply Indonesia, Freshway Supermarket, and Emerald Energies each operate as independent specialists in their respective domains while collectively reflecting the core physical pillars of real-economy commerce.",
      "[Editable CMS body paragraph: Expand with market commentary, executive op-eds, or sector research notes.]",
    ],
  },
];
