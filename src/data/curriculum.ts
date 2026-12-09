export interface CurriculumSourceRow {
  institution: string;
  document: string;
  period: string;
  focus: string;
  url: string;
}

export interface CurriculumSection {
  heading: string;
  summary: string;
  bullets: string[];
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  readingMinutes: number;
  xpReward: number;
  badgeReward: string;
  intro: string;
  sources: CurriculumSourceRow[];
  sections: CurriculumSection[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'lib-01-doctrine',
    number: 1,
    title: 'İstihbarat ve Savunma Doktrinleri',
    subtitle: 'OSINT\'in yapılandırılmış bir istihbarat disiplini olarak temelleri',
    readingMinutes: 6,
    xpReward: 40,
    badgeReward: 'Doktrin Okuru',
    intro:
      'Açık kaynak istihbarat yalnızca arama motoru tekniklerinden ibaret değildir. Ulusal istihbarat ve savunma doktrinleri; OSINT\'in toplama yönetimi, çoklu istihbarat füzyonu (HUMINT, SIGINT, GEOINT ile birleştirme) ve operasyonel güvenlik (OPSEC) çerçevesinde nasıl yapılandırıldığını ortaya koyar.',
    sources: [
      {
        institution: 'ODNI ve CIA',
        document: 'IC OSINT Strategy 2024–2026',
        period: 'Mart 2024',
        focus: 'OSINT tanımı, entegre toplama yönetimi, insan-makine iş birliği ve zanaat (tradecraft)',
        url: 'https://www.cia.gov/stories/story/ic-osint-strategy-rollout/',
      },
      {
        institution: 'ABD Kara Kuvvetleri',
        document: 'ATP 2-22.9: Open-Source Intelligence',
        period: 'Temmuz 2012 / Haziran 2017',
        focus: 'Taktik OSINT temelleri, toplama süreçleri ve harekât alanı (AOO) sınırlamaları',
        url: 'https://irp.fas.org/doddir/army/index.html',
      },
      {
        institution: 'NATO & Birleşik Krallık Savunma Bakanlığı',
        document: 'JDP 2-00 (4. Baskı), AJP-2, AJP-10.1, StratCom COE & CCDCOE',
        period: 'Güncel Doktrin Serisi',
        focus: 'Çoklu istihbarat füzyonu, bilgi etki atfı ve tasarımda gizlilik (privacy by design)',
        url: 'https://ccdcoe.org/library/publications/open-source-intelligence-open-social-intelligence-and-privacy-by-design-a-meta-level-rule-of-law/',
      },
      {
        institution: 'RAND Corporation & CRS',
        document: 'RR1964 & Congressional Report RL34270',
        period: 'Kurumsal Araştırma Serisi',
        focus: 'İkinci nesil OSINT kavramı, veri hacmi zorlukları ve kaynak güvenilirliği',
        url: 'https://www.rand.org/pubs/research_reports/RR1964.html',
      },
    ],
    sections: [
      {
        heading: 'IC OSINT Strategy 2024–2026 ve Dört Odak Alanı',
        summary:
          'ODNI ve CIA tarafından 8 Mart 2024\'te yayımlanan çatı belge (INR\'nin 2025 Stratejik Planı ile uyumlu), 18 istihbarat kurumunu kapsayan açık kaynak çalışmalarında dört temel sütun belirler:',
        bullets: [
          'Açık kaynak veri edinimini ve kurumlar arası paylaşımı koordine etmek.',
          'Entegre bir açık kaynak toplama yönetimi (collection management) kurmak.',
          'Yeni yetenekler ve insan-makine iş birliği için inovasyonu yönlendirmek.',
          'Yeni nesil OSINT iş gücü ile zanaatını (tradecraft) ve eğitim yollarını geliştirmek.',
        ],
      },
      {
        heading: 'Çoklu İstihbarat Füzyonu ve OPSEC Gerçeği',
        summary:
          'Askerî doktrinler (ATP 2-22.9, JDP 2-00, NATO AJP-2/10.1) OSINT\'in tek başına değil HUMINT, SIGINT ve GEOINT ile birleştirildiğinde anlam kazandığını vurgular. Ayrıca OPSEC açısından kritik bir ders barındırır:',
        bullets: [
          'Kamuya açık kaynaklar sorgulandığında dahi bir analistin hangi kişi, kurum veya tesisleri araştırdığının ortaya çıkması, kurumun istihbarat önceliklerini ifşa edebilir.',
          'NATO CCDCOE yayınları, açık sosyal istihbaratta (SOCMINT) hukuk devleti ve tasarımda gizlilik (privacy by design) ilkelerini zorunlu kılar.',
        ],
      },
    ],
    quiz: {
      question:
        'ODNI & CIA tarafından yayımlanan IC OSINT Strategy 2024–2026 ile NATO/UK doktrinlerine göre OSINT çalışmalarında aşağıdakilerden hangisi temel bir ilke olarak öne çıkar?',
      options: [
        'Kamuya açık veriler sorgulandığı için OPSEC (iz gizleme) gereksizdir.',
        'OSINT, tek başına değil HUMINT/SIGINT/GEOINT ile birleştirilerek ve privacy-by-design ilkeleriyle yürütülür.',
        'Sadece kapalı kaynaklı ticari veritabanları açık kaynak istihbarat sayılır.',
      ],
      correctIndex: 1,
      explanation:
        'Doğru! Doktrinler OSINT\'in diğer istihbarat türleriyle füzyonunu ve açık kaynak sorgularında bile OPSEC ile tasarımda gizlilik ilkelerine uyulmasını vurgular.',
    },
  },
  {
    id: 'lib-02-law-enforcement',
    number: 2,
    title: 'Kolluk Kuvvetleri, Siber Savunma ve Gümrük',
    subtitle: 'Türkiye (USOM/7545) ve uluslararası (Europol SIRIUS, INTERPOL, WCO) pratikleri',
    readingMinutes: 7,
    xpReward: 40,
    badgeReward: 'Saha Rehberi Uzmanı',
    intro:
      'Bu modül, teorik istihbarat döngüsünü Türkiye\'deki ulusal siber savunma mevzuatına ve sınır ötesi elektronik delil süreçlerine bağlar. Ulusal düzeyde USOM ve EGM; uluslararası düzeyde Europol SIRIUS, INTERPOL ve Dünya Gümrük Örgütü (WCO) operasyonel çerçeveler sunar.',
    sources: [
      {
        institution: 'T.C. Siber Güvenlik Başkanlığı & USOM',
        document: '7545 Sayılı Siber Güvenlik Kanunu & Yaygın Eksiklikler v3',
        period: '2025–2026 Dönemi',
        focus: 'Zararlı Bağlantılar listesi, USTKAB bildirim eşikleri ve ulusal siber savunma',
        url: 'https://www.usom.gov.tr/',
      },
      {
        institution: 'BTK Akademi, EGM & Polis Akademisi',
        document: 'Siber Tehdit İstihbaratı Kursu & Söylem Analizi Yayınları',
        period: 'Güncel Eğitim Kaynakları',
        focus: 'Başlangıç seviyesi tehdit avcılığı ve açık kaynaklarda söylem analizi',
        url: 'https://www.egm.gov.tr/siber',
      },
      {
        institution: 'Europol & Eurojust (SIRIUS)',
        document: 'SIRIUS Elektronik Delil Durum Raporu (7. Baskı) & IOCTA/SOCTA',
        period: '2024–Ağustos 2026',
        focus: 'Sınır ötesi hizmet sağlayıcılardan elektronik delil talepleri ve siber suç trendleri',
        url: 'https://www.europol.europa.eu/publications-events/publications/sirius-electronic-evidence-situation-report-2025',
      },
      {
        institution: 'INTERPOL & WCO',
        document: 'Digital Forensics First Responders V7 & Gümrükte OSINT Raporu',
        period: 'Operasyonel Kılavuzlar',
        focus: 'Delil bütünlüğü, 5 aşamalı OSINT döngüsü ve sahte persona kullanım riskleri',
        url: 'https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/enforcement-and-compliance/activities-and-programmes/security-programme/osint-report_final.pdf',
      },
    ],
    sections: [
      {
        heading: 'Türkiye Özelinde USOM, 7545 Sayılı Kanun ve Bildirim Süreleri',
        summary:
          '177 sayılı Cumhurbaşkanlığı Kararnamesi ve 12 Mart 2025 tarihli 7545 sayılı Siber Güvenlik Kanunu uyarınca görev yapan Siber Güvenlik Başkanlığı ve USOM kaynakları temel başvuru noktasıdır:',
        bullets: [
          'USOM Zararlı Bağlantılar listesi (500 bini aşkın kayıt ve 1–10 kritiklik derecesiyle) oltalama, port tarama ve kaba kuvvet doğrulama çalışmalarında pasif gösterge (IoC) örneği sağlar.',
          'USTKAB olay bildirim eşikleri kritik altyapılarda 3 saat, normal kurumlarda 24 saat, KVKK ihlal bildiriminde 72 saat olarak ayrışır.',
          'USOM\'a yapılan ihbarlar zararlı adresleri engellemeye yöneliktir; adli suç şikâyetleri ise CMK m. 158 uyarınca kolluğa veya Cumhuriyet Başsavcılığına yapılır.',
        ],
      },
      {
        heading: 'Uluslararası Kolluk: Europol SIRIUS ve WCO İlkeleri',
        summary:
          'Europol ve Eurojust ortaklığındaki SIRIUS Raporları (2024–2026, 7. Baskı) ve WCO rehberleri sınır ötesi dijital araştırmalardaki somut gerçekleri ortaya koyar:',
        bullets: [
          '227 kolluk yanıtına dayanan 2025 SIRIUS anketinde bağlantı/kayıt IP adresleri ilk sıradaki veri seti olmayı sürdürürken telefon numarası talepleri %40\'a (2023\'te %28) yükselmiştir.',
          'WCO raporu, sosyal medyada araştırma amaçlı kimlik (persona) oluşturmanın ek hukuki yetki gerektirebileceğini ve analistin bıraktığı dijital ayak izinin kurumu ifşa edebileceğini vurgular.',
        ],
      },
    ],
    quiz: {
      question:
        'Türkiye\'deki siber olay bildirim çerçevesinde kritik altyapılar için USTKAB bildirim eşiği ve USOM\'a yapılan ihbarların niteliği nasıldır?',
      options: [
        'Kritik altyapılarda 3 saat; USOM ihbarı adli şikâyet yerine geçer.',
        'Kritik altyapılarda 3 saat; USOM ihbarı zararlı adresleri engellemeye yöneliktir, adli şikâyet CMK m. 158 ile kolluk/savcılığa yapılır.',
        'Tüm kurumlarda tek süre 72 saattir.',
      ],
      correctIndex: 1,
      explanation:
        'Doğru! USTKAB eşiği kritik altyapılarda 3 saat, normal kurumlarda 24 saat ve KVKK tarafında 72 saattir; adli suç şikâyeti CMK m. 158 uyarınca kolluğa/savcılığa yapılır.',
    },
  },
  {
    id: 'lib-03-cti',
    number: 3,
    title: 'Siber Tehdit İstihbaratı (CTI) ve Standartlar',
    subtitle: 'ENISA, CISA, ASD/ACSC, NCSC, NIST SP 800-150 ve ISO/IEC 27037',
    readingMinutes: 7,
    xpReward: 40,
    badgeReward: 'CTI Analisti',
    intro:
      'OSINT, Siber Tehdit İstihbaratı (CTI) üretiminin temel veri katmanını oluşturur. ENISA, CISA ve ASD/ACSC gibi kurumların 2025–2026 dönemi yıllık raporları güncel saldırı vektörlerini öğretirken NIST ve ISO standartları veri paylaşımı ile adli delil kalitesini belirler.',
    sources: [
      {
        institution: 'ENISA (AB Siber Güvenlik Ajansı)',
        document: 'ENISA Threat Landscape 2025',
        period: 'Ekim 2025 (Tem. 2024–Haz. 2025 verisi)',
        focus: '4.875 olay analizi, DDoS (%96,2), oltalama (%60 ilk sızma), fidye yazılımı ve FIMI',
        url: 'https://www.enisa.europa.eu/',
      },
      {
        institution: 'CISA (ABD)',
        document: 'KEV Kataloğu, MITRE ATT&CK & AOF Uyarısı',
        period: '30 Kasım 2026 AOF Uyarısı & Güncel',
        focus: 'TA0043/T1596/T1598 teknikleri, Ajan Tabanlı Saldırı Çerçeveleri (AOF) ve SBOM',
        url: 'https://www.cisa.gov/news-events/cybersecurity-advisories',
      },
      {
        institution: 'ASD / ACSC & CSE / NCSC',
        document: 'Annual Cyber Threat Report 2024–25 / 2025–26 & National Assessment',
        period: '2025–2026 Dönemi',
        focus: 'C1–C6 olay ölçeği, IoC paylaşımı ve kriptografik çeviklik',
        url: 'https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26',
      },
      {
        institution: 'NIST & ISO/IEC',
        document: 'NIST SP 800-150 & ISO/IEC 27037:2012',
        period: 'Teknik Standartlar',
        focus: 'STIX/TAXII paylaşım standartları, Diamond Modeli ve dijital delil koruma',
        url: 'https://csrc.nist.gov/publications/detail/sp/800-150/final',
      },
    ],
    sections: [
      {
        heading: 'ENISA Threat Landscape 2025 Verileri',
        summary:
          'Temmuz 2024–Haziran 2025 dönemini inceleyen ENISA raporu, öğrencilere hangi tehdit vektörlerinin öne çıktığını somut istatistiklerle gösterir:',
        bullets: [
          'AB genelinde incelenen 4.875 olayda DDoS saldırıları kaydedilen olayların %96,2\'sini (toplam hacmin %83,5\'ini) oluşturmuştur.',
          'Oltalama (phishing), gözlemlenen vakaların %60\'ında birincil ilk sızma yöntemi olurken kamu yönetimi %38 ile en çok hedeflenen sektördür.',
          '82 farklı fidye yazılımı ailesi (Akira %11,6, SafePay %10,1, Qilin %7,5) ile mobil (%42,4) ve web (%27,3) tehdit dağılımları öne çıkar.',
        ],
      },
      {
        heading: 'Ajan Tabanlı Saldırılar (AOF) ve Teknik Standartlar',
        summary:
          'Kasım–Aralık 2026 tarihli CISA ve FBI uyarıları, ARTEX ve PentAGI gibi Ajan Tabanlı Saldırı Çerçevelerinin keşif ve yanal hareket süreçlerini dakikalara indirdiğine dikkat çeker:',
        bullets: [
          'Statik araç ezberlemek yerine CISA KEV kataloğunu ve MITRE ATT&CK keşif tekniklerini (TA0043, T1596, T1598) okumak kritik hale gelmiştir.',
          'NIST SP 800-150 (STIX/TAXII, Diamond Modeli) teknik tehdit paylaşımını, ISO/IEC 27037:2012 ise dijital delilin bozulmadan muhafazasını standartlaştırır.',
        ],
      },
    ],
    quiz: {
      question:
        'ENISA Threat Landscape 2025 (Temmuz 2024–Haziran 2025) verilerine göre ilk sızma yönteminde %60 oranıyla birinci sırada yer alan teknik ve STIX/TAXII standardını tanımlayan NIST belgesi hangisidir?',
      options: [
        'Kaba kuvvet saldırısı ve ISO 9001',
        'Oltalama (Phishing) ve NIST SP 800-150',
        'Donanım sızması ve ATP 2-22.9',
      ],
      correctIndex: 1,
      explanation:
        'Doğru! Oltalama ilk sızma vakalarının %60\'ında birincil yöntemdir; STIX/TAXII tehdit paylaşım standardı ise NIST SP 800-150 içinde tanımlanır.',
    },
  },
  {
    id: 'lib-04-verification',
    number: 4,
    title: 'Dijital Doğrulama, İnsan Hakları & Sivil Modeller',
    subtitle: 'Berkeley Protokolü, EJC, Bellingcat, Trace Labs ve profesyonel sertifikasyonlar',
    readingMinutes: 6,
    xpReward: 40,
    badgeReward: 'Doğrulama Uzmanı',
    intro:
      'OSINT yalnızca siber savunmayla sınırlı değildir. Araştırmacı gazetecilik, insan hakları izleme, uluslararası ceza yargılamaları ve kayıp kişi aramaları; sıkı delil zinciri (chain of custody) ve etik standartlar gerektirir.',
    sources: [
      {
        institution: 'BM OHCHR & UC Berkeley',
        document: 'Berkeley Protocol on Digital Open Source Investigations',
        period: 'BM Küresel Standardı',
        focus: 'Çevrimiçi delillerin şifreli toplanması, doğrulanması ve mahkemeye sunulması',
        url: 'https://www.ohchr.org/en/publications/policy-and-methodological-publications/berkeley-protocol-digital-open-source',
      },
      {
        institution: 'ICRC & ObSINT',
        document: 'Zarar Teorisi (Theory of Harm) & Kamu Yararı İlkeleri',
        period: 'Etik Çerçeveler',
        focus: 'Doğruluk, Topluluk, Çeşitlilik, Hesap Verebilirlik, Denge ve Sorumluluk',
        url: 'https://obsint.eu/guidelines-for-public-interest-osint-investigations/',
      },
      {
        institution: 'EJC, Bellingcat, DFRLab & EU DisinfoLab',
        document: 'Verification Handbook & FIMI İnceleme Şablonları',
        period: 'Gazetecilik & Dezenformasyon',
        focus: 'Görsel/mekânsal doğrulama ve etki operasyonu ağlarının haritalanması',
        url: 'https://www.disinfo.eu/publications/',
      },
      {
        institution: 'Trace Labs, SANS SEC487 & C|OSINT',
        document: 'Search Party CTF, GIAC GOSI & Yetkinlik Modelleri',
        period: 'Sivil Destek & Eğitim',
        focus: 'İzole sanal makine, VPN/Hunchly kullanımı ve laboratuvar tabanlı ölçme',
        url: 'https://www.sans.org/blog/frequently-asked-questions-sec487-open-source-intelligence-gathering-and-analysis',
      },
    ],
    sections: [
      {
        heading: 'Berkeley Protokolü ve Sosyal Medyada Meta Veri Sorunu',
        summary:
          'Uluslararası Ceza Mahkemesi\'nin (ICC) Al-Werfalli tutuklama emri gibi davalarda sosyal medya videoları kritik rol oynamış; ancak platformların EXIF verilerini silmesi delil zinciri (chain of custody) açısından özel doğrulama yöntemlerini zorunlu kılmıştır:',
        bullets: [
          'Berkeley Protokolü; orijinal dosyanın hash değerini almayı, şifreli saklamayı ve zaman/mekân çapraz doğrulamasını (chronolocation + geolocation) esas alır.',
          'EJC Verification Handbook, Bellingcat ve Forensic Architecture mekânsal doğrulama tekniklerini adım adım uygular.',
        ],
      },
      {
        heading: 'Trace Labs Modeli ve Etik İlkeler',
        summary:
          'Kâr amacı gütmeyen Trace Labs (Search Party CTF), NCPTF ve Innocent Lives Foundation gibi yapılar kayıp kişi ve istismar vakalarında kolluğa destek olurken katı izolasyon uygular:',
        bullets: [
          'Kişisel hesapların hedefe bulaşmasını önlemek için izole Trace Labs OSINT sanal makinesi, VPN ve Hunchly gibi kayıt araçları kullanılır.',
          'ICRC "zarar teorisi" ve ObSINT\'in 5 ilkesi, kamu yararına araştırmalarda zarar vermeme sorumluluğunu ön planda tutar.',
        ],
      },
    ],
    quiz: {
      question:
        'BM OHCHR ve UC Berkeley tarafından geliştirilen, açık kaynak dijital araştırmalarda delil toplama ve doğrulama için küresel standart kabul edilen belge hangisidir?',
      options: [
        'Berkeley Protocol on Digital Open Source Investigations',
        'ATP 2-22.9 Saha Talimnamesi',
        'STIX/TAXII Paylaşım Kılavuzu',
      ],
      correctIndex: 0,
      explanation:
        'Doğru! Berkeley Protokolü, açık kaynak dijital bulguların güvenli biçimde toplanması, doğrulanması ve yargı süreçlerinde delil olarak kabul edilebilirliği için BM destekli küresel standarttır.',
    },
  },
  {
    id: 'lib-05-legal',
    number: 5,
    title: 'Hukuki Sınırlar, KVKK, TCK/CMK ve Telif (5846 FSEK)',
    subtitle: 'Türkiye\'de OSINT çalışırken suç işlememek ve telif sınırlarını korumak',
    readingMinutes: 6,
    xpReward: 40,
    badgeReward: 'Etik ve Hukuk Koruyucusu',
    intro:
      'İnternette bir bilginin "herkese açık" olması, o verinin sınırsızca kazınabileceği (scraping), arşivlenebileceği veya yeniden paylaşılabileceği anlamına gelmez. Türkiye\'den yayın yapan veya çalışan bir OSINT araştırmacısı hem KVKK/TCK sınırlarını hem de 5846 sayılı FSEK telif kurallarını bilmek zorundadır.',
    sources: [
      {
        institution: 'KVKK',
        document: '6698 Sayılı Kanun (m. 3) & Alenileştirme Sınırı',
        period: 'Yürürlükteki Mevzuat',
        focus: 'Alenileştirme amacıyla bağlılık ve kamuya açık verilerin izinsiz kazınma yasağı',
        url: 'https://www.kvkk.gov.tr/',
      },
      {
        institution: 'TCK & CMK',
        document: 'TCK m. 132/3, 134, 135, 136 & CMK m. 206/2-a, 217/2',
        period: 'Ceza & Usul Hukuku',
        focus: 'Kişisel verileri kaydetme/yayma cezaları ve hukuka aykırı delil yasağı',
        url: 'https://mevzuat.adalet.gov.tr/',
      },
      {
        institution: '5846 Sayılı FSEK',
        document: 'Madde 31, Madde 35 (İktibas Serbestîsi) & Madde 71',
        period: 'Telif Hakları Rejimi',
        focus: 'Kurum raporlarının tam PDF\'ini barındırmak yerine özgün özet ve kaynak atfı',
        url: 'https://mevzuat.adalet.gov.tr/mevzuat/104458?query=Madde%205',
      },
    ],
    sections: [
      {
        heading: 'KVKK Alenileştirme Sınırı ve TCK / CMK Yaptırımları',
        summary:
          'İlgili kişinin profilini herkese açık yapması yalnızca o alenileştirme amacı çerçevesinde hukuka uygunluk sağlar; toplu veri kazıma ve yayma ağır suç teşkil eder:',
        bullets: [
          'TCK m. 135: Kişisel verilerin hukuka aykırı kaydedilmesi suçtur.',
          'TCK m. 136: Telefon, fotoğraf, adres veya plaka gibi verilerin rızasız başkasına verilmesi/yayılması 2–4 yıl hapis cezası öngörür ve şikâyete tabi değildir.',
          'TCK m. 132/3 (özel mesaj ifşası, 2–5 yıl) ve TCK m. 134 (özel hayatın gizliliği) kesin sınırlar çizer; CMK m. 206/2-a ve 217/2 uyarınca izinsiz hesap erişimiyle elde edilen bulgular hukuka aykırı delil sayılır.',
        ],
      },
      {
        heading: '5846 Sayılı FSEK ve Eğitim Platformlarında Telif Uyumu',
        summary:
          'FSEK Madde 31 yalnızca resmî kanun, yönetmelik ve yargı kararlarının çoğaltılmasını serbest bırakır; kurum raporları ve kılavuzlar Madde 35 kapsamındadır:',
        bullets: [
          'Raporların tam PDF dosyalarını izinsiz kendi sunucunuzda barındırmak FSEK m. 71 kapsamında cezai risk doğurur.',
          'Bu nedenle platformumuzda kurum raporlarını özgün Türkçe ders özetlerine ve sentetik senaryolara dönüştürüp resmi kaynağa açık atıf verilmektedir.',
        ],
      },
    ],
    quiz: {
      question:
        'Türkiye\'de bir OSINT eğitim platformunda uluslararası veya ulusal kurum raporlarını kullanırken 5846 sayılı FSEK\'e uyum sağlamak için en güvenli yöntem hangisidir?',
      options: [
        'Raporların tam PDF dosyalarını doğrudan indirip sitemizde barındırmak.',
        'Raporların tam metnini kopyalamak yerine özgün Türkçe ders özetleri ve sentetik senaryolar hazırlayıp FSEK m. 35 uyarınca resmi kaynağa açık atıf vermek.',
        'Kaynak belirtmeden metinleri paylaşmak.',
      ],
      correctIndex: 1,
      explanation:
        'Doğru! FSEK m. 35 (İktibas Serbestîsi) uyarınca özgün özet ve sentetik eğitim materyali üretip eser sahibi ile resmi kaynağı açıkça belirtmek en güvenli yöntemdir.',
    },
  },
];
