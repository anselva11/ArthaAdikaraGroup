export const PARTNER_HERO = {
  eyebrow: "Strategic Partnerships · Perpetual Capital",
  title: "Building Enduring Partnerships Through Perpetual Capital",
  subtitle:
    "Bermitra dengan PT Artha Adikara Group untuk membangun entitas bisnis tangguh lintas generasi melalui sinergi ekosistem, keunggulan operasional, dan kepemilikan jangka panjang.",
} as const;

export const ADIKARA_ADVANTAGES = [
  {
    numeral: "I",
    title: "Patient Capital",
    description:
      "Modal permanen tanpa target exit jangka pendek, memungkinkan pembangunan fondasi bisnis dan aset industri secara berkelanjutan.",
  },
  {
    numeral: "II",
    title: "Integrated Ecosystem",
    description:
      "Akses langsung ke rantai pasok perdagangan (PT Global Expor Indonesia, Zhonglian Supply), maritim (Hansai Shipping Line), energi (Emerald Energies), dan agribisnis-pangan (Agrinusa Industries, FreshMarket).",
  },
  {
    numeral: "III",
    title: "Skin in the Game",
    description:
      "Kepemilikan mayoritas (65%–90%) di seluruh entitas inti sebagai bukti keselarasan komitmen, tata kelola, dan tanggung jawab jangka panjang.",
  },
] as const;

export const PARTNERSHIP_PATHWAYS = [
  {
    number: "01",
    title: "Strategic Co-Investment",
    profile: "Mitra Proyek & Investor Strategis",
    description:
      "Penyertaan modal bersama pada proyek ekspansi armada, fasilitas hilirisasi, atau infrastruktur energi.",
  },
  {
    number: "02",
    title: "Majority Acquisition & Succession",
    profile: "Pendiri & Pemilik Bisnis Mapan",
    description:
      "Solusi alih kelola bagi pemilik bisnis mapan yang mencari induk usaha jangka panjang untuk menjaga kesinambungan usaha dan tim.",
  },
  {
    number: "03",
    title: "Joint Venture & Trade Alliance",
    profile: "Mitra Operasional & Komersial Regional",
    description:
      "Kerja sama operasional untuk pengadaan komoditas ekspor dan distribusi regional lintas koridor perdagangan.",
  },
] as const;

export const PARTNERSHIP_CRITERIA = [
  {
    code: "01",
    title: "Arus Kas Sehat & Fundamental Teruji",
    description:
      "Model bisnis dengan arus kas operasional yang sehat, struktur unit ekonomi yang jelas, dan permintaan industri riil yang berkelanjutan.",
  },
  {
    code: "02",
    title: "Keunggulan Operasional",
    description:
      "Kapabilitas eksekusi, standar kualitas produksi atau layanan, serta rekam jejak operasional yang disiplin di sektornya.",
  },
  {
    code: "03",
    title: "Integritas Tata Kelola & Kepatuhan",
    description:
      "Komitmen penuh terhadap etika bisnis, kepatuhan hukum, manajemen risiko, dan transparansi pelaporan keuangan.",
  },
  {
    code: "04",
    title: "Potensi Sinergi Ekosistem Grup",
    description:
      "Keterkaitan strategis dengan sektor inti grup—perdagangan internasional, maritim, pergudangan, agribisnis-ritel, atau infrastruktur energi.",
  },
] as const;

export const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Initial Submission",
    description:
      "Penyampaian profil ringkas entitas, struktur kepemilikan, serta tujuan kemitraan atau proyek.",
  },
  {
    step: "02",
    title: "Strategic Alignment Review",
    description:
      "Evaluasi kesesuaian visi jangka panjang, kriteria fundamental, dan potensi sinergi ekosistem grup.",
  },
  {
    step: "03",
    title: "Comprehensive Due Diligence",
    description:
      "Uji tuntas menyeluruh pada aspek komersial, operasional, keuangan, hukum, dan tata kelola.",
  },
  {
    step: "04",
    title: "Structuring & Integration",
    description:
      "Finalisasi struktur transaksi, penyelarasan tata kelola induk, dan integrasi dukungan ekosistem.",
  },
] as const;

export interface CompoundingPoint {
  year: number;
  yearIndex: number;
  compoundedValue: number;
  linearBaseline: number;
  multiple: string;
}

// 10-year illustrative 15% CAGR benchmark (Indexed 2026 = 100)
export const COMPOUNDING_DATA: CompoundingPoint[] = Array.from(
  { length: 11 },
  (_, idx) => {
    const compounded = 100 * Math.pow(1.15, idx);
    const linear = 100 + idx * 15;
    return {
      year: 2026 + idx,
      yearIndex: idx,
      compoundedValue: Number(compounded.toFixed(1)),
      linearBaseline: Number(linear.toFixed(1)),
      multiple: `${(compounded / 100).toFixed(2)}x`,
    };
  }
);
