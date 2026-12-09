export const SOCIAL_HERO = {
  eyebrow: "Charity, Social & Event Sponsorships",
  headlineEn: "Stewardship Beyond Capital.",
  subtitleEn:
    "Channeling perpetual enterprise growth into lasting social uplift, orphanage care, and ecological restoration across Indonesia.",
  headlineId: "Pengabdian Melampaui Modal.",
  subtitleId:
    "Menyalurkan pertumbuhan berkelanjutan grup untuk pemberdayaan sosial, pengasuhan anak yatim piatu, dan pemulihan lingkungan di Indonesia.",
} as const;

export const PHILANTHROPIC_PHILOSOPHY = {
  eyebrow: "Philanthropic Philosophy · Filosofi Sosial",
  title: "Keberhasilan Komersial dan Tanggung Jawab Sosial Sebagai Satu Kesatuan",
  narrative:
    "Sebagai perpetual private holding, PT Artha Adikara Group memandang keberhasilan komersial dan tanggung jawab sosial sebagai satu kesatuan. Sebagian arus dividen dari seluruh lini bisnis dialokasikan secara berkelanjutan untuk program kemanusiaan dan kelestarian alam tanpa bergantung pada siklus penggalangan dana musiman.",
  principleQuote:
    "Pertumbuhan usaha yang sejati tidak hanya diukur dari perluasan aset dan neraca, tetapi dari seberapa besar manfaat jangka panjang yang dirasakan oleh anak-anak yatim piatu, komunitas lokal, dan kelestarian alam Indonesia.",
  principleSource: "Prinsip Tata Kelola Sosial — PT Artha Adikara Group",
} as const;

export const FLAGSHIP_PARTNER = {
  eyebrow: "Flagship Foundation Partner",
  name: "Yayasan Yatim Piatu kasihsetia.idn",
  shortName: "KASIHSETIA.IDN",
  logoPath: "/images/social/kasihsetia-logo.jpg",
  description:
    "Mitra filantropi utama grup dalam pengasuhan anak yatim piatu, pemenuhan gizi dan kesehatan, beasiswa pendidikan berjenjang, serta pembinaan kemandirian anak asuh agar tumbuh tangguh dan berdaya saing.",
  focusPrograms: [
    "Pengasuhan & Kebutuhan Harian Panti Asuhan",
    "Pemenuhan Gizi Seimbang & Layanan Kesehatan",
    "Beasiswa Pendidikan Berjenjang & Pembinaan Kemandirian",
  ],
} as const;

export const SOCIAL_PILLARS = [
  {
    numeral: "I",
    title: "Child Welfare & Education (kasihsetia.idn)",
    description:
      "Dukungan operasional panti asuhan, pendidikan formal, dan pendampingan karakter anak yatim piatu.",
    images: [
      {
        src: "/images/social/kasihsetia-logo.jpg",
        alt: "Logo Yayasan Yatim Piatu kasihsetia.idn",
        caption: "Mitra Utama Pengasuhan & Pendidikan Anak Yatim Piatu",
        isLogo: true,
      },
    ],
  },
  {
    numeral: "II",
    title: "Coastal & Terrestrial Reforestation",
    description:
      "Rehabilitasi ekosistem pesisir melalui penanaman mangrove serta penghijauan lahan darat bersama relawan dan masyarakat lokal.",
    images: [
      {
        src: "/images/social/pillar-mangrove.jpg",
        alt: "Gerakan penanaman mangrove untuk rehabilitasi ekosistem pesisir",
        caption: "Penanaman Mangrove Pesisir",
        isLogo: false,
      },
      {
        src: "/images/social/pillar-reforestation.jpg",
        alt: "Gerakan penanaman pohon dan penghijauan lahan darat bersama relawan",
        caption: "Penghijauan Lahan Darat",
        isLogo: false,
      },
    ],
  },
  {
    numeral: "III",
    title: "Community Relief & Social Aid",
    description:
      "Penyaluran bantuan pangan pokok (sembako) dan dukungan kebutuhan dasar bagi keluarga prasejahtera dan lansia.",
    images: [
      {
        src: "/images/social/pillar-aid.jpg",
        alt: "Penyaluran bantuan pangan pokok sembako dan donasi masyarakat",
        caption: "Distribusi Sembako & Bantuan Sosial",
        isLogo: false,
      },
    ],
  },
] as const;

export const PHILANTHROPY_GOVERNANCE = [
  {
    code: "01",
    indicator: "Penyaluran Terverifikasi & Akuntabel",
    detail:
      "Dana program sosial disalurkan langsung ke penerima manfaat dan mitra lapangan terverifikasi.",
  },
  {
    code: "02",
    indicator: "Employee & Subsidiary Engagement",
    detail:
      "Keterlibatan langsung relawan dari seluruh anak usaha (Hansai Shipping Line, PT Global Expor Indonesia, Emerald Energies, Agrinusa Industries, Zhonglian Supply, FreshMarket).",
  },
  {
    code: "03",
    indicator: "Long-Term Continuity",
    detail:
      "Komitmen pendanaan tahunan berkelanjutan sejalan dengan horizon perpetual capital grup.",
  },
] as const;

export interface SponsoredEvent {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  imagePath: string;
  imageAlt: string;
}

export const SPONSORED_EVENTS: SponsoredEvent[] = [
  {
    id: "artha-music-festival-1",
    category: "Music & Cultural Festival",
    title: "Artha Music Festival — Sound of Indonesia",
    subtitle: "Presented by Artha Adikara International & Partners",
    description:
      "Dukungan sponsorship utama pada festival musik berskala nasional yang mempertemukan musisi, pelaku industri kreatif, dan komunitas penonton lintas generasi.",
    imagePath: "/images/social/sponsor-concert-1.jpg",
    imageAlt:
      "Panggung utama Artha Music Festival dengan jajaran sponsor mitra korporasi",
  },
  {
    id: "artha-music-festival-2",
    category: "Live Concert Showcase",
    title: "Artha Music Festival — Night Main Stage",
    subtitle: "Creative & Cultural Community Engagement",
    description:
      "Kolaborasi panggung pertunjukan malam hari untuk mendorong ekosistem seni pertunjukan, produksi acara, dan pengalaman budaya yang inklusif.",
    imagePath: "/images/social/sponsor-concert-2.jpg",
    imageAlt:
      "Suasana malam penampilan panggung utama Artha Music Festival bersama penonton",
  },
  {
    id: "artha-business-summit",
    category: "Executive Forum & Summit",
    title: "Artha Business Summit & Global Forum",
    subtitle: "Driving Sustainable Enterprise & Regional Growth",
    description:
      "Forum bisnis dan panel diskusi strategis bersama pemimpin industri, mitra korporasi, serta mitra filantropi kasihsetia.idn dalam mendorong pertumbuhan berkelanjutan.",
    imagePath: "/images/social/sponsor-forum.jpg",
    imageAlt:
      "Diskusi panel eksekutif Artha Business Summit & Global Forum bersama sponsor dan kasihsetia.idn",
  },
  {
    id: "artha-charity-cup",
    category: "Sports & Charity Tournament",
    title: "Artha Adikara Charity Cup 2026",
    subtitle: "Turnamen Sepak Bola & Amal Peduli Komunitas",
    description:
      "Inisiatif olahraga dan penggalangan kepedulian komunitas yang menghubungkan sportivitas sepak bola dengan dukungan langsung bagi program sosial bersama kasihsetia.idn.",
    imagePath: "/images/social/sponsor-charity-cup.jpg",
    imageAlt:
      "Seremoni pembukaan Artha Adikara Charity Cup 2026 bersama pemain dan co-sponsor",
  },
];
