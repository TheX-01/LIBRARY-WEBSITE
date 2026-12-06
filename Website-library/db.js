// 1. Kitap Kataloğu (Burada yaptığın her değişiklik sayfayı yenileyince ANINDA görünür)
const varsayilanKitaplar = [
  { id: 1, baslik: "Simyacı", yazar: "Paulo Coelho", tur: "Felsefi Roman", yayinevi: "Can Yayınları", yil: 1988, sayfa: 188, isbn: "978-975-07-2643-9", raf: "Salon A - Raf 1", resim: "images/1.jpg", ozet: "Endülüslü çoban Santiago'nun Mısır Piramitleri'nin eteklerinde hazinesini arama yolculuğu." },
  { id: 2, baslik: "Dune", yazar: "Frank Herbert", tur: "Bilim Kurgu", yayinevi: "İthaki Yayınları", yil: 1965, sayfa: 712, isbn: "978-605-375-479-4", raf: "Salon B - Raf 4", resim: "images/2.jpg", ozet: "Çöl gezegeni Arrakis ve Paul Atreides'in epik iktidar mücadelesi." },
  { id: 3, baslik: "1984", yazar: "George Orwell", tur: "Distopya", yayinevi: "Can Yayınları", yil: 1949, sayfa: 352, isbn: "978-975-07-1853-3", raf: "Salon A - Raf 2", resim: "images/3.jpg", ozet: "Büyük Birader'in gözetimi altındaki totaliter bir dünya düzeni." },
  { id: 4, baslik: "Suç ve Ceza", yazar: "Fyodor Dostoyevski", tur: "Klasik", yayinevi: "İletişim Yayınları", yil: 1866, sayfa: 687, isbn: "978-975-05-0097-8", raf: "Salon C - Raf 1", resim: "images/4.jpg", ozet: "Raskolnikov'un vicdan azabı ve ahlaki sorgulamaları." },
  { id: 5, baslik: "Kürk Mantolu Madonna", yazar: "Sabahattin Ali", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 1943, sayfa: 160, isbn: "978-975-363-802-9", raf: "Salon A - Raf 3", resim: "images/5.jpg", ozet: "Raif Efendi ve Maria Puder'in unutulmaz ve hüzünlü aşk hikayesi." },
  { id: 6, baslik: "Tutunamayanlar", yazar: "Oğuz Atay", tur: "Türk Edebiyatı", yayinevi: "İletişim Yayınları", yil: 1972, sayfa: 724, isbn: "978-975-470-011-4", raf: "Salon A - Raf 5", resim: "images/6.jpg", ozet: "Selim Işık'ın intiharını araştıran Turgut Özben'in içsel hesaplaşması." },
  { id: 7, baslik: "Yabancı", yazar: "Albert Camus", tur: "Felsefi Roman", yayinevi: "Can Yayınları", yil: 1942, sayfa: 112, isbn: "978-975-07-3887-6", raf: "Salon A - Raf 4", resim: "images/7.jpg", ozet: "Hayata karşı kayıtsız Meursault'nun absürt dünyası." },
  { id: 8, baslik: "Dönüşüm", yazar: "Franz Kafka", tur: "Modern Klasik", yayinevi: "İş Bankası Kültür", yil: 1915, sayfa: 104, isbn: "978-994-488-662-8", raf: "Salon A - Raf 2", resim: "images/8.jpg", ozet: "Gregor Samsa'nın bir sabah böceğe dönüşmesiyle başlayan yabancılaşma." },
  { id: 9, baslik: "Sefiller", yazar: "Victor Hugo", tur: "Klasik", yayinevi: "İş Bankası Kültür", yil: 1862, sayfa: 1724, isbn: "978-994-488-924-7", raf: "Salon C - Raf 3", resim: "images/9.jpg", ozet: "Jean Valjean'ın adalet, merhamet ve kurtuluş arayışı." },
  { id: 10, baslik: "Satranç", yazar: "Stefan Zweig", tur: "Modern Klasik", yayinevi: "İş Bankası Kültür", yil: 1942, sayfa: 88, isbn: "978-605-360-611-6", raf: "Salon A - Raf 1", resim: "images/10.jpg", ozet: "Hücre hapsinde satrançla aklını korumaya çalışan Dr. B'nin dramı." },
  { id: 11, baslik: "Körlük", yazar: "José Saramago", tur: "Distopya", yayinevi: "Kırmızı Kedi", yil: 1995, sayfa: 336, isbn: "978-605-298-052-1", raf: "Salon B - Raf 2", resim: "images/11.jpg", ozet: "Bilinmeyen bir salgınla herkesin kör olduğu bir toplumun çöküşü." },
  { id: 12, baslik: "Hayvan Çiftliği", yazar: "George Orwell", tur: "Alegori", yayinevi: "Can Yayınları", yil: 1945, sayfa: 152, isbn: "978-975-07-1938-7", raf: "Salon A - Raf 2", resim: "images/12.jpg", ozet: "İnsan sömürüsüne başkaldıran çiftlik hayvanlarının hicvi." },
  { id: 13, baslik: "Yüzyıllık Yalnızlık", yazar: "Gabriel García Márquez", tur: "Büyülü Gerçekçilik", yayinevi: "Can Yayınları", yil: 1967, sayfa: 464, isbn: "978-975-07-1932-5", raf: "Salon C - Raf 2", resim: "images/13.jpg", ozet: "Buendía ailesinin ve hayali Macondo kasabasının yedi nesillik tarihi." },
  { id: 14, baslik: "Saatleri Ayarlama Enstitüsü", yazar: "Ahmet Hamdi Tanpınar", tur: "Türk Edebiyatı", yayinevi: "Dergâh Yayınları", yil: 1961, sayfa: 382, isbn: "978-975-995-584-7", raf: "Salon A - Raf 5", resim: "images/14.jpg", ozet: "Doğu ile Batı arasında bocalayan modern Türk toplumunun ironisi." },
  { id: 15, baslik: "Küçük Prens", yazar: "Antoine de Saint-Exupéry", tur: "Fabl", yayinevi: "Can Yayınları", yil: 1943, sayfa: 112, isbn: "978-975-07-2487-9", raf: "Salon A - Raf 1", resim: "images/15.jpg", ozet: "Bir çocuğun gözünden yetişkinler dünyasının ve sevginin anlamı." },
  { id: 16, baslik: "Fahrenheit 451", yazar: "Ray Bradbury", tur: "Bilim Kurgu", yayinevi: "İthaki Yayınları", yil: 1953, sayfa: 208, isbn: "978-605-375-781-8", raf: "Salon B - Raf 3", resim: "images/16.jpg", ozet: "Kitapların yakıldığı, düşünmenin yasaklandığı distopik bir gelecek." },
  { id: 17, baslik: "Cesur Yeni Dünya", yazar: "Aldous Huxley", tur: "Distopya", yayinevi: "İthaki Yayınları", yil: 1932, sayfa: 272, isbn: "978-975-6902-16-5", raf: "Salon B - Raf 2", resim: "images/17.jpg", ozet: "Teknolojik ve genetik olarak standartlaştırılmış duygusuz bir dünya." },
  { id: 18, baslik: "Bülbülü Öldürmek", yazar: "Harper Lee", tur: "Klasik", yayinevi: "Epsilon", yil: 1960, sayfa: 360, isbn: "978-975-331-508-1", raf: "Salon C - Raf 4", resim: "images/18.jpg", ozet: "Amerika'nın güneyinde ırkçılık, ön yargı ve adalet mücadelesi." },
  { id: 19, baslik: "İnce Memed", yazar: "Yaşar Kemal", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 1955, sayfa: 436, isbn: "978-975-08-0714-5", raf: "Salon A - Raf 4", resim: "images/19.jpg", ozet: "Toroslar'da Abdi Ağa'nın zulmüne başkaldıran bir efsane." },
  { id: 20, baslik: "Aylak Adam", yazar: "Yusuf Atılgan", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 1959, sayfa: 156, isbn: "978-975-363-784-8", raf: "Salon A - Raf 3", resim: "images/20.jpg", ozet: "C.'nin kalabalıklar içinde gerçek sevgiyi ve kendini arayışı." },
  { id: 21, baslik: "Savaş ve Barış", yazar: "Lev Tolstoy", tur: "Klasik", yayinevi: "İletişim Yayınları", yil: 1869, sayfa: 1800, isbn: "978-975-05-1808-9", raf: "Salon C - Raf 5", resim: "images/21.jpg", ozet: "Napolyon istilası döneminde Rus aristokrasisinin destansı öyküsü." },
  { id: 22, baslik: "Anna Karenina", yazar: "Lev Tolstoy", tur: "Klasik", yayinevi: "İş Bankası Kültür", yil: 1877, sayfa: 1072, isbn: "978-994-488-828-8", raf: "Salon C - Raf 5", resim: "images/22.jpg", ozet: "Toplum baskısı ve tutkulu aşkın trajik sonuçları." },
  { id: 23, baslik: "Karamazov Kardeşler", yazar: "Fyodor Dostoyevski", tur: "Klasik", yayinevi: "İletişim Yayınları", yil: 1880, sayfa: 1024, isbn: "978-975-05-0145-6", raf: "Salon C - Raf 1", resim: "images/23.jpg", ozet: "Bir baba cinayeti etrafında inanç, ahlak ve şüphe savaşı." },
  { id: 24, baslik: "Vakıf", yazar: "Isaac Asimov", tur: "Bilim Kurgu", yayinevi: "İthaki Yayınları", yil: 1951, sayfa: 280, isbn: "978-605-375-731-3", raf: "Salon B - Raf 4", resim: "images/24.jpg", ozet: "Galaktik İmparatorluğun çöküşünü öngören psikotarih bilimi." },
  { id: 25, baslik: "Otostopçunun Galaksi Rehberi", yazar: "Douglas Adams", tur: "Bilim Kurgu", yayinevi: "Alfa Yayınları", yil: 1979, sayfa: 248, isbn: "978-605-171-512-4", raf: "Salon B - Raf 3", resim: "images/25.jpg", ozet: "Dünya yok edilmeden hemen önce başlayan kozmik bir mizah yolculuğu." },
  { id: 26, baslik: "Çavdar Tarlasında Çocuklar", yazar: "J.D. Salinger", tur: "Modern Klasik", yayinevi: "YKY", yil: 1951, sayfa: 198, isbn: "978-975-363-636-0", raf: "Salon C - Raf 2", resim: "images/26.jpg", ozet: "Holden Caulfield'ın sahte yetişkin dünyasına duyduğu isyan." },
  { id: 27, baslik: "Büyük Gatsby", yazar: "F. Scott Fitzgerald", tur: "Modern Klasik", yayinevi: "İş Bankası Kültür", yil: 1925, sayfa: 176, isbn: "978-605-360-607-9", raf: "Salon C - Raf 3", resim: "images/27.jpg", ozet: "Caz Çağı'nın ışıltısı ardındaki hayal kırıklığı ve saplantılı aşk." },
  { id: 28, baslik: "Puslu Kıtalar Atlası", yazar: "İhsan Oktay Anar", tur: "Tarihi Kurgu", yayinevi: "İletişim Yayınları", yil: 1995, sayfa: 238, isbn: "978-975-470-472-3", raf: "Salon A - Raf 6", resim: "images/28.jpg", ozet: "17. yüzyıl İstanbul'unda felsefe, düş ve gerçekliğin macerası." },
  { id: 29, baslik: "Beyaz Kale", yazar: "Orhan Pamuk", tur: "Tarihi Kurgu", yayinevi: "YKY", yil: 1985, sayfa: 192, isbn: "978-975-08-2577-4", raf: "Salon A - Raf 6", resim: "images/29.jpg", ozet: "Venedikli bir köle ile Osmanlı hocası arasındaki kimlik oyunu." },
  { id: 30, baslik: "Masumiyet Müzesi", yazar: "Orhan Pamuk", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 2008, sayfa: 592, isbn: "978-975-08-1492-1", raf: "Salon A - Raf 6", resim: "images/30.jpg", ozet: "Kemal'in Füsun'a duyduğu saplantılı aşk ve anılar koleksiyonu." },
  { id: 31, baslik: "Kırmızı Pazartesi", yazar: "Gabriel García Márquez", tur: "Modern Klasik", yayinevi: "Can Yayınları", yil: 1981, sayfa: 112, isbn: "978-975-07-2157-1", raf: "Salon C - Raf 2", resim: "images/31.jpg", ozet: "Herkesin işleneceğini bildiği ama kimsenin engellemediği bir cinayet." },
  { id: 32, baslik: "Gülün Adı", yazar: "Umberto Eco", tur: "Tarihi Kurgu", yayinevi: "Can Yayınları", yil: 1980, sayfa: 704, isbn: "978-975-07-3890-6", raf: "Salon C - Raf 4", resim: "images/32.jpg", ozet: "Orta Çağ manastırında kütüphaneyi saran gizemli ölümler." },
  { id: 33, baslik: "Germinal", yazar: "Émile Zola", tur: "Natüralizm", yayinevi: "Can Yayınları", yil: 1885, sayfa: 592, isbn: "978-975-07-1601-0", raf: "Salon C - Raf 3", resim: "images/33.jpg", ozet: "Maden işçilerinin sefalet karşısındaki büyük grevi ve direnişi." },
  { id: 34, baslik: "Günün Kalanları", yazar: "Kazuo Ishiguro", tur: "Modern Klasik", yayinevi: "YKY", yil: 1989, sayfa: 208, isbn: "978-975-08-3605-3", raf: "Salon C - Raf 4", resim: "images/34.jpg", ozet: "Bir İngiliz uşağın görev bilinci arkasında kaçırdığı hayatı." },
  { id: 35, baslik: "Martı Jonathan Livingston", yazar: "Richard Bach", tur: "Kişisel Gelişim", yayinevi: "Epsilon", yil: 1970, sayfa: 152, isbn: "978-975-331-155-7", raf: "Salon A - Raf 1", resim: "images/35.jpg", ozet: "Sürünün sınırlarını aşarak uçmanın mükemmelliğini arayan bir martı." },
  { id: 36, baslik: "Bir İdam Mahkûmunun Son Günü", yazar: "Victor Hugo", tur: "Klasik", yayinevi: "İş Bankası Kültür", yil: 1829, sayfa: 136, isbn: "978-605-360-845-5", raf: "Salon C - Raf 3", resim: "images/36.jpg", ozet: "İdam cezasına karşı çarpıcı ve psikolojik bir başkaldırı mektubu." },
  { id: 37, baslik: "Koku", yazar: "Patrick Süskind", tur: "Modern Klasik", yayinevi: "Can Yayınları", yil: 1985, sayfa: 264, isbn: "978-975-07-3932-3", raf: "Salon C - Raf 2", resim: "images/37.jpg", ozet: "Olağanüstü koku alma duyusuyla kusursuz kokuyu arayan bir katil." },
  { id: 38, baslik: "Mai ve Siyah", yazar: "Halid Ziya Uşaklıgil", tur: "Türk Edebiyatı", yayinevi: "Özgür Yayınları", yil: 1897, sayfa: 420, isbn: "978-975-447-068-0", raf: "Salon A - Raf 4", resim: "images/38.jpg", ozet: "Ahmet Cemil'in mavi hayallerle başlayıp siyah gerçeklerle biten yaşamı." },
  { id: 39, baslik: "Eylül", yazar: "Mehmet Rauf", tur: "Türk Edebiyatı", yayinevi: "İş Bankası Kültür", yil: 1901, sayfa: 312, isbn: "978-994-488-847-9", raf: "Salon A - Raf 4", resim: "images/39.jpg", ozet: "Türk edebiyatının ilk psikolojik romanı sayılan yasak aşk hikayesi." },
  { id: 40, baslik: "Sineklerin Tanrısı", yazar: "William Golding", tur: "Alegori", yayinevi: "İş Bankası Kültür", yil: 1954, sayfa: 262, isbn: "978-975-458-812-5", raf: "Salon B - Raf 1", resim: "images/40.jpg", ozet: "Issız adada mahsur kalan çocukların vahşete sürüklenişi." },
  { id: 41, baslik: "Felsefenin Kısa Tarihi", yazar: "Nigel Warburton", tur: "Felsefe", yayinevi: "Alfa Yayınları", yil: 2011, sayfa: 304, isbn: "978-605-106-444-4", raf: "Salon D - Raf 1", resim: "images/41.jpg", ozet: "Sokrates'ten günümüze batı düşünce dünyasının akıcı rehberi." },
  { id: 42, baslik: "Sapiens: İnsan Türünün Kısa Bir Tarihi", yazar: "Yuval Noah Harari", tur: "Popüler Bilim", yayinevi: "Kolektif Kitap", yil: 2011, sayfa: 412, isbn: "978-605-502-911-1", raf: "Salon D - Raf 2", resim: "images/42.jpg", ozet: "Taş devrinden günümüze insanın biyolojik ve kültürel serüveni." },
  { id: 43, baslik: "Homo Deus: Yarının Kısa Bir Tarihi", yazar: "Yuval Noah Harari", tur: "Popüler Bilim", yayinevi: "Kolektif Kitap", yil: 2015, sayfa: 456, isbn: "978-605-502-961-6", raf: "Salon D - Raf 2", resim: "images/43.jpg", ozet: "Yapay zeka, genetik mühendislik ve insanın geleceği üzerine öngörüler." },
  { id: 44, baslik: "Kozmos", yazar: "Carl Sagan", tur: "Popüler Bilim", yayinevi: "Altın Kitaplar", yil: 1980, sayfa: 384, isbn: "978-975-21-0027-5", raf: "Salon D - Raf 3", resim: "images/44.jpg", ozet: "Evrenin derinlikleri, bilimin doğuşu ve yıldızların hikayesi." },
  { id: 45, baslik: "Semerkant", yazar: "Amin Maalouf", tur: "Tarihi Kurgu", yayinevi: "YKY", yil: 1988, sayfa: 318, isbn: "978-975-08-0028-3", raf: "Salon A - Raf 6", resim: "images/45.jpg", ozet: "Ömer Hayyam'ın elyazması rubailerinin Doğu'dan Batı'ya macerası." },
  { id: 46, baslik: "Doğu'nun Limanları", yazar: "Amin Maalouf", tur: "Tarihi Kurgu", yayinevi: "YKY", yil: 1996, sayfa: 200, isbn: "978-975-363-549-3", raf: "Salon A - Raf 6", resim: "images/46.jpg", ozet: "Levanten kültürünün son izleri ve parçalanan hayatlar." },
  { id: 47, baslik: "Yabancılaşma", yazar: "Erich Fromm", tur: "Psikoloji", yayinevi: "Say Yayınları", yil: 1955, sayfa: 240, isbn: "978-975-468-231-1", raf: "Salon D - Raf 1", resim: "images/47.jpg", ozet: "Modern insanın toplumsal mekanizma karşısında kendine yabancılaşması." },
  { id: 48, baslik: "Sevme Sanatı", yazar: "Erich Fromm", tur: "Psikoloji", yayinevi: "Say Yayınları", yil: 1956, sayfa: 152, isbn: "978-975-468-028-7", raf: "Salon D - Raf 1", resim: "images/48.jpg", ozet: "Sevginin bir duygu değil, emek ve öğrenilen bir sanat olduğu tezi." },
  { id: 49, baslik: "İnsanın Anlam Arayışı", yazar: "Viktor E. Frankl", tur: "Psikoloji", yayinevi: "Okuyan Us", yil: 1946, sayfa: 172, isbn: "978-605-405-400-8", raf: "Salon D - Raf 1", resim: "images/49.jpg", ozet: "Toplama kamplarındaki zorluklara göğüs geren insanın anlam bulma gücü." },
  { id: 50, baslik: "Körleşme", yazar: "Elias Canetti", tur: "Modern Klasik", yayinevi: "Payel Yayınları", yil: 1935, sayfa: 560, isbn: "978-975-388-027-5", raf: "Salon C - Raf 1", resim: "images/50.jpg", ozet: "Kitapları dışında her şeye körleşen bir sinologun trajikomik sonu." }
];

const LOAN_KEY = "kutuphane_aktif_oduncler";

// Ödünç listesini getirir
function oduncleriGetir() {
  try {
    const kayitlar = JSON.parse(localStorage.getItem(LOAN_KEY));
    return Array.isArray(kayitlar) ? kayitlar : [];
  } catch (e) {
    return []; // Bozuk veri sayfaları çökertmesin
  }
}

// Henüz iade edilmemiş ödünç kayıtları
function aktifOduncler() {
  return oduncleriGetir().filter(o => !o.iadeTarihi);
}

// Kitap listesini CANLI oluşturur (Durumu ödünç tablosuna göre anlık hesaplar)
function kitaplariGetir() {
  const aktif = aktifOduncler();

  return varsayilanKitaplar.map(k => {
    const odunc = aktif.find(o => o.kitapId === k.id);
    return {
      ...k,
      resim: k.resim || `images/${k.id}.jpg`,
      durum: odunc ? "borrowed" : "available",
      teslimTarihi: odunc && odunc.teslimTarihi
    };
  });
}

function kitapGetirById(id) {
  const kitaplar = kitaplariGetir();
  return kitaplar.find(k => k.id === parseInt(id));
}

// Ödünç Ver
function oduncKaydet(kayit) {
  const kayitlar = oduncleriGetir();
  kayitlar.unshift(kayit);
  localStorage.setItem(LOAN_KEY, JSON.stringify(kayitlar));
}

// İade Et (Kayıt silinmez, iade tarihi yazılır; geçmiş korunur, kitap otomatik olarak available olur)
function kitabiIadeEt(islemId) {
  const kayitlar = oduncleriGetir().map(k => k.id === islemId ? { ...k, iadeTarihi: formatTarih(new Date()) } : k);
  localStorage.setItem(LOAN_KEY, JSON.stringify(kayitlar));
}

// Tarih <-> "gg.aa.yyyy" metni dönüşümleri
function formatTarih(d) {
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth()+1).padStart(2, '0')}.${d.getFullYear()}`;
}

function tarihCoz(metin) {
  const [gun, ay, yil] = metin.split('.');
  return new Date(yil, ay - 1, gun);
}

// --- Arama ve Görselli Canlı Sonuç Sistemi ---

const TR_KARAKTER_HARITASI = {
  'İ': 'i', 'I': 'i', 'ı': 'i',
  'Ş': 's', 'ş': 's',
  'Ğ': 'g', 'ğ': 'g',
  'Ü': 'u', 'ü': 'u',
  'Ö': 'o', 'ö': 'o',
  'Ç': 'c', 'ç': 'c',
  'Â': 'a', 'â': 'a', 'Á': 'a', 'á': 'a',
  'Î': 'i', 'î': 'i', 'Í': 'i', 'í': 'i',
  'Û': 'u', 'û': 'u',
  'É': 'e', 'é': 'e', 'Ê': 'e', 'ê': 'e'
};

function escapeHtml(metin) {
  return String(metin ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Türkçe karakter duyarsız ve birebir aynı uzunlukta normalizasyon
function normalizeMetin(metin) {
  const str = String(metin ?? '');
  let sonuc = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (TR_KARAKTER_HARITASI[ch]) {
      sonuc += TR_KARAKTER_HARITASI[ch];
    } else {
      const kod = ch.charCodeAt(0);
      sonuc += (kod >= 65 && kod <= 90) ? String.fromCharCode(kod + 32) : ch;
    }
  }
  return sonuc;
}

// Eşleşen metin parçasını vurgular
function vurgulaMetin(metin, sorgu) {
  const kaynak = String(metin ?? '');
  const aranan = String(sorgu ?? '').trim();
  if (!aranan) return escapeHtml(kaynak);

  const idx = normalizeMetin(kaynak).indexOf(normalizeMetin(aranan));
  if (idx === -1) return escapeHtml(kaynak);

  const oncesi = escapeHtml(kaynak.slice(0, idx));
  const eslesen = escapeHtml(kaynak.slice(idx, idx + aranan.length));
  const sonrasi = escapeHtml(kaynak.slice(idx + aranan.length));
  return `${oncesi}<mark class="search-highlight">${eslesen}</mark>${sonrasi}`;
}

// Kitapları başlık, yazar, tür, yayınevi, ISBN ve rafa göre arar ve alaka düzeyine göre sıralar
function kitaplariAra(sorgu) {
  const tumKitaplar = kitaplariGetir();
  const temizSorgu = String(sorgu ?? '').trim();
  if (!temizSorgu) return tumKitaplar;

  const q = normalizeMetin(temizSorgu);
  const eslesenler = [];

  tumKitaplar.forEach(k => {
    const baslik = normalizeMetin(k.baslik);
    const yazar = normalizeMetin(k.yazar);
    const tur = normalizeMetin(k.tur);
    const yayinevi = normalizeMetin(k.yayinevi);
    const isbn = normalizeMetin(k.isbn);
    const raf = normalizeMetin(k.raf);

    let skor = 0;
    if (baslik.startsWith(q)) skor = 5;
    else if (baslik.includes(q)) skor = 4;
    else if (yazar.startsWith(q)) skor = 3;
    else if (yazar.includes(q)) skor = 2;
    else if (tur.includes(q) || yayinevi.includes(q) || isbn.includes(q) || raf.includes(q)) skor = 1;

    if (skor > 0) {
      eslesenler.push({ kitap: k, skor });
    }
  });

  eslesenler.sort((a, b) => b.skor - a.skor || a.kitap.id - b.kitap.id);
  return eslesenler.map(item => item.kitap);
}

let genelAramaKuruldu = false;

function genelAramayiBaslat(ayarlar = {}) {
  if (genelAramaKuruldu && !ayarlar.onFilterChange) return;
  const kutu = document.getElementById('aramaKutusu');
  const input = document.getElementById('genelAramaInput');
  const dropdown = document.getElementById('aramaSonuclari');
  const temizleBtn = document.getElementById('aramaTemizleBtn');

  if (!kutu || !input || !dropdown) return;
  genelAramaKuruldu = true;

  if (typeof ayarlar.onFilterChange === 'function') {
    kutu._onFilterChange = ayarlar.onFilterChange;
  }

  let aktifIndex = -1;

  function dropdownKapat() {
    dropdown.classList.remove('open');
    aktifIndex = -1;
  }

  function aktifSecimiGuncelle() {
    const ogeler = dropdown.querySelectorAll('.search-result-item');
    ogeler.forEach((el, idx) => {
      if (idx === aktifIndex) {
        el.classList.add('active');
        el.scrollIntoView({ block: 'nearest' });
      } else {
        el.classList.remove('active');
      }
    });
  }

  function sonuclariCiz(hamSorgu) {
    const temizSorgu = String(hamSorgu ?? '').trim();
    const tumKitaplar = kitaplariGetir();
    const aramaVar = temizSorgu.length > 0;
    const sonuclar = aramaVar ? kitaplariAra(temizSorgu) : tumKitaplar.slice(0, 6);
    const gosterilecekler = sonuclar.slice(0, 20);

    aktifIndex = -1;

    if (aramaVar && sonuclar.length === 0) {
      dropdown.innerHTML = `
        <div class="search-empty-state">
          <div class="search-empty-icon">🔎</div>
          <p><strong>"${escapeHtml(temizSorgu)}"</strong> ile eşleşen kitap bulunamadı.</p>
          <span>Farklı bir kitap adı, yazar veya tür deneyebilirsiniz.</span>
        </div>
      `;
      dropdown.classList.add('open');
      return;
    }

    const baslikMetni = aramaVar ? '🔍 Arama Sonuçları' : '✨ Öne Çıkan Eserler';
    const sayacMetni = aramaVar ? `${sonuclar.length} sonuç` : `${tumKitaplar.length} kitap`;

    const listeHtml = gosterilecekler.map(k => `
      <a href="detay.html?id=${k.id}" class="search-result-item" role="option">
        <div class="search-item-thumb">
          <img
            src="${escapeHtml(k.resim)}"
            alt="${escapeHtml(k.baslik)}"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          >
          <span class="search-thumb-fallback" style="display:none;">📖</span>
        </div>
        <div class="search-item-info">
          <h4>${vurgulaMetin(k.baslik, temizSorgu)}</h4>
          <p class="search-item-sub">
            <span>${vurgulaMetin(k.yazar, temizSorgu)}</span>
            <span class="search-dot">·</span>
            <span class="search-item-genre">${vurgulaMetin(k.tur, temizSorgu)}</span>
          </p>
          <span class="search-item-meta">📍 ${escapeHtml(k.raf)}</span>
        </div>
        <span class="search-status-pill ${k.durum}">
          ${k.durum === 'available' ? 'Mevcut' : 'Ödünçte'}
        </span>
      </a>
    `).join('');

    let altBilgiHtml = '';
    if (aramaVar) {
      if (typeof kutu._onFilterChange === 'function') {
        altBilgiHtml = `
          <div class="search-dropdown-footer">
            <button type="button" class="search-footer-action" id="katalogdaInceleBtn">
              Katalogda ${sonuclar.length} kitabı görüntüle ↵
            </button>
          </div>
        `;
      } else {
        altBilgiHtml = `
          <div class="search-dropdown-footer">
            <a href="index.html?q=${encodeURIComponent(temizSorgu)}" class="search-footer-action">
              Tüm sonuçları katalogda gör (${sonuclar.length}) →
            </a>
          </div>
        `;
      }
    } else {
      altBilgiHtml = `
        <div class="search-dropdown-footer search-footer-muted">
          Kitap adı, yazar, tür veya ISBN yazarak ${tumKitaplar.length} eser içinde arayabilirsiniz.
        </div>
      `;
    }

    dropdown.innerHTML = `
      <div class="search-dropdown-header">
        <span>${baslikMetni}</span>
        <span class="search-count">${sayacMetni}</span>
      </div>
      <div class="search-results-list">
        ${listeHtml}
      </div>
      ${altBilgiHtml}
    `;

    const inceleBtn = document.getElementById('katalogdaInceleBtn');
    if (inceleBtn) {
      inceleBtn.addEventListener('click', () => {
        dropdownKapat();
        input.blur();
      });
    }

    dropdown.classList.add('open');
  }

  function degerDegisti(dropdownAc = true) {
    const deger = input.value;
    if (temizleBtn) {
      temizleBtn.style.display = deger.length > 0 ? 'flex' : 'none';
    }
    if (typeof kutu._onFilterChange === 'function') {
      kutu._onFilterChange(kitaplariAra(deger), deger.trim());
    }
    if (dropdownAc) {
      sonuclariCiz(deger);
    }
  }

  // Olay dinleyicilerinin tekrardan eklenmesini önlemek için tek sefer bağla
  if (!kutu.dataset.bound) {
    kutu.dataset.bound = 'true';

    input.addEventListener('focus', () => {
      sonuclariCiz(input.value);
    });

    input.addEventListener('input', () => {
      degerDegisti(true);
    });

    input.addEventListener('keydown', (e) => {
      const ogeler = dropdown.querySelectorAll('.search-result-item');
      if (e.key === 'ArrowDown') {
        if (!dropdown.classList.contains('open')) {
          sonuclariCiz(input.value);
          return;
        }
        if (ogeler.length > 0) {
          e.preventDefault();
          aktifIndex = (aktifIndex + 1) % ogeler.length;
          aktifSecimiGuncelle();
        }
      } else if (e.key === 'ArrowUp') {
        if (ogeler.length > 0 && dropdown.classList.contains('open')) {
          e.preventDefault();
          aktifIndex = (aktifIndex - 1 + ogeler.length) % ogeler.length;
          aktifSecimiGuncelle();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (aktifIndex >= 0 && ogeler[aktifIndex]) {
          window.location.href = ogeler[aktifIndex].getAttribute('href');
        } else if (input.value.trim().length > 0) {
          if (typeof kutu._onFilterChange === 'function') {
            dropdownKapat();
            input.blur();
          } else {
            window.location.href = `index.html?q=${encodeURIComponent(input.value.trim())}`;
          }
        }
      } else if (e.key === 'Escape') {
        dropdownKapat();
        input.blur();
      }
    });

    if (temizleBtn) {
      temizleBtn.addEventListener('click', () => {
        input.value = '';
        temizleBtn.style.display = 'none';
        if (typeof kutu._onFilterChange === 'function') {
          kutu._onFilterChange(kitaplariGetir(), '');
        }
        sonuclariCiz('');
        input.focus();
      });
    }

    document.addEventListener('click', (e) => {
      if (!kutu.contains(e.target)) {
        dropdownKapat();
      }
    });

    // "/" kısayolu ile hızlı arama odaklama
    document.addEventListener('keydown', (e) => {
      const aktifEtiket = document.activeElement ? document.activeElement.tagName : '';
      if (e.key === '/' && aktifEtiket !== 'INPUT' && aktifEtiket !== 'TEXTAREA' && aktifEtiket !== 'SELECT') {
        e.preventDefault();
        input.focus();
      }
    });
  }

  // URL'de ?q=... parametresi varsa ilk yüklemede uygula
  const urlParams = new URLSearchParams(window.location.search);
  const ilkSorgu = urlParams.get('q');
  if (ilkSorgu !== null && input.value !== ilkSorgu) {
    input.value = ilkSorgu;
    degerDegisti(false);
  }

  return {
    temizle() {
      input.value = '';
      if (temizleBtn) temizleBtn.style.display = 'none';
      dropdownKapat();
      if (typeof kutu._onFilterChange === 'function') {
        kutu._onFilterChange(kitaplariGetir(), '');
      }
    }
  };
}

document.addEventListener('DOMContentLoaded', () => {
  if (!genelAramaKuruldu) {
    genelAramayiBaslat();
  }
});
