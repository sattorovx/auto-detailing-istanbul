/* ВСЕ ДАННЫЕ ТУРЕЦКОГО САЙТА В ОДНОМ ФАЙЛЕ.
   Меняй только то, что стоит в кавычках '…' после двоеточия, и числа цен.
   Запятые в конце строк и слова слева от двоеточия оставляй как есть. */
window.SETTINGS = {

  /* ── СТУДИЯ ─────────────────────────────────────────────── */
  studio: {
    name: 'Auto Detailing',
    tabTitle: 'Auto Detailing — İstanbul oto detailing: pasta cila, seramik, PPF',
    city: 'İstanbul',
    address: 'Maslak Mah. Parlak Sk. No: 7',   // вымышленный; короткий — для первого экрана
    addressFull: 'Maslak Mah. Parlak Sk. No: 7, Sarıyer/İstanbul', // в контактах и в окне карты
    phone: '0212 000 00 00',                 // несуществующий, под клиента замени
    hours: 'Her gün 09.00–21.00',
    map: { lat: 41.1122, lon: 29.0205, zoom: 15 }, // точка на карте: Маслак
  },

  /* ── КУДА ВЕДЁТ КНОПКА «BÖYLE BİR SİTE İSTİYORUM» ──────── */
  author: {
    whatsapp: 'https://wa.me/79015314842',
    draft: 'Merhaba! Auto Detailing demo sitesini inceledim. Kendi işletmem için böyle bir site istiyorum.',
  },

  /* ── КЛАССЫ МАШИН ───────────────────────────────────────── */
  classes: [
    { id: 'sedan', label: 'Sedan' },
    { id: 'crossover', label: 'Crossover' },
    { id: 'suv', label: 'SUV' },
  ],

  /* ── УСЛУГИ. Цены «от», в лирах с НДС: по прайсам студий Стамбула, декабрь 2026 ─────────── */
  services: [
    { id: 'wash', name: 'Detaylı yıkama', short: 'yıkama', about: 'Elde yıkama, yeni çizik yok',
      prices: { sedan: 1500, crossover: 1750, suv: 2000 }, duration: '2 saat', warranty: null },
    { id: 'interior', name: 'Detaylı iç temizlik', short: 'iç temizlik', about: 'Koltuk, tavan ve halılar temiz, koku yok',
      prices: { sedan: 7000, crossover: 8000, suv: 9000 }, duration: '1 gün', warranty: null },
    { id: 'polish', name: 'Pasta cila', short: 'pasta cila', about: 'İnce çizikler gider, parlaklık geri gelir',
      prices: { sedan: 7000, crossover: 8000, suv: 9000 }, duration: '1 gün', warranty: null },
    { id: 'restore', name: 'Boya düzeltme', short: 'boya düzeltme', about: 'Derin çizikli ve matlaşmış boya için',
      prices: { sedan: 14000, crossover: 16000, suv: 18000 }, duration: 'süre kontrolden sonra belli olur', warranty: null },
    { id: 'ceramic', name: 'Seramik kaplama', short: 'seramik', about: 'Boya parlar, kolay temizlenir; pasta cila dahil',
      prices: { sedan: 17000, crossover: 19000, suv: 21000 }, duration: '1–2 gün', warranty: '2 yıla kadar' },
    { id: 'film', name: 'Ön bölge PPF kaplama', short: 'PPF', about: 'Kaput, tampon ve farlar taş izine karşı korunur',
      prices: { sedan: 23000, crossover: 26000, suv: 29000 }, duration: '2–3 gün', warranty: '5 yıla kadar' },
    { id: 'tint', name: 'Cam filmi', short: 'cam filmi', about: 'Araç içi daha serin, mevzuata uygun film',
      prices: { sedan: 7000, crossover: 8000, suv: 9000 }, duration: '2 saat', warranty: '1 yıl' },
  ],

  /* ── ПАКЕТЫ. saving — на сколько процентов дешевле тех же услуг по отдельности ── */
  packages: [
    { id: 'refresh', name: 'Tazele', purpose: 'Satıştan önce veya sezon sonunda',
      contents: 'Yıkama, pasta cila, iç temizlik', includes: ['wash', 'polish', 'interior'],
      prices: { sedan: 13900, crossover: 15900, suv: 18000 }, saving: 10 },
    { id: 'protect', name: 'Koru', purpose: 'Yeni alınan araçlar için',
      contents: 'Pasta cila dahil seramik, iç temizlik', includes: ['ceramic', 'interior'],
      prices: { sedan: 21600, crossover: 24300, suv: 27000 }, saving: 10 },
    { id: 'renew', name: 'Sıfır gibi', purpose: 'En iyi sonucu isteyenler için',
      contents: 'Boya düzeltme, seramik kaplama, ön bölge PPF, iç temizlik', includes: ['restore', 'ceramic', 'film', 'interior'],
      prices: { sedan: 53000, crossover: 60000, suv: 67000 }, saving: 13 },
  ],

  /* ── ВИД САЙТА ────────────────────────────────────────────── */
  carClass: 'sedan',      // с какого класса машины начинаются цены: слово из поля id выше

  /* ── НАСТРОЙКИ ВИДА ─────────────────────────────────────────
     Утверждённые значения для основной версии сайта. */
  tweaks: {
    // Движение
    motion: true,                  // true — сцены с движением, false — спокойная версия
    scrollLength: 1.5,             // сколько экранов прокрутки длится мойка на первом экране, от 1 до 6
    scrollLengthPhone: 0.5,        // то же на телефоне, можно меньше 1

    // Фото
    photos: true,                  // true — фотографии, false — рисунок
    heroPhoto: 'hero-2',           // снимок первого экрана: id из списка photos ниже
    comparePhoto: 'hero-4',        // снимок для «до и после»
    servicesPhoto: 'hero-1',       // снимок машины рядом с услугами
    workPhotos: true,              // показывать снимки работ, когда отмечают услугу

    // Шрифты
    headingFont: 'TikTok Sans',     // TikTok Sans, Manrope, Onest, Golos Text, Raleway, Playfair Display
    headingSize: 100,              // размер заголовков, %
    textSize: 100,                 // размер остального текста, %
    headingWeight: 400,            // толщина заголовков, от 300 до 600; 400 — обычная для шрифта

    // Заглавные буквы на первом экране
    heroCaps: true,                // заголовок; строка под ним остаётся обычной
    buttonCaps: false,             // «Рассчитать» и «Написать»

    // Заголовок первого экрана
    heroSize1: 100, heroWeight1: 400,
    heroSize2: 90, heroWeight2: 700,
    heroLine2: '#F2C230',          // цвет второй строки «выезжает новой»

    // Фон
    theme: 'graphite',             // graphite, graphite2, cosmos, coal
    // фон отдельной секции: { faq: 'cosmos', trust: 'light' }; секции нет в списке — фон сайта.
    // light — белый, как у отзывов; у первого экрана белого нет: ролик снят в тёмном боксе
    sectionThemes: {},

    // Кнопка
    buttonStyle: 'cut',            // pure, cut, satin, asymmetric, soft
    quoteFont: 'TikTok Sans', contactFont: 'TikTok Sans',
    buttonRadius: 12, contactRadius: 10,
    accent: '#F2C230',             // цвет «Рассчитать»
    barButtonWidth: 70,            // ширина в шапке, %
    barButtonHeight: 80,           // высота в шапке, %
    buttonWidth: 70,               // ширина «Рассчитать» на первом экране, %
    buttonHeight: 80,              // высота «Рассчитать» на первом экране, %
    contactButtonWidth: 70,        // ширина «Написать», %
    contactButtonHeight: 80,       // высота «Написать», %

    // Картинки
    heroSize: 100,                 // машина на первом экране, %
    heroX: 0,                      // её сдвиг вправо (минус — влево), % экрана
    heroY: 0,                      // её сдвиг вниз (минус — вверх), % экрана
    servicesSize: 100,             // машина рядом с услугами, %
    compareSize: 100,              // машина в «до и после», %
    compareX: 0,                   // её сдвиг вправо (минус — влево), % экрана
    compareY: 0,                   // её сдвиг вниз (минус — вверх), % экрана
    brightness: 100,               // яркость машины, %
    contrast: 100,                 // контраст машины, %
    shade: 60,                     // затемнение под заголовком, %

    // Раскладка
    spacing: 100,                  // отступы между блоками, %
    radius: 8,                     // скругление углов, пиксели
    pageWidth: 100,                // ширина содержимого, % экрана

    // Прочее
    buttonSpeed: 100,              // скорость заливки кнопок, %
    messenger: true,               // круглая кнопка мессенджера
  },

  /* ── ФОТОГРАФИИ МАШИНЫ ──────────────────────────────────────
     id — начало имени файлов в папке photos: <id>-clean.webp и <id>-dirty.webp,
     рядом такие же с -960 на конце для телефона. Нет файлов — на их месте рисунок.
     edge — тёмный цвет, в который уходят края снимка и фон под текстом.
     light — сила луча, который проходит по кузову: от 0 до 1, на светлом снимке меньше.
     car — где машина начинается и кончается по ширине кадра, в процентах; у крупных планов строки нет.
     focus — точка снимка, которую держим в центре: [слева, сверху] в процентах кадра.
     parts — где на снимке капот (film), салон (interior) и стёкла (tint): [слева, сверху] в процентах кадра.
       Эти места чистятся отдельно на экране услуг. Детали не видно — убери её строку.
     video — первый экран этой пары показывает ролик media/<id>.mp4, на телефоне media/<id>-960.mp4.
       Рядом лежат его первый и последний кадр (<id>-first.webp, <id>-last.webp) и продолжение
       стены влево (<id>-wall.webp). Нет файлов — на первом экране фотографии пары.
       edge — цвет краёв ролика; car — где в нём машина, в процентах ширины кадра;
       line — где линия очистки через равные промежутки от начала до конца, в процентах ширины кадра.
       Числа сняты с самого файла: поменяешь ролик — попроси Claude измерить их заново. */
  photos: [
    {
      id: 'hero-1', label: 'Профиль', edge: '#171B20', light: 0.4, car: [10, 91],
      focus: { desktop: [50, 54], phone: [50, 54] },
      parts: { film: [22, 48], interior: [46, 41], tint: [60, 39] },
    },
    {
      id: 'hero-2', label: 'Три четверти', edge: '#1D2129', light: 0.4, car: [21, 79],
      focus: { desktop: [50, 54], phone: [50, 54] },
      parts: { film: [41, 47], interior: [50, 41], tint: [69, 44] },
      video: { edge: '#15181E', car: [20.6, 77.8], line: [-12, -1.9, 8.4, 18.6, 27.4, 35.8, 46.5, 54.6, 60.3, 65.4, 69.4, 73, 76.2, 78.3, 80, 83.2, 86.2] },
    },
    {
      id: 'hero-3', label: 'Контур', edge: '#0E0E12', light: 1, car: [13, 89],
      focus: { desktop: [51, 44], phone: [51, 44] },
      parts: { interior: [57, 30], tint: [35, 26] },
    },
    {
      id: 'hero-4', label: 'Мастерская', edge: '#25282C', light: 0.2, car: [13, 78],
      focus: { desktop: [46, 53], phone: [46, 53] },
      parts: { film: [61, 46], interior: [45, 38], tint: [27, 41] },
    },
    {
      id: 'compare-1', label: 'Капот и фара', edge: '#1F242B', light: 0.35,
      focus: { desktop: [55, 46], phone: [58, 52] },
      parts: { film: [47, 47], tint: [82, 31] },
    },
    {
      id: 'compare-2', label: 'Борт', edge: '#1F242B', light: 0.6,
      focus: { desktop: [52, 46], phone: [55, 50] },
      parts: { tint: [42, 33] },
    },
  ],

  /* ── ТЕКСТЫ СТРАНИЦЫ ──────────────────────────────────────── */
  texts: {
    heroTitle: 'Tozlu girer,',
    heroTitle2: 'yepyeni çıkar',
    heroText: 'İstanbul’da oto detailing:',
    heroContact: 'Bize yazın',
    servicesTitle: 'Aracınıza özel bakımı seçin',
    servicesText: 'Hizmetleri işaretleyin, toplam hemen hesaplansın. Fiyatlara KDV dahildir.',
    packagesTitle: 'Hazır paketler',
    tabServices: 'Hizmetler',
    compareTitle: 'Işığı aracın üzerinde gezdirin',
    compareText: '',
    before: 'Önce',
    after: 'Sonra',
    menu: 'Menü',
    ready: 'Temizlik',
    readyHint: 'Kaydırın, araç temizlensin',
    totalEmpty: 'Seçim yapılmadı',
    totalEmptyText: 'Bir hizmet veya paket seçin.',
    totalServices: 'Seçilen hizmetlerin toplamı',
    saving: '%{percent} avantaj',
    absorbedCeramic: 'seramiğe dahil',
    absorbedRestore: 'boya düzeltmeye dahil',
    package: 'Paket',
    and: ' + ',
    warrantySuffix: ' garanti',
    motionOn: 'Animasyonları aç',
    requestTitle: 'WhatsApp’a böyle bir talep gelir',
    requestFrom: 'Site talepleri',
    requestHead: 'Yeni talep',
    requestEmpty: 'Henüz boş. Bir hizmet seçin.',
    requestTotal: 'Toplam',
    requestPhone: 'Müşteri telefonu',
    requestPhoneValue: 'burada görünecek',
    requestTime: 'şimdi',
    // Слова заголовков, которые выделяются цветом
    accents: { tool: 'özel bakımı', compare: 'Işığı', quiz: '1 dakikada', final: 'böyle parlasın' },
  },

  /* ── ЭКРАНЫ. Вставки {ceramic.warranty}, {rating}… берутся из списка услуг выше ── */
  screens: {
    rating: { value: '4,9', count: 312, votes: 'Google değerlendirmesi', review: 'Google yorumu' },

    trust: [
      { value: '6.000+', label: 'araca bakım yaptık' },
      { value: '{rating}', label: '{votes}' },
      { value: '2017', label: 'yılından beri İstanbul’da' },
      { value: '{ceramic.warranty}', label: 'seramik kaplama garantisi' },
    ],

    studio: {
      title: 'Atölyemiz ve ustalarımız',
      text: 'Üç araçlık kapalı atölye, 7/24 kamera. Aracınızla kontrolden teslime kadar tek usta ilgilenir.',
      textPhone: 'Aracınızla kontrolden teslime kadar tek usta ilgilenir.',
      photo: 'studio',
      caption: 'Atölyenin girişten görünümü: beton zemin, ışıklar, ürün rafları ve bir sedan',
    },
    masters: [
      { name: 'Hakan Demir', role: 'Pasta cila ve seramik', years: '12 yıl deneyim',
        pride: 'Siyah araçları ayna gibi yapar.', photo: 'service-polish', caption: 'Kaputun makineyle parlatılması' },
      { name: 'Burak Yılmaz', role: 'Araç içi temizlik', years: '7 yıl deneyim',
        pride: 'Açık renk deriyi lekesiz ve kokusuz teslim eder.', photo: 'service-interior', caption: 'Deri koltuğun fırçayla temizlenmesi' },
      { name: 'Serkan Aydın', role: 'PPF ve cam filmi', years: '15 yıl deneyim',
        pride: 'Filmi öyle uygular ki birleşim yeri görünmez.', photo: 'service-tint', caption: 'Cama film uygulanması' },
    ],

    reviews: {
      title: 'Teslim aldılar, gözlerine inanamadılar',
      list: [
        { name: 'Emre K.', car: 'BMW 5 Serisi, lacivert', date: '12 Kasım 2026',
          work: 'Boya düzeltme ve seramik kaplama',
          text: 'Aracı ikinci el aldım, boya otomatik yıkamadan hare içindeydi. Üç gün sonra teslim aldım, hareden eser kalmamıştı. Bir ay geçti, kir hâlâ sade suyla akıp gidiyor.',
          photo: 'review-1', caption: 'Boya düzeltme ve seramik kaplama sonrası lacivert BMW 5 Serisi' },
        { name: 'Zeynep A.', car: 'Geely Monjaro, beyaz', date: '28 Ekim 2026',
          work: 'Ön bölge PPF kaplama',
          text: 'Her gün TEM’deyim, eski aracımın kaputu taş izi içindeydi. Yenisini alır almaz PPF yaptırdım: birleşim yerleri yakından bile görünmüyor, her akşam fotoğraf gönderdiler.',
          photo: 'review-2', caption: 'Kaputu ve tamponu PPF kaplı beyaz Geely Monjaro' },
        { name: 'Murat Y.', car: 'Toyota Land Cruiser 300, siyah', date: '3 Aralık 2026',
          work: 'Detaylı iç temizlik ve yıkama',
          text: 'İki köpeğimiz var, yazlığa da sık gidiyoruz; aracın içi tüy ve kum doluydu. Koltuklar tertemiz oldu, koku da kalmadı. Ertesi gün teslim aldım.',
          photo: 'review-3', caption: 'İç temizlik ve yıkama sonrası siyah Toyota Land Cruiser 300' },
      ],
    },

    process: {
      title: 'Talepten teslime',
      steps: [
        { title: 'Fotoğrafla ön fiyat', text: '09.00–21.00 arası WhatsApp’tan 15 dakikada yanıt veririz.', picture: 'chat' },
        { title: 'Birlikte kontrol', text: 'Her taş izini kayda alırız. Kontrolde verilen fiyat sonradan artmaz.', picture: 'hero-3-dirty' },
        { title: 'Atölyede uygulama', text: 'Her akşam WhatsApp’tan fotoğraf göndeririz.', picture: 'service-polish' },
        { title: 'Teslim', text: 'Boyayı ışık altında ustayla birlikte incelersiniz. Yazılı garanti: seramikte {ceramic.warranty}, PPF’de {film.warranty}.', textPhone: 'Garanti: seramikte {ceramic.warranty}, PPF’de {film.warranty}.', picture: 'hero-4-clean' },
      ],
      chat: {
        title: 'Auto Detailing',
        status: 'çevrimiçi',
        client: 'Merhaba! BMW 5 Serisi için pasta cila ve seramik istiyorum.',
        clientTime: '10:42',
        studio: 'Merhaba! Pasta cila dahil seramik {ceramic.price} başlıyor, {ceramic.duration} sürüyor. Perşembe 10.00 uygun mu?',
        studioTime: '10:51',
      },
      pictures: { 'hero-3-dirty': 'İşlem öncesi kontrol edilen araç', 'service-polish': 'Atölyede kaput parlatma', 'hero-4-clean': 'Aynı araç teslimde' },
    },

    faq: {
      title: 'Sık sorulan sorular',
      text: 'Yanıtı bulamadınız mı? Yazın, 15 dakikada yanıtlayalım.',
      highlight: '15 dakikada yanıtlayalım.',
      button: 'WhatsApp’tan yazın',
      list: [
        { q: 'Seramik kaplama ne kadar dayanır?', a: 'Kullanıma ve bakıma göre değişir. {ceramic.warranty} yazılı garanti veriyor, altı ayda bir kaplamayı ücretsiz kontrol ediyoruz.' },
        { q: 'Kışın pasta cila yapılır mı?', a: 'Evet. Atölye kapalı ve ısıtmalı, araç işlemden önce kurutulur. Pasta cila {polish.duration} sürer.' },
        { q: 'İşlemler ne kadar sürer?', a: 'Yıkama {wash.duration}, iç temizlik {interior.duration}, seramik {ceramic.duration}, PPF {film.duration}. Araç gece kapalı ve kameralı atölyede kalır.' },
        { q: 'Randevu almam gerekir mi?', a: '2–3 gün önceden almanız iyi olur. Yıkama için çoğu zaman aynı gün yer buluruz.' },
        { q: 'Bir kusur fark edersem?', a: 'Aracı ustayla birlikte teslim alırsınız. Kusur varsa hemen ve ücretsiz düzeltiriz.' },
        { q: 'Nasıl ödeyebilirim?', a: 'Nakit, kredi kartı veya havale/EFT ile ödeyebilirsiniz. Faturanızı düzenliyoruz.' },
      ],
    },

    final: {
      title: 'Sizin aracınız da böyle parlasın',
      text: 'Fotoğraf gönderin, 15 dakikada fiyat verelim.',
      photo: 'compare-1-clean',
      telegram: 'WhatsApp’tan yazın',
      address: 'Adres', hours: 'Çalışma saatleri', phone: 'Telefon',
      route: 'Yol tarifi',
      mapTitle: 'Bize nasıl ulaşırsınız?',
    },
    footer: '© 2026',
  },

  /* ── КВИЗ: РАСЧЁТ СТОИМОСТИ ───────────────────────────────── */
  quiz: {
    title: 'Fiyatı 1 dakikada hesaplayın',
    text: 'Net fiyatı fotoğrafa bakarak veya kontrolden sonra söyleriz.',
    dialogTitle: 'Fiyat hesaplama',
    progress: '{n}/{total}',
    progressSpoken: 'Adım {n} / {total}',
    left: ['son adım', '{left} adım kaldı', '{left} adım kaldı'],
    next: 'Devam',
    back: 'Geri',
    sum: 'Seçilen',

    carQuestion: 'Aracınız hangisi?',
    classes: { sedan: 'Sedan veya hatchback', crossover: 'Crossover', suv: 'SUV veya minivan' },

    workQuestion: 'Ne yaptırmak istiyorsunuz?',
    packagesLabel: 'Hazır paketler',
    servicesLabel: 'Tek tek hizmetler',
    absorbed: { ceramic: 'seramiğe dahil', restore: 'boya düzeltmeye dahil' },
    consult: 'Emin değilim, danışmak istiyorum',
    workError: 'En az bir hizmet seçin veya “Emin değilim” seçeneğini işaretleyin.',

    priceFor: '{class} için:',
    classFor: { sedan: 'Sedan', crossover: 'Crossover', suv: 'SUV' },
    priceNote: 'Yaklaşık fiyattır, KDV dahildir. Net fiyatı usta, fotoğrafa bakarak veya kontrolden sonra söyler.',
    consultTitle: 'Fiyatı usta söyler',
    consultText: 'Fiyat aracın durumuna göre değişir. Usta fotoğrafa bakıp size uygun seçenekleri sunar.',
    photos: 'Araç fotoğrafı ekleyin',
    photosHint: 'En fazla {max} dosya.',
    photosMax: 5,
    photosRemove: 'Fotoğrafı kaldır',
    photosFull: 'En fazla {max} fotoğraf ekleyebilirsiniz.',
    phone: 'Telefon',
    phoneHint: 'Size bu numaradan ulaşırız',
    phoneEmpty: 'Telefon numaranızı yazın, size bu numaradan ulaşalım.',
    phoneShort: 'Numarayı kontrol edin: +90’dan sonra 10 hane olmalı.',
    phoneMobile: 'WhatsApp için 5 ile başlayan cep telefonu numaranızı yazın.',
    phoneForeign: 'Türkiye numarası girin: +90 ve 10 hane.',
    reply: 'Size nasıl ulaşalım?',
    replies: [
      { id: 'whatsapp', label: 'WhatsApp', message: 'WhatsApp’tan' },
      { id: 'call', label: 'Telefonla arayın', message: 'Telefonla' },
    ],
    consent: 'KVKK Aydınlatma Metni’ni okudum ve anladım',
    consentError: 'Devam etmek için aydınlatma metnini okuduğunuzu işaretleyin.',
    sendError: 'Talep gönderilemedi: bağlantı kesildi. Tekrar deneyin, numaranız formda duruyor.',
    demo: 'Bu bir demo: telefon ve fotoğraflar hiçbir yere gönderilmez ve kaydedilmez.',
    submit: 'Net fiyat al',
    sending: 'Gönderiliyor…',

    thanksTitle: 'Talebiniz alındı',
    thanks: '09.00–21.00 arası 15 dakika içinde dönüş yaparız.',
    thanksPhoto: 'Aracın fotoğrafını WhatsApp’tan gönderin, fiyat daha net olsun.',
    exampleTitle: 'İşletmenize WhatsApp’tan böyle bir mesaj gelir',
    again: 'Yeniden hesapla',

    messageFrom: 'Site talepleri',
    messageHead: 'Yeni talep',
    messageCar: 'Araç',
    messageWork: 'İşlem',
    messageConsult: 'danışmak istiyor',
    messagePhotos: 'Fotoğraf',
    messagePhotosCount: '{n} adet',
    messagePrice: 'Yaklaşık fiyat',
    messageNoPrice: 'usta söyleyecek',
    messagePhone: 'Telefon',
    messageReply: 'Dönüş',
  },

  /* ── ОБЩИЕ ПОДПИСИ И ОКНА ───────────────────────────────── */
  messages: {
    nav: { services: 'Hizmetler ve fiyatlar', compare: 'Önce / Sonra', studio: 'Ustalar', reviews: 'Yorumlar', process: 'Nasıl çalışıyoruz', faq: 'Sorular' },
    quoteButton: 'Hesapla',
    messengerButton: 'WhatsApp’tan yazın',
    classLabel: 'Araç sınıfı',
    tabsLabel: 'Hizmetler veya paketler',
    compareLabel: 'Önce ve sonra arasındaki sınır',
    demoNote: 'Bu bir demo projedir. Sitedeki tüm bilgiler kurgudur.',
    close: 'Pencereyi kapat',
    wantButton: 'Böyle bir site istiyorum',

    contact: {
      title: 'Bu bir demo site',
      text: 'Burada işletmenizin iletişim bilgileri olacak: WhatsApp, telefon ve Instagram.',
      note: 'Buton, siteyi hazırlayan kişiyle WhatsApp sohbeti açar.',
    },
    policy: {
      link: 'KVKK Aydınlatma Metni',
      title: 'KVKK Aydınlatma Metni',
      text: 'Bu bir demo site: telefon ve fotoğraflar hiçbir yere gönderilmez ve kaydedilmez.',
      note: 'Gerçek sitede burada işletmenizin aydınlatma metni yer alır: hangi verilerin hangi amaçla işlendiği, kimlere aktarıldığı ve müşterinin hakları.',
    },
    quote: {
      title: 'Fiyat hesaplama', setTitle: 'Seçiminiz', packageTitle: 'Paket', duration: 'Süre', warranty: 'Garanti',
      includes: 'Dahil', saving: 'Avantaj', savingValue: 'ayrı ayrı fiyatlara göre %{percent}', absorbed: 'dahil',
      note: 'Bu bir demo. Gerçek sitede burada tam hesaplama ve WhatsApp’a talep olacak.',
    },
  },
};
