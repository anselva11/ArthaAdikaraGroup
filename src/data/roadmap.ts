export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  period: string;
  shortPeriod: string;
  strategicPhase: string;
  shortTitle: string;
  keyFocus: string[];
  ecosystemSynergy: string;
  // Qualitative strategic trajectory scores (0-100 milestone index, non-financial)
  governanceIndex: number;
  integrationIndex: number;
  regionalExpansionIndex: number;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: "phase-1",
    phaseNumber: 1,
    period: "2026–2027 (Tahun 1–2)",
    shortPeriod: "2026–2027",
    strategicPhase: "Fase 1: Konsolidasi Holding & Tata Kelola",
    shortTitle: "Konsolidasi Holding",
    keyFocus: [
      "Pembentukan struktur induk (holding) dan sentralisasi manajemen keuangan, hukum, serta pelaporan.",
      "Standardisasi SOP, kepatuhan ekspor-impor, dan sistem ERP terintegrasi antar-anak usaha.",
      "Penataan alokasi portofolio saham publik sebagai cadangan likuiditas dan imbal hasil dividen.",
    ],
    ecosystemSynergy:
      "Integrasi operasional antara PT Global Expor Indonesia (80%), Zhonglian Supply (75%), dan Hansai Shipping Line (90%) untuk rantai pasok ekspor end-to-end.",
    governanceIndex: 35,
    integrationIndex: 28,
    regionalExpansionIndex: 18,
  },
  {
    id: "phase-2",
    phaseNumber: 2,
    period: "2028–2029 (Tahun 3–4)",
    shortPeriod: "2028–2029",
    strategicPhase: "Fase 2: Integrasi Rantai Pasok & Ekspansi Kapasitas",
    shortTitle: "Integrasi Rantai Pasok",
    keyFocus: [
      "Peningkatan kapasitas produksi dan pengadaan komoditas hulu ke hilir.",
      "Perluasan jaringan distribusi ritel modern dan cold-chain domestik.",
      "Penguatan kontrak jangka panjang dengan buyer internasional di Asia, Timur Tengah, dan Eropa.",
    ],
    ecosystemSynergy:
      "Agrinusa Industries (80%) memasok bahan baku ke FreshMarket (65%) untuk pasar domestik dan ke PT Global Expor Indonesia untuk ekspor; ekspansi armada Hansai Shipping Line.",
    governanceIndex: 52,
    integrationIndex: 54,
    regionalExpansionIndex: 38,
  },
  {
    id: "phase-3",
    phaseNumber: 3,
    period: "2030–2031 (Tahun 5–6)",
    shortPeriod: "2030–2031",
    strategicPhase: "Fase 3: Diversifikasi Energi & Hilirisasi Industri",
    shortTitle: "Energi & Hilirisasi",
    keyFocus: [
      "Pengembangan proyek energi baru terbarukan dan efisiensi sumber daya industri.",
      "Hilirisasi produk agribisnis dan komoditas bernilai tambah tinggi.",
      "Peningkatan porsi kepemilikan atau kemitraan strategis pada sektor infrastruktur dan energi.",
    ],
    ecosystemSynergy:
      "Emerald Energies (80%) memimpin transisi energi dan pasokan sumber daya bagi seluruh fasilitas grup, selaras dengan eksposur portofolio pada BREN, BUMI, dan DEWA.",
    governanceIndex: 68,
    integrationIndex: 74,
    regionalExpansionIndex: 56,
  },
  {
    id: "phase-4",
    phaseNumber: 4,
    period: "2032–2033 (Tahun 7–8)",
    shortPeriod: "2032–2033",
    strategicPhase: "Fase 4: Ekspansi Regional & Kesiapan Pasar Modal",
    shortTitle: "Ekspansi Regional & IPO Prep",
    keyFocus: [
      "Pembukaan kantor perwakilan dagang dan pusat logistik di hub regional (Singapura, Tiongkok, UEA).",
      "Audit keuangan standar internasional dan restrukturisasi korporasi menuju penawaran umum perdana (IPO) anak usaha unggulan maupun induk.",
      "Penerapan standar ESG (Environmental, Social, and Governance) di seluruh lini bisnis.",
    ],
    ecosystemSynergy:
      "Persiapan spin-off atau IPO untuk entitas dengan arus kas paling matang (seperti PT Global Expor Indonesia atau Hansai Shipping Line).",
    governanceIndex: 86,
    integrationIndex: 88,
    regionalExpansionIndex: 80,
  },
  {
    id: "phase-5",
    phaseNumber: 5,
    period: "2034–2036 (Tahun 9–10)",
    shortPeriod: "2034–2036",
    strategicPhase: "Fase 5: Konglomerasi Global & Investasi Berkelanjutan",
    shortTitle: "Konglomerasi Global",
    keyFocus: [
      "Pencatatan saham (IPO) PT Artha Adikara Group atau entitas sub-holding utama di Bursa Efek Indonesia (BEI).",
      "Pembentukan unit corporate venture capital (CVC) untuk akuisisi perusahaan teknologi rantai pasok, maritim, dan energi bersih.",
      "Mempertahankan posisi sebagai grup investasi dan perdagangan terintegrasi di kawasan Asia-Pasifik.",
    ],
    ecosystemSynergy:
      "Seluruh 6 entitas utama beroperasi sebagai pilar pendapatan berkelanjutan yang didukung portofolio pasar modal likuid (ADHI, DEWA, BREN, BUMI).",
    governanceIndex: 100,
    integrationIndex: 100,
    regionalExpansionIndex: 98,
  },
];
