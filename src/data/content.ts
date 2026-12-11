export const site = {
  name: "Miray Eslek",
  role: "Müzisyen & Sosyolog",
  tagline: "Müzisyen · Performans Sanatçısı · Araştırmacı",
  intro:
    "Klarinet, ses ve doğaçlama üzerinden müziği; sosyoloji ve yazı üzerinden şehri araştırır.",
  email: "mirayeslek@gmail.com",
  social: {
    instagram: "https://instagram.com/mirayeslek",
    facebook: "https://facebook.com/mirayeslek",
    linkedin: "https://linkedin.com/in/miray-eslek-198642201",
    ispo: "https://instagram.com/istanbulsoundpaintingorkestra",
    youtube: "https://www.youtube.com/watch?v=5pxOEkebV0w",
    dergipark: "https://dergipark.org.tr/tr/pub/@miray-eslek",
  },
  images: {
    poster: "/images/poster-cerkes-ridvan.jpg",
    hero: "/images/hero-sahne.jpg",
    bioImage: "/images/sokak-performans.jpg",
    afife: "/images/afife-odul.jpg",
    afifeTeam: "/images/afife-ekip.jpg",
    soundpainting: "/images/soundpainting-atolyetez.jpg",
  },
};

export const highlight = {
  year: "2025",
  award: "Yılın En Başarılı Sahne Müziği",
  ceremony: "28. Yapı Kredi Afife Tiyatro Ödülleri",
  work: "Aşk Yolunda İstanbul'da Neler Olmuş? Çerkes Rıdvan'ın Dolabı",
  workShort: "Çerkes Rıdvan'ın Dolabı",
  festival: "İstanbul Tiyatro Festivali",
  description:
    "Müzik ekibiyle Türkiye'nin en prestijli tiyatro ödüllerinden birinde sahne müziği dalında ödüle layık görüldü.",
};

export const artistStatement = {
  summary:
    "Klarnet, vokal, doğaçlama ve araştırma pratikleri üzerinden sesin, müziğin ve toplumsal deneyimin kesişiminde çalışan multidisipliner sanatçı.",
  homeThoughts: [
    "Ses, yaşadığımız dünyayı anlamanın yollarından biridir.",
    "Doğaçlama bir karşılaşma, iletişim ve birlikte düşünme biçimidir.",
  ],
  homeIntro: [
    "Klarnet, vokal ve doğaçlama pratiklerini araştırır; ses, gürültü ve dinleme üzerine çalışır.",
    "Sahne müziği, kolektif doğaçlama ve soundpainting atölyeleri aracılığıyla müziğin toplumsal boyutunu araştırır.",
  ],
};

export const featuredWorks = [
  {
    title: "Tiyatro & Sahne",
    description: "Sahne müziği ve tiyatro projeleri.",
    image: "/images/poster-cerkes-ridvan.jpg",
    href: "/isler/tiyatro",
  },
  {
    title: "Soundpainting",
    description: "Kolektif doğaçlama ve canlı kompozisyon.",
    image: "/images/sp-ihtimaller-afis.jpg",
    href: "/isler/soundpainting-ve-ihtimaller",
  },
  {
    title: "Performanslar",
    description: "Konser, duo ve sahne performansları.",
    image: "/images/hero-sahne.jpg",
    href: "/isler#performans",
  },
];

export type GundemItem = {
  label: string;
  title: string;
  detail: string;
  href?: string;
};

export type GundemCredit = {
  label?: string;
  value: string;
  href?: string;
};

export const gundemFeature = {
  label: "Yeni albüm",
  title: "Noctanima Duo Clarinet Projesi",
  cover: "/images/noctanima-kapak.jpg",
  coverAlt: "Noctanima albüm kapağı",
  portrait: "/images/noctanima-duo.jpg",
  portraitAlt: "Miray Eslek ve İrem Ece Gülensoy",
  paragraphs: [
    "Miray Eslek ve İrem Ece Gülensoy'un ilk albümü Noctanima, 20 Kasım'da Pb Müzik etiketiyle yayınlandı. Albüm kaydı ve prodüktörlük sürecini Hakan Kurşun üstlendi.",
  ],
  links: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/playlist?list=OLAK5uy_mBdl1NC_j4lQSHRppupRiJVBWEsAUYLQk",
    },
    {
      label: "Spotify",
      href: "https://open.spotify.com/intl-tr/album/2kj3Use5dLOUDHADK4Syce?si=NXTsWw7CS2y0opuqMmgFFg",
    },
    {
      label: "Apple Music",
      href: "https://music.apple.com/tr/album/noctanima/6825825296?l=tr",
    },
    {
      label: "Deezer",
      href: "https://www.deezer.com/album/1128058891",
    },
  ],
  credits: [
    { label: "Sanatçılar", value: "Miray Eslek & İrem Ece Gülensoy" },
    { label: "Prodüktör", value: "Hakan Kurşun" },
    { label: "Etiket", value: "Pb Müzik" },
    {
      value: "@noctanimaofficial",
      href: "https://www.instagram.com/noctanimaofficial/",
    },
  ] satisfies GundemCredit[],
};

export const noctanimaListen = {
  title: "Noctanima",
  artists: "Miray Eslek ve İrem Ece Gülensoy",
  cover: "/images/noctanima-kapak.jpg",
  coverAlt: "Noctanima albüm kapağı",
  links: [
    {
      label: "Spotify",
      href: "https://open.spotify.com/album/2kj3Use5dLOUDHADK4Syce",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/playlist?list=OLAK5uy_mBdl1NC_j4lQSHRppupRiJVBWEsAUYLQk",
    },
    {
      label: "Apple Music",
      href: "https://music.apple.com/tr/album/noctanima/6825825296",
    },
    {
      label: "Deezer",
      href: "https://www.deezer.com/album/1128058891",
    },
  ],
};

export const noctanimaChartNews = {
  label: "Haber",
  title: "Noctanima, Uzamsal Ses listesinde birinci sırada",
  date: "20 Kasım 2026",
  place: "Apple Music",
  paragraphs: [
    "Noctanima albümünün çıkış parçası Like A Dream, Apple Müzik Uzamsal Ses listesinde 1. sırada yer alıyor.",
    "İki klarnetin akustik olarak çalındığı bu eser, Miray Eslek ve İrem Ece Gülensoy'a ait olup uzamsal ses alanında Dolby Atmos ile dinleyeceğiniz albümün prodüktörlük sürecinde ise Hakan Kurşun yer alıyor.",
  ],
  link: {
    label: "Uzamsal Ses listesi",
    href: "https://music.apple.com/tr/playlist/uzamsal-ses-i-%C3%A7in-olu%C5%9Fturuldu/pl.154af9931b214278a64274c410046e69?l=tr",
  },
  image: {
    src: "/images/noctanima-kapak.jpg",
    alt: "Noctanima albüm kapağı",
  },
};

export const noctanimaPosterNews = {
  label: "Haber",
  title: "Noctanima'yı her yerden dinleyin",
  date: "27 Kasım 2026",
  place: "Afiş",
  paragraphs: [
    "Noctanima'yı her yerden dinleyebilir, sanatçıları takip edebilirsiniz.",
    "İrem Ece Gülensoy ve Miray Eslek'in ilk albümü Noctanima, 20 Kasım'da Pb Müzik etiketiyle yayınlandı. Albüm kaydı ve prodüktörlük sürecini Hakan Kurşun üstlendi.",
    "Albüm, Anadolu ezgilerinden valse uzanan 11 özgün besteden oluşuyor.",
    "Albümdeki \"Düğüm\", \"Aykırı\", \"Valse 1\" ve \"Valse 2\" İrem Ece Gülensoy'un besteleri; \"Lapis\", \"Şehir\", \"Las Noches\", \"Nostalji\" ve \"Blue Shadows\" ise Miray Eslek'in besteleridir ve \"Like A Dream\" ikilinin ortak eserleridir. \"İki Kuş\", Gülensoy ve Eslek'le birlikte Hakan Kurşun'un imzasını taşıyor.",
  ],
  links: [
    ...gundemFeature.links,
    {
      label: "@noctanimaofficial",
      href: "https://www.instagram.com/noctanimaofficial/",
    },
    {
      label: "mirayeslek.com",
      href: "https://www.mirayeslek.com",
    },
    {
      label: "ecegulensoy.com",
      href: "https://ecegulensoy.com",
    },
  ],
  image: {
    src: "/images/noctanima-afis.jpg",
    alt: "Noctanima albüm afişi: Miray Eslek ve İrem Ece Gülensoy",
    width: 1400,
    height: 2001,
  },
};

export const gundemItems: GundemItem[] = [
  {
    label: "Yaklaşan performans",
    title: "ÇAMUR",
    detail: "5 Aralık 2026 · 11:00 · Büyükyalı · Raife Cebeci Anaokulu",
    href: "https://tiyatrolar.com.tr/tiyatro/camur",
  },
  {
    label: "Yaklaşan performans",
    title: "Silahşör Kızı Rabia Hanım",
    detail: "19–20 Aralık 2026 · 16–17 Ocak 2027 · 19:00 · Phebus Müzayede Evi",
    href: "https://biletinial.com/tr-tr/tiyatro/kafes-arkasi-gunahkarlari-silahsor-kizi-rabia-hanim",
  },
  {
    label: "Haber",
    title: "Noctanima",
    detail: "Her yerden dinleyin · sanatçıları takip edin",
    href: "/#noctanima-afis",
  },
  {
    label: "Haber",
    title: "Noctanima, Uzamsal Ses listesinde",
    detail: "Birinci sırada · Apple Music",
    href: noctanimaChartNews.link.href,
  },
  {
    label: "Son yayın",
    title: "Sephardic Songs",
    detail: "Dönem projesi · İTÜ MİAM · 2026",
    href: "/arastirma",
  },
];

export type MediaLink = {
  label: string;
  href: string;
};

export type MediaItem = {
  title: string;
  category: string;
  year: string;
  description?: string;
  href?: string;
  external?: string;
  links?: MediaLink[];
  image?: string;
  imagePosition?: string;
  wide?: boolean;
};

export const mediaSections = {
  video: [
    {
      title: "Miray Eslek: Klarinet",
      category: "Playlist",
      year: "—",
      description: "Klarinet çalışmaları arşivi.",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/playlist?list=PLW8CTujLc0vY",
        },
      ],
    },
    {
      title: "İstanbul Soundpainting Orkestra (İSPO)",
      category: "Playlist · Soundpainting",
      year: "—",
      description: "İSPO performans kayıtları.",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/playlist?list=PLgA3752jY2GHiXoFxVWcXPvEBlx34JmVI",
        },
      ],
    },
    {
      title: "Soundpainting Lab Ensemble",
      category: "Playlist · Soundpainting",
      year: "—",
      description: "Soundpainting Lab Ensemble kayıtları.",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/playlist?list=PLenY_3IQCJA4",
        },
      ],
    },
    {
      title: "Soundpainting Think Tank 2022",
      category: "Playlist · Soundpainting",
      year: "2022",
      description: "Soundpainting Think Tank 2022 kayıtları.",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/playlist?list=PLRaQkKT4gZ-0",
        },
      ],
    },
    {
      title: "İstanbul Soundpainting Orchestra — Ç.A.K. Full Concert",
      category: "Soundpainting",
      year: "2016",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=Ysckk5LTztE",
        },
      ],
    },
    {
      title: "İstanbul Soundpainting Orchestra — GitarLive",
      category: "Soundpainting · Kolaj",
      year: "2019",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=5pxOEkebV0w",
        },
      ],
    },
    {
      title: "See Waves In Series",
      category: "MIAM Improvisation Ensemble",
      year: "2020",
      description: "Miray Eslek with MIAM Improvisation Ensemble",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=IRWQ82KKfr0",
        },
      ],
    },
    {
      title: "Unexpected Duet",
      category: "MIAM Improvisation Ensemble",
      year: "2020",
      description: "Ceyda Atay & Miray Eslek",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=6dWXdJ4aC30",
        },
      ],
    },
    {
      title: "Vida",
      category: "MIAM Improvisation Ensemble",
      year: "2021",
      description: "Miray Eslek with MIAM Improvisation Ensemble",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=WBepx1vaqkU",
        },
      ],
    },
    {
      title: "Soundmap",
      category: "Soundpainting Lab Ensemble",
      year: "2021",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=jMxi6p4ySFo",
        },
      ],
    },
    {
      title: "Soundsurfing — Premier Version",
      category: "Soundpainting Lab Ensemble",
      year: "2021",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=Iv7604okdUg",
        },
      ],
    },
    {
      title: "The Colors Behind The Mask (A Party of Life's Passing)",
      category: "Soundpainting Lab Ensemble",
      year: "2021",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=hGHRkygdM2Y",
        },
      ],
    },
    {
      title: "Soundpainting Think Tank",
      category: "Soundpainting",
      year: "2022",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=sdU8KqEAZuE",
        },
      ],
    },
    {
      title: "Waves",
      category: "MIAM Improvisation Ensemble",
      year: "2024",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=zTNWzmSFYzk",
        },
      ],
    },
    {
      title: "Histanbul_Deng-i",
      category: "Duo",
      year: "2025",
      description: "Jehat Hekimoğlu & Miray Eslek",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=su0z223SE38",
        },
      ],
    },
    {
      title: "Efe Rezenesi V2",
      category: "Ses tasarımı",
      year: "2026",
      description: "Çiçek Anıtları Arşivi · Ayşegül Altunok Zilkovski",
      links: [
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=84O5JhWf1rY",
        },
      ],
    },
  ] as MediaItem[],
  photo: [
    {
      title: "Portre — Klarinet",
      category: "Sanatçı fotoğrafı",
      year: "—",
      image: "/images/portre-klarnet-1.jpg",
      wide: true,
    },
    {
      title: "Portre — Oturarak",
      category: "Sanatçı fotoğrafı",
      year: "—",
      image: "/images/portre-klarnet-2.jpg",
    },
    {
      title: "Portre — Ayakta",
      category: "Sanatçı fotoğrafı",
      year: "—",
      image: "/images/portre-klarnet-3b.jpg",
    },
    {
      title: "Portre — Çömelerek",
      category: "Sanatçı fotoğrafı",
      year: "—",
      image: "/images/portre-klarnet-4.jpg",
    },
  ] as MediaItem[],
  audio: [
    {
      title: "Noctanima",
      category: "Albüm · Duo",
      year: "2026",
      description:
        "Miray Eslek ve İrem Ece Gülensoy'un ilk albümü. Pb Müzik etiketiyle 20 Kasım'da yayınlandı.",
      image: "/images/noctanima-kapak.jpg",
      links: gundemFeature.links,
    },
    {
      title: "Miray Eslek: Klarinet",
      category: "Playlist",
      year: "—",
      description: "Klarinet çalışmaları Spotify arşivi.",
      links: [
        {
          label: "Dinle",
          href: "https://open.spotify.com/playlist/1eyxcwGoDKET3SovyywJxv",
        },
      ],
    },
    {
      title: "Miray Eslek ile Gürültü ve Müzik",
      category: "Podcast · Psikoloji Sohbetleri",
      year: "2020",
      links: [
        {
          label: "Dinle",
          href: "https://open.spotify.com/episode/3nEtrUU007Dn5btx3qmhjD",
        },
      ],
    },
    {
      title: "This Fire (Live)",
      category: "Duo",
      year: "2023",
      description: "Nihâl & Miray Eslek (klarinet)",
      links: [
        {
          label: "Dinle",
          href: "https://open.spotify.com/intl-tr/track/3ZRXIzVq4he5zGvw00ep3m",
        },
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=7iDvZIMfzK0",
        },
      ],
    },
    {
      title: "Şenkop ft. Miray Eslek — Mayıs Ayı Gelende",
      category: "İşbirliği",
      year: "2025",
      links: [
        {
          label: "Dinle",
          href: "https://open.spotify.com/intl-tr/track/45UsM8eGtPBRQM9kjlLyvu",
        },
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=K4hXJEjards",
        },
      ],
    },
    {
      title: "Çamur",
      category: "Klarinet & performans",
      year: "2026",
      description: "Cemâl Acet",
      links: [
        {
          label: "Dinle",
          href: "https://open.spotify.com/intl-tr/track/4kffQK25pwmWl1d24eftZy",
        },
        {
          label: "İzle",
          href: "https://www.youtube.com/watch?v=Lxw5YjDnIcI",
        },
      ],
    },
  ] as MediaItem[],
  press: [
    {
      title: "Hakan Kurşun — Auf Wiedersehen & Willkommen",
      category: "Rotka",
      year: "2026",
      description:
        "19 Haziran 2026 tarihinde dijital platformlarda da yayımlanan \"Auf Wiedersehen & Willkommen\", Hanau tren istasyonlarında sürekli olarak sergilenen uluslararası sanat projesinin bir parçası olarak dinleyicilerle buluştu. Hanau'nun kültürel kimliğine gönderme yapan eserler, Grimm Kardeşler'in doğduğu şehirden ilham alarak karşılaşma, yolculuk ve vedalaşma temalarını müzikal bir anlatımla yorumluyor. Eserin yaylı düzenlemelerinde kemanda Seçil Işıksoy ve Mert Kemancı, viyolada Aslı Gazioğlu, çelloda Gül Sıvacı ve kontrbasta Barış Çelik yer alırken, Willkommen'de ayrıca klarnet performansları Miray Eslek ve Ece Gülensoy tarafından seslendirildi. Eserlerin beste ve düzenlemesi ile gitar kayıtları, prodüksiyonu ve müzik yönetmenliği Hakan Kurşun imzası taşırken, yapımcılığını Pb Müzik Yapım Ltd. üstleniyor.",
      links: [
        {
          label: "Haber",
          href: "https://rotka.org/hakan-kursunun-willkommen-eseri-almanya-hanau-tren-istasyonundaki-kamusal-sanat-projesinde-yer-aliyor/",
        },
        {
          label: "Dinle",
          href: "https://open.spotify.com/intl-tr/album/0r5l4EG8JjHcKiWLIdP1CV",
        },
      ],
    },
  ] as MediaItem[],
};

export const worksSections = [
  {
    id: "tiyatro",
    title: "Tiyatro & Sahne",
    description:
      "Tiyatro ve sahne projelerinde müzik tasarımı ve performans.",
    image: "/images/poster-cerkes-ridvan.jpg",
    href: "/isler/tiyatro",
  },
  {
    id: "performans",
    title: "Performanslar",
    description: "Konser, duo ve sahne performansları.",
    image: "/images/hero-sahne.jpg",
  },
  {
    id: "soundpainting",
    title: "Soundpainting ve İhtimaller",
    description:
      "Canlı kompozisyon, atölye ve performans sanatları buluşması.",
    image: "/images/sp-ihtimaller-afis.jpg",
    href: "/isler/soundpainting-ve-ihtimaller",
  },
  {
    id: "sen-hangi-istanbulsun",
    title: "Sen Hangi İstanbul'sun?",
    description:
      "İstanbul'un gündelik anlarından doğan fotoğraf serisi.",
    image: "/images/istanbul-agac.jpg",
    href: "/isler/sen-hangi-istanbulsun",
  },
];

export const istanbulProject = {
  title: "Sen Hangi İstanbul'sun?",
  instagram: "https://instagram.com/sen_hangi_istanbulsun_",
  instagramHandle: "@sen_hangi_istanbulsun_",
  credit:
    "Bu metin, 2025–2026 eğitim ve öğretim yılı içerisinde, Kadir Has Üniversitesi Görsel İletişim Tasarımı Bölümü mezuniyet projesi kapsamında Kadınlar Dünyası dergisinde yayımlanmıştır.",
  intro: [
    "Bu proje, İstanbul'un farklı yerlerinde çekilmiş fotoğraflardan oluşuyor: denizin dalgası, uçan bir martı, güneşe yüzü dönen bir kedi, yapraklar, ağaçlar, boğazın suları, havadaki bulutlar, gökkuşağı, yağmur, dolunay gibi gündelik hayatımızda karşılaştığımız her bir an gibi.",
    "Şehrin içinde küçük karşılaşmalardan doğan bu fikir, yaklaşık 3 yıl önce Beşiktaş–Kadıköy vapuruna binerken aklıma geldi. O gün, kişisel Instagram hesabımda ilk kez şu soruyu sordum: \"Sen hangi İstanbul'sun?\". O günden bugüne İstanbul'la kurduğum bağ; bazen mutluluk, bazen durağanlık, bazen de tarif edemediğim bir his oldu. Ama ne olursa olsun, bu şehirden kopamadığımı fark ettim.",
    "Geçtiğimiz günlerde, Kadir Has Üniversitesi Görsel İletişim Tasarımı Bölümü mezuniyet projesi kapsamında Kadınlar Dünyası dergisi üzerine çalışan Esin ile konuşurken, bu projeyi de paylaşmak istedim.",
    "Şimdilik kendi içimden geçen bir İstanbul hâlini paylaşıyorum. Dilerim zamanla, \"Sen hangi İstanbul'sun?\" daha kolektif bir üretim alanına dönüşür. Şehri; kendimize bir ev ve bir arkadaş kılabileceğimiz günlere…",
  ],
  photos: [
    {
      src: "/images/istanbul-agac.jpg",
      title: "Acıbadem'de, gölgesinde bir ağaç",
      location: "Acıbadem",
    },
    {
      src: "/images/istanbul-patika.jpg",
      title: "Güneşle parıldayanlar ve patika bir yol",
      location: "Hacıosman Korusu",
    },
    {
      src: "/images/istanbul-bulut.jpg",
      title: "Yüzü güneşte ve aklı bulutlarda olan bir gün",
      location: "İstanbul",
    },
  ],
};

export const soundpaintingProject = {
  title: "Soundpainting ve İhtimaller",
  subtitle: "Performans Sanatları Buluşması",
  instagram: "https://instagram.com/soundpainting_ve_ihtimaller",
  instagramHandle: "@soundpainting_ve_ihtimaller",
  email: "mirayeslek@gmail.com",
  news: [
    {
      label: "Haber",
      title: "Miray Eslek ile Soundpainting Atölyesi",
      date: "12 Kasım 2026",
      place: "MSGSÜ Müzik Kulübü",
      paragraphs: [
        "MSGSÜ Müzik Kulübü iş birliğiyle Miray Eslek ile Soundpainting Atölyesi gerçekleşti. Müzik, önceden yazılmış bir partisyonun ötesinde, o anda ve birlikte şekillendi.",
        "İşaretler aracılığıyla anlık müzikal üretim ve kolektif doğaçlama üzerine çalışıldı. 20 katılımcıyla Soundpainting ve İhtimaller serisinde müzik, dans, tiyatro ve görsel sanat gibi performans alanları birçok biçimde birlikte üretildi.",
      ],
      link: {
        label: "MSGSÜ Müzik Kulübü",
        href: "https://www.instagram.com/muzikulubumsgsu/",
      },
      homeImage: {
        src: "/images/msgsu-soundpainting-1.jpg",
        alt: "Soundpainting Atölyesi'nde plaketle",
        width: 663,
        height: 1024,
      },
      images: [
        {
          src: "/images/msgsu-soundpainting-2.jpg",
          alt: "MSGSÜ Soundpainting Atölyesi grup fotoğrafı",
          width: 1600,
          height: 1200,
        },
      ],
    },
    {
      label: "Haber",
      title: "Sesin Çok Boyutlu Dünyasında Keşif Yolculuğu",
      date: "9 Eylül 2026",
      place: "Kocaeli, Ormanya",
      paragraphs: [
        "TÜBİTAK 4004 Doğa Eğitimi ve Bilim Okulları Destekleme Programı kapsamında 325B209 numaralı \"Sesin Çok Boyutlu Dünyasında Keşif Yolculuğu\" projesinde Soundpainting ve Sesin Dili kapsamında bir araya geldik. Çocuklar, Soundpainting dili ile seslere yolculuğa çıktı.",
      ],
      images: [
        {
          src: "/images/ormanya-soundpainting-1.jpg",
          alt: "Ormanya'da çocuklarla Soundpainting çalışması",
        },
        {
          src: "/images/ormanya-soundpainting-2.jpg",
          alt: "Ormanya'da Soundpainting işaretleriyle çalışma",
        },
        {
          src: "/images/ormanya-soundpainting-3.jpg",
          alt: "Ormanya'da çember halinde Soundpainting",
        },
      ],
    },
  ],
  intro: [
    "Soundpainting ve İhtimaller Atölyesi, performans sanatlarıyla ilgilenen katılımcılar için Soundpainting (canlı kompozisyon) işaret dili aracılığıyla anda üretilen ve kolektif bir performans deneyimi pratiğidir. Atölyeler, klarinetist ve müzik eğitmeni Miray Eslek tarafından düzenlenir.",
    "Soundpainting, müzik ve diğer performans sanatlarında kullanılan disiplinlerarası bir işaret dilidir. Performansı yöneten Soundpainter, işaretler aracılığıyla katılımcılardan ses, hareket, hikâye, karakter, ritim, tavır ya da farklı performatif fikirler üretmelerini ister ve bunları anlık olarak ortak bir kompozisyonda bir araya getirir.",
  ],
  sections: [
    {
      title: "Atölye yapısı",
      paragraphs: [
        "Çalışma, Soundpainting Seviye 1 işaret dili üzerine uygulamalı bir giriş niteliğindedir. Katılımcılar Soundpainting'in temel cümle yapılarını deneyimlerken müzik, dans, tiyatro, hareket, anlatı ve görsel sanatlar gibi farklı performans alanlarına yönelik örneklerle çalışırlar.",
        "2 saat süren bu çalışmada katılımcılar Soundpainting'in temel işaretleriyle tanışarak sesi, hareketi ve performatif öğeleri birlikte düşünmeyi ve uygulamayı deneyimler. Atölye akustik olarak yürütülür; müzisyenlerin enstrümanlarını getirmeleri tavsiye edilir. Her seviyeden katılımcıya açıktır ve herhangi bir ön koşul gerektirmez.",
      ],
    },
    {
      title: "Öğrenme alanları",
      paragraphs: [
        "Katılımcılar performans üretiminde yaratıcılık, doğaçlama, birlikte üretme ve eşlik etme becerilerini geliştirir. Farklı disiplinlerin bir araya geldiği ortak üretim süreçleri sayesinde sahne kurma, performansı biçimlendirme, güven ilişkisi geliştirme ve kolektif düşünme deneyimi kazanırlar.",
      ],
    },
    {
      title: "Kimler için?",
      paragraphs: [
        "Atölye; müzik, tiyatro, dans, hareket ve diğer performans sanatlarına ilgi duyan sanatçılar, öğrenciler, eğitmenler, akademisyenler ve yaratıcı üretim süreçlerine merak duyan herkes için tasarlanmıştır.",
        "İçerik, çocuklar, gençler ve yetişkinlerle çalışılabilecek esneklikte kurgulanır; uygulamalar katılımcı grubunun yaşına, deneyimine ve ihtiyaçlarına göre uyarlanır.",
      ],
    },
  ],
  playlists: [
    {
      title: "İstanbul Soundpainting Orkestra (İSPO)",
      href: "https://www.youtube.com/playlist?list=PLgA3752jY2GHiXoFxVWcXPvEBlx34JmVI",
    },
    {
      title: "Soundpainting Lab Ensemble",
      href: "https://www.youtube.com/playlist?list=PLenY_3IQCJA4",
    },
    {
      title: "Soundpainting Think Tank 2022",
      href: "https://www.youtube.com/playlist?list=PLRaQkKT4gZ-0",
    },
  ],
  images: [
    "/images/sp-ihtimaller-afis.jpg",
    "/images/sp-ihtimaller-1.jpg",
    "/images/sp-ihtimaller-2.jpg",
    "/images/sp-ihtimaller-3.jpg",
  ],
};

export const cerkesRidvanProject = {
  title: "Çerkes Rıdvan'ın Dolabı",
  fullTitle: "Aşk Yolunda İstanbul'da Neler Olmuş? Çerkes Rıdvan'ın Dolabı",
  basedOn: "Reşad Ekrem Koçu'dan",
  festival: "İstanbul Tiyatro Festivali · Dolkun Production · Bahçe Galata",
  year: "2025–2026",
  role: "Müzisyen · klarinet · vokal",
  musicDirector: "Gökçe \"CheChe\" Gürçay",
  musicians: ["Volkan İncüvez", "Miray Eslek", "Özlem Kaya", "Gökçe \"CheChe\" Gürçay"],
  award: {
    title: "Yılın En Başarılı Sahne Müziği",
    ceremony: "28. Yapı Kredi Afife Tiyatro Ödülleri",
  },
  intro: [
    "2025–2026 sanat sezonunda İstanbul Tiyatro Festivali'nde sahnelenen Aşk Yolunda İstanbul'da Neler Olmuş? Çerkes Rıdvan'ın Dolabı oyununun müzisyen ekibinde yer aldı.",
    "Oyunun müzik direktörü Gökçe \"CheChe\" Gürçay ve yine oyunun müzisyen ekibinden olan Özlem Kaya ve Volkan İncüvez ile birlikte, 28. Yapı Kredi Afife Tiyatro Ödülleri'nde Yılın En Başarılı Sahne Müziği ödülünü aldı.",
  ],
  credits: [
    { label: "Anlatıcı", value: "Cem Zeynel Kılıç" },
    { label: "Yapımcılar", value: "Yağmur Dolkun, Tülin Özen" },
    { label: "Metni uyarlayan", value: "Lara Lakay" },
    { label: "Müzik direktörü", value: "Gökçe \"CheChe\" Gürçay" },
    {
      label: "Müzisyenler",
      value: "Volkan İncüvez, Miray Eslek, Özlem Kaya, Gökçe \"CheChe\" Gürçay",
    },
  ],
  images: [
    {
      src: "/images/poster-cerkes-ridvan.jpg",
      alt: "Çerkes Rıdvan'ın Dolabı afişi",
      width: 1000,
      height: 1321,
    },
    {
      src: "/images/afife-odul.jpg",
      alt: "Afife Tiyatro Ödülleri",
      width: 907,
      height: 1222,
    },
    {
      src: "/images/afife-ekip.jpg",
      alt: "Afife ödül töreni — müzik ekibi",
      width: 318,
      height: 427,
    },
  ],
};

export const bio = {
  intro:
    "Miray Eslek, klarnet, vokal, doğaçlama ve araştırma pratikleri üzerinden sesin, müziğin ve toplumsal deneyimin kesişiminde çalışan multidisipliner bir sanatçıdır.",
  paragraphs: [
    "İstanbul'da doğdu; müzikle birlikte büyüdü. 2005'te İstanbul Üniversitesi Devlet Konservatuvarı Yarı Zamanlı Klarnet Bölümü'ne kabul edildi, 2014'te mezun oldu. 2016'da Mimar Sinan Güzel Sanatlar Üniversitesi Sosyoloji Bölümü'nde lisansını, 2019'da aynı bölümde yüksek lisansını tamamladı. 2026'da İstanbul Teknik Üniversitesi Müzik İleri Araştırmalar Merkezi'nde (İTÜ MİAM) müzik yüksek lisansını; icracılık, performans ve doğaçlama alanlarına odaklanan çalışmalarıyla bitirdi.",
    "Klarinet ve ses onun için yalnızca enstrüman değil; dinlemenin, düşünmenin ve bir arada üretmenin yollarıdır. 2010'dan beri İstanbul Klarnet Derneği üyesidir; klasik müzik çalışmalarına İstanbul Klarnet Korosu ile devam eder. 2015'ten bu yana soundpainting üzerine çalışmalarını Walter Thompson Soundpainting Think Tank, Soundpainting Lab Ensemble, İstanbul Soundpainting Orkestra ve MIAM Improvisation Ensemble ile klarnet ve vokal alanında sürdürür. Yaratıcılık, doğaçlama ve performansla birlikte Soundpainting ve İhtimaller serisini düzenler.",
    "Akademik çalışmalarını müzik sosyolojisi alanında, özellikle gürültü ve müzik ilişkisi üzerine sürdürür. Hakan Kurşun'un mentörlüğünde yürüttüğü müzik üretim ve analizi derslerini \"Her Güne Bir Melodi\" projesine dönüştürerek yüz gün boyunca her gün yeni bir müzik tasarımı üretti.",
    "2025–2026 sanat sezonunda, İstanbul'da Aşk Yolunda Neler Olmuş: Çerkes Rıdvan'ın Dolabı oyununun müzisyen ekibinde yer aldı ve 28. Yapı Kredi Afife Tiyatro Ödülleri'nde Yılın En Başarılı Sahne Müziği ödülüne layık görüldü. Nisan 2026 itibarıyla Cemâl Acet'in yönettiği Çamur oyununun müzik tasarımlarını klarnet icrası ve sahne performansıyla sürdürür.",
  ],
};

export type EventItem = {
  date: string;
  month?: string;
  title: string;
  venue: string;
  role: string;
  category: "konser" | "atolye" | "tiyatro" | "panel" | "proje" | "sarki" | "album";
  image?: string;
  description?: string;
  external?: string;
  links?: { label: string; href: string }[];
};

const camurEvent = {
  date: "2026",
  month: "Ekim",
  title: "ÇAMUR",
  venue: "Büyükyalı · Raife Cebeci Anaokulu",
  role: "Performans · Müzik",
  category: "tiyatro" as const,
  image: "/images/camur-afis.jpg",
  description:
    "Seans: 24 Ekim 2026 Cumartesi 11:00. Bedenin taşıdığı hikâyeler, sesin görünmeyen katmanları ve temasın dönüştürücü gücüyle kurulan performatif bir alan.",
  external: "https://tiyatrolar.com.tr/tiyatro/camur",
};

export const noctanimaConcerts = [
  {
    date: "2027",
    month: "10 Ocak",
    weekday: "Pazar",
    time: "20:30",
    title: "Noctanima",
    venue: "İstos Sahne · Büyük Zarifi Apartmanı, Beyoğlu",
    role: "Miray Eslek & İrem Ece Gülensoy",
    image: "/images/noctanima-konser-10-ocak.jpg",
    imageAlt: "Noctanima konser afişi, 10 Ocak 2027, Büyük Zarifi Apartmanı",
    links: [
      {
        label: "Bilet al",
        href: "https://biletinial.com/tr-tr/muzik/noctanima",
      },
      {
        label: "İstos Sahne",
        href: "https://istossahne.com/etkinlik/2027-01-10/noctanima",
      },
    ],
  },
  {
    date: "2027",
    month: "24 Ocak",
    weekday: "Pazar",
    time: "20:30",
    title: "Noctanima",
    venue: "Koma Sahnesi · Kadıköy",
    role: "Miray Eslek & İrem Ece Gülensoy",
    image: "/images/noctanima-konser-24-ocak.jpg",
    imageAlt: "Noctanima konser afişi, 24 Ocak 2027, Koma Sahnesi",
    links: [
      {
        label: "Koma Sahnesi",
        href: "https://komasahnesi.com/etkinlik/noctanima-2027-01-24-55c8ef",
      },
      {
        label: "Tiyatrolar",
        href: "https://tiyatrolar.com.tr/tiyatro/noctanima",
      },
    ],
  },
];

const upcomingEvents = [
  ...noctanimaConcerts.map(
    (concert) =>
      ({
        date: concert.date,
        month: concert.month,
        title: concert.title,
        venue: concert.venue,
        role: concert.role,
        category: "konser",
        image: concert.image,
        description: `${concert.weekday}, saat ${concert.time}. 60 dakikalık anlatımlı konser.`,
        links: concert.links,
      }) satisfies EventItem,
  ),
  {
    date: "2026",
    month: "5 Aralık",
    title: "ÇAMUR",
    venue: "Büyükyalı · Raife Cebeci Anaokulu",
    role: "Performans · Müzik",
    category: "tiyatro" as const,
    image: "/images/camur-afis.jpg",
    description:
      "Seans: 5 Aralık 2026 Cumartesi, saat 11:00. Bedenin taşıdığı hikâyeler, sesin görünmeyen katmanları ve temasın dönüştürücü gücüyle kurulan performatif bir alan.",
    external: "https://tiyatrolar.com.tr/tiyatro/camur",
  },
  {
    date: "2026–2027",
    month: "19–20 Ara · 16–17 Oca",
    title: "Silahşör Kızı Rabia Hanım",
    venue: "Phebus Müzayede Evi · Asmalımescit",
    role: "Müzisyen · Klarinet",
    category: "tiyatro" as const,
    image: "/images/poster-rabia-hanim.jpg",
    description:
      "Seanslar: 19–20 Aralık 2026 ve 16–17 Ocak 2027, saat 19:00. Kafes Arkası Günahkarları serisi · Reşad Ekrem Koçu'dan uyarlama. Müzik ekibinde Miray Eslek.",
    external:
      "https://biletinial.com/tr-tr/tiyatro/kafes-arkasi-gunahkarlari-silahsor-kizi-rabia-hanim",
  },
] satisfies EventItem[];

const currentEvents = [
    {
      date: "2026",
      month: "20 Kasım",
      title: "Noctanima Duo Clarinet Projesi",
      venue: "Pb Müzik",
      role: "Miray Eslek & İrem Ece Gülensoy",
      category: "album" as const,
      image: "/images/noctanima-kapak.jpg",
      description:
        "Miray Eslek ve İrem Ece Gülensoy'un ilk albümü Noctanima, 20 Kasım'da Pb Müzik etiketiyle yayınlandı. Albüm kaydı ve prodüktörlük sürecini Hakan Kurşun üstlendi.",
      external: "https://www.instagram.com/noctanimaofficial/",
      links: gundemFeature.links,
    },
] satisfies EventItem[];

const pastEvents = [
    {
      date: "2026",
      month: "Kasım",
      title: "Silahşör Kızı Rabia Hanım",
      venue: "Phebus Müzayede Evi · Asmalımescit",
      role: "Müzisyen · Klarinet",
      category: "tiyatro" as const,
      image: "/images/poster-rabia-hanim.jpg",
      description:
        "Seans: 14–15 Kasım 2026, saat 19:00. Kafes Arkası Günahkarları serisi · Reşad Ekrem Koçu'dan uyarlama; geçen yıl Çerkes Rıdvan'ın Dolabı ile başlayan serinin devamı. Müzik ekibinde Miray Eslek.",
      external:
        "https://tiyatrolar.com.tr/tiyatro/kafes-arkasi-gunahkarlari-silahsor-kizi-rabia-hanim",
    },
    {
      date: "2026",
      month: "Kasım",
      title: "ÇAMUR",
      venue: "Büyükyalı · Raife Cebeci Anaokulu",
      role: "Performans · Müzik",
      category: "tiyatro" as const,
      image: "/images/camur-afis.jpg",
      description:
        "Seans: 18 Kasım 2026, saat 11:00. Bedenin taşıdığı hikâyeler, sesin görünmeyen katmanları ve temasın dönüştürücü gücüyle kurulan performatif bir alan.",
      external: "https://tiyatrolar.com.tr/tiyatro/camur",
    },
    {
      date: "2026",
      month: "Kasım",
      title: "Miray Eslek ile Soundpainting Atölyesi",
      venue: "MSGSÜ Müzik Kulübü",
      role: "Atölye yürütücüsü",
      category: "atolye" as const,
      image: "/images/msgsu-soundpainting-2.jpg",
      description:
        "Seans: 12 Kasım 2026. MSGSÜ Müzik Kulübü iş birliğiyle. 20 katılımcıyla işaretler aracılığıyla anlık müzikal üretim ve kolektif doğaçlama üzerine çalışıldı.",
      external: "https://www.instagram.com/muzikulubumsgsu/",
    },
    camurEvent,
    {
      date: "2026",
      month: "Ekim",
      title: "Silahşör Kızı Rabia Hanım",
      venue: "Phebus Müzayede Evi · Asmalımescit",
      role: "Müzisyen · Klarinet",
      category: "tiyatro" as const,
      image: "/images/poster-rabia-hanim.jpg",
      description:
        "Kafes Arkası Günahkarları serisi · Reşad Ekrem Koçu'dan uyarlama; geçen yıl Çerkes Rıdvan'ın Dolabı ile başlayan serinin devamı. Phebus Müzayede Evi'nde prömiyer 24–25 Ekim. Müzik ekibinde Miray Eslek.",
      external: "https://www.instagram.com/p/DeSRRw-Rt6m/",
    },
    {
      date: "2026",
      month: "Eylül",
      title: "Sesin Çok Boyutlu Dünyasında Keşif Yolculuğu",
      venue: "Ormanya · Kocaeli",
      role: "Atölye Yürütücüsü",
      category: "atolye" as const,
      image: "/images/ormanya-etkinlik-kapak.jpg",
      description:
        "TÜBİTAK 4004 programında çocuklarla Soundpainting ve Sesin Dili çalışması.",
    },
    {
      date: "2026",
      month: "Mayıs",
      title: "Sınırsız Sesler",
      venue: "Kot 1 Kolektif",
      role: "Soundpainting Atölyesi · Nidal Aras ile",
      category: "atolye" as const,
      image: "/images/sinirsiz-sesler.jpg",
      description:
        "Soundpainting nedir, çeşitli gruplarla nasıl çalışılır ve doğaçlama pratiğine nasıl entegre edilir sorularına odaklanan atölye.",
    },
    {
      date: "2026",
      month: "Mart",
      title: "Soundpainting ve İhtimaller",
      venue: "Kocaeli Üniversitesi GSF Müzik Bölümü",
      role: "Atölye yürütücüsü",
      category: "atolye" as const,
      image: "/images/soundpainting-kou.jpg",
      description:
        "Öğrencilerle kolektif doğaçlama, dinleme ve senkronize melodi geliştirme üzerine buluşma.",
    },
    {
      date: "2025–2026",
      title: "Çerkes Rıdvan'ın Dolabı",
      venue: "İstanbul Tiyatro Festivali · Dolkun Production · Bahçe Galata",
      role: "Sahne müziği · Afife ödülü",
      category: "tiyatro" as const,
      image: "/images/poster-cerkes-ridvan.jpg",
      description:
        "Gökçe Gürçay müzik direktörlüğündeki ekip, 28. Yapı Kredi Afife Tiyatro Ödülleri'nde Yılın En Başarılı Sahne Müziği ödülünü kazandı.",
    },
    {
      date: "2026",
      month: "Ağustos",
      title: "Ayaküstü Konser",
      venue: "Müze Gazhane · İklim Müzesi önü",
      role: "Klarinet · Perküsyon",
      category: "konser" as const,
      image: "/images/ayakustu-konser.jpg",
      description:
        "1 klarnet 1 perküsyon formatında, doğaçlama ve melodinin buluştuğu açık hava konseri.",
    },
    {
      date: "2025",
      month: "Eylül",
      title: "Tico Band",
      venue: "Minoa Pera",
      role: "Klarinet · Loop Station",
      category: "konser" as const,
      image: "/images/tico-poster.jpg",
      description:
        "Klarnet ve Loop Station ile klarnet-perküsyon, Miray Eslek & Cem Mazlum duo performansı.",
    },
    {
      date: "2025",
      title: "29. İstanbul Tiyatro Festivali",
      venue: "Zorlu PSM",
      role: "Klarinet · KeKeÇa & DANS+1",
      category: "tiyatro" as const,
      image: "/images/festival-kekeca.jpg",
      description:
        "Türkiye Down Sendromu Derneği DANS+1 ekibi ve KeKeÇa'nın beden perküsyonu performansına klarnet eşlik etti.",
    },
    {
      date: "2025",
      title: "MANG JAM",
      venue: "Mang School · Komünite Social",
      role: "Sahne Performansı",
      category: "konser" as const,
      image: "/images/mang-jam.jpg",
      description:
        "Çeşitli sanatçılarla bir araya gelinen kolektif doğaçlama ve performans buluşması.",
    },
    {
      date: "2025",
      month: "Ekim",
      title: "Soundpainting ve İhtimaller",
      venue: "Studioo.Flow · Beşiktaş",
      role: "Atölye Yürütücüsü",
      category: "atolye" as const,
      image: "/images/soundpainting-ihtimaller-5.jpg",
      description:
        "Soundpainting işaret dili seviye 1, uygulamalar ve denemeler üzerine performans sanatları buluşması.",
    },
    {
      date: "2024",
      month: "Kasım",
      title: "Beyoğlu'nda Ses ve Gürültüleri \"Şimdide Düşlemek\"",
      venue: "Tokatlıyan İş Hanı · Buluştur Beyoğlu",
      role: "Konuşmacı",
      category: "panel" as const,
      image: "/images/bulustur-beyoglu.jpg",
      description:
        "Açık Kapılar konuşma dizisi kapsamında Beyoğlu'nun sesleri ve gürültüleri üzerine sunum.",
    },
    {
      date: "2024–2025",
      title: "Soundpainting ve İhtimaller Serileri",
      venue: "Çıplak Ayaklar Kumpanyası",
      role: "Atölye Yürütücüsü",
      category: "atolye" as const,
      image: "/images/soundpainting-bahce.jpg",
    },
    {
      date: "2024",
      month: "Ekim–Aralık",
      title: "Soundpainting Buluşmaları",
      venue: "Atölye Tez · Üsküdar",
      role: "Atölye Yürütücüsü",
      category: "atolye" as const,
      image: "/images/soundpainting-atolyetez.jpg",
      description:
        "12 haftalık seri: müzik, hareket ve hikâyelerin buluştuğu, doğaçlamaya odaklanan bir atölye programı.",
    },
    {
      date: "2023–2024",
      title: "Her Güne Bir Melodi",
      venue: "İTÜ MİAM",
      role: "100 günlük klarinet serisi",
      category: "proje" as const,
      image: "/images/portre-klarnet.jpg",
      description:
        "Hakan Kurşun'un önerisiyle başlayan, her gün bir melodi üreten 100 günlük kişisel proje.",
    },
    {
      date: "2023",
      title: "This Fire",
      venue: "İTÜ MİAM Stüdyoları",
      role: "Klarinet",
      category: "sarki" as const,
      image: "/images/this-fire.jpg",
      description: "Nihal ile kaydedilen canlı performans.",
    },
    {
      date: "2019",
      title: "GitarLive",
      venue: "İstanbul",
      role: "Klarinet & Vokal",
      category: "konser" as const,
      image: "/images/gitarlive-tres.jpg",
    },
    {
      date: "2019",
      title: "SGKM Konseri",
      venue: "Koç Üniversitesi",
      role: "İSPO",
      category: "konser" as const,
      image: "/images/ispo-sgkm.jpg",
    },
    {
      date: "2016",
      title: "İSPO Konseri",
      venue: "60m² Taksim",
      role: "Klarinet & Vokal",
      category: "konser" as const,
    },
    {
      date: "2012",
      title: "EcoFest İstanbul",
      venue: "İstanbul",
      role: "İSPO",
      category: "konser" as const,
    },
] satisfies EventItem[];

function eventIdentity(event: EventItem) {
  return [event.date, event.month ?? "", event.title, event.venue].join("|");
}

const homepagePerformanceTitles = new Set(
  gundemItems
    .filter((item) => item.label === "Yaklaşan performans")
    .map((item) => item.title),
);

const homepagePerformances = currentEvents.filter((event) =>
  homepagePerformanceTitles.has(event.title),
);

const homepagePerformanceIds = new Set(
  homepagePerformances.map(eventIdentity),
);

export const events = {
  upcoming: upcomingEvents,
  current: currentEvents,
  past: [
    ...homepagePerformances,
    ...pastEvents.filter(
      (event) => !homepagePerformanceIds.has(eventIdentity(event)),
    ),
  ],
};

export const publications = [
  {
    year: "2026",
    title:
      "Sephardic Songs: An Investigation of Music as a Cultural, Emotional, and Nostalgic Heritage",
    type: "Dönem Projesi",
    venue: "İTÜ MİAM",
  },
  {
    year: "2019",
    title: "Sesin Yolculuğunda Gürültünün Yeri ve Toplumsallığı",
    type: "Yüksek Lisans Tezi",
    venue: "MSGSÜ",
  },
  {
    year: "2018",
    title: "20. yy Postmodern Müzik Anlayışından 21. yy Gürültü Kavramına",
    type: "Bildiri",
    venue: "VIII. Uluslararası H.A.S. Sempozyumu",
  },
  {
    year: "2017",
    title:
      "Patrick Süskind'in Kontrabas Tiyatro Metninde Müzik, Gürültü ve Toplumsal Cinsiyet Çalışmaları",
    type: "Akademik Makale",
    venue: "Online Journal of Music Sciences",
    link: "https://dergipark.org.tr/tr/pub/@miray-eslek",
  },
];

export const talks = [
  {
    year: "2026",
    title: "The İstanbul Encyclopedia and Music: The City, Noises and Possibilities",
    venue: "Kadir Has Üniversitesi",
    type: "Ders & Atölye",
  },
  {
    year: "2024",
    title: "Beyoğlu'nda Ses ve Gürültüleri \"Şimdide Düşlemek\"",
    venue: "Buluştur Beyoğlu · Tokatlıyan İş Hanı",
    type: "Konuşma",
  },
  {
    year: "2019",
    title: "Sesin Yolculuğunda Gürültünün Yeri ve Toplumsallığı",
    venue: "MSGSÜ Müzikoloji Bölümü",
    type: "Konuşma",
  },
  {
    year: "2017",
    title: "Dünya Radyo Günü Projesi",
    venue: "UNESCO",
    type: "Proje",
  },
];

export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/biyografi", label: "Biyografi" },
  { href: "/isler", label: "Çalışmalar" },
  { href: "/etkinlikler", label: "Etkinlikler" },
  { href: "/arastirma", label: "Araştırma" },
  { href: "/medya", label: "Medya" },
  { href: "/iletisim", label: "İletişim" },
];
