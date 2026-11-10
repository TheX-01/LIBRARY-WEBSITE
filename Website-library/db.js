// 1. Kitap Kataloğu (Burada yaptığın her değişiklik sayfayı yenileyince ANINDA görünür)
const varsayilanKitaplar = [
  { id: 1, baslik: "Simyacı", yazar: "Paulo Coelho", tur: "Felsefi Roman", yayinevi: "Can Yayınları", yil: 1988, sayfa: 188, isbn: "978-975-07-2643-9", raf: "Salon A - Raf 1", ozet: "Endülüslü çoban Santiago'nun Mısır Piramitleri'nin eteklerinde hazinesini arama yolculuğu." },
  { id: 2, baslik: "Dune", yazar: "Frank Herbert", tur: "Bilim Kurgu", yayinevi: "İthaki Yayınları", yil: 1965, sayfa: 712, isbn: "978-605-375-481-2", raf: "Salon B - Raf 4", ozet: "Çöl gezegeni Arrakis ve Paul Atreides'in epik iktidar mücadelesi." },
  { id: 3, baslik: "1984", yazar: "George Orwell", tur: "Distopya", yayinevi: "Can Yayınları", yil: 1949, sayfa: 352, isbn: "978-975-07-1853-3", raf: "Salon A - Raf 2", ozet: "Büyük Birader'in gözetimi altındaki totaliter bir dünya düzeni." },
  { id: 4, baslik: "Suç ve Ceza", yazar: "Fyodor Dostoyevski", tur: "Klasik", yayinevi: "İletişim Yayınları", yil: 1866, sayfa: 687, isbn: "978-975-05-0097-8", raf: "Salon C - Raf 1", ozet: "Raskolnikov'un vicdan azabı ve ahlaki sorgulamaları." },
  { id: 5, baslik: "Kürk Mantolu Madonna", yazar: "Sabahattin Ali", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 1943, sayfa: 160, isbn: "978-975-363-802-9", raf: "Salon A - Raf 3", ozet: "Raif Efendi ve Maria Puder'in unutulmaz ve hüzünlü aşk hikayesi." },
  { id: 6, baslik: "Tutunamayanlar", yazar: "Oğuz Atay", tur: "Türk Edebiyatı", yayinevi: "İletişim Yayınları", yil: 1972, sayfa: 724, isbn: "978-975-470-011-4", raf: "Salon A - Raf 5", ozet: "Selim Işık'ın intiharını araştıran Turgut Özben'in içsel hesaplaşması." },
  { id: 7, baslik: "Yabancı", yazar: "Albert Camus", tur: "Felsefi Roman", yayinevi: "Can Yayınları", yil: 1942, sayfa: 112, isbn: "978-975-07-3887-6", raf: "Salon A - Raf 4", ozet: "Hayata karşı kayıtsız Meursault'nun absürt dünyası." },
  { id: 8, baslik: "Dönüşüm", yazar: "Franz Kafka", tur: "Modern Klasik", yayinevi: "İş Bankası Kültür", yil: 1915, sayfa: 104, isbn: "978-994-488-662-8", raf: "Salon A - Raf 2", ozet: "Gregor Samsa'nın bir sabah böceğe dönüşmesiyle başlayan yabancılaşma." },
  { id: 9, baslik: "Sefiller", yazar: "Victor Hugo", tur: "Klasik", yayinevi: "İş Bankası Kültür", yil: 1862, sayfa: 1724, isbn: "978-994-488-924-7", raf: "Salon C - Raf 3", ozet: "Jean Valjean'ın adalet, merhamet ve kurtuluş arayışı." },
  { id: 10, baslik: "Satranç", yazar: "Stefan Zweig", tur: "Modern Klasik", yayinevi: "İş Bankası Kültür", yil: 1942, sayfa: 88, isbn: "978-605-360-611-6", raf: "Salon A - Raf 1", ozet: "Hücre hapsinde satrançla aklını korumaya çalışan Dr. B'nin dramı." },
  { id: 11, baslik: "Körlük", yazar: "José Saramago", tur: "Distopya", yayinevi: "Kırmızı Kedi", yil: 1995, sayfa: 336, isbn: "978-605-298-052-1", raf: "Salon B - Raf 2", ozet: "Bilinmeyen bir salgınla herkesin kör olduğu bir toplumun çöküşü." },
  { id: 12, baslik: "Hayvan Çiftliği", yazar: "George Orwell", tur: "Alegori", yayinevi: "Can Yayınları", yil: 1945, sayfa: 152, isbn: "978-975-07-1938-7", raf: "Salon A - Raf 2", ozet: "İnsan sömürüsüne başkaldıran çiftlik hayvanlarının hicvi." },
  { id: 13, baslik: "Yüzyıllık Yalnızlık", yazar: "Gabriel García Márquez", tur: "Büyülü Gerçekçilik", yayinevi: "Can Yayınları", yil: 1967, sayfa: 464, isbn: "978-975-07-1932-5", raf: "Salon C - Raf 2", ozet: "Buendía ailesinin ve hayali Macondo kasabasının yedi nesillik tarihi." },
  { id: 14, baslik: "Saatleri Ayarlama Enstitüsü", yazar: "Ahmet Hamdi Tanpınar", tur: "Türk Edebiyatı", yayinevi: "Dergâh Yayınları", yil: 1961, sayfa: 382, isbn: "978-975-995-584-7", raf: "Salon A - Raf 5", ozet: "Doğu ile Batı arasında bocalayan modern Türk toplumunun ironisi." },
  { id: 15, baslik: "Küçük Prens", yazar: "Antoine de Saint-Exupéry", tur: "Fabl", yayinevi: "Can Yayınları", yil: 1943, sayfa: 112, isbn: "978-975-07-2487-9", raf: "Salon A - Raf 1", ozet: "Bir çocuğun gözünden yetişkinler dünyasının ve sevginin anlamı." },
  { id: 16, baslik: "Fahrenheit 451", yazar: "Ray Bradbury", tur: "Bilim Kurgu", yayinevi: "İthaki Yayınları", yil: 1953, sayfa: 208, isbn: "978-605-375-781-8", raf: "Salon B - Raf 3", ozet: "Kitapların yakıldığı, düşünmenin yasaklandığı distopik bir gelecek." },
  { id: 17, baslik: "Cesur Yeni Dünya", yazar: "Aldous Huxley", tur: "Distopya", yayinevi: "İthaki Yayınları", yil: 1932, sayfa: 272, isbn: "978-975-6902-16-5", raf: "Salon B - Raf 2", ozet: "Teknolojik ve genetik olarak standartlaştırılmış duygusuz bir dünya." },
  { id: 18, baslik: "Bülbülü Öldürmek", yazar: "Harper Lee", tur: "Klasik", yayinevi: "Epsilon", yil: 1960, sayfa: 360, isbn: "978-975-331-508-1", raf: "Salon C - Raf 4", ozet: "Güney Amerika'da ırkçılık, ön yargı ve adalet mücadelesi." },
  { id: 19, baslik: "İnce Memed", yazar: "Yaşar Kemal", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 1955, sayfa: 436, isbn: "978-975-08-0714-5", raf: "Salon A - Raf 4", ozet: "Toroslar'da Abdi Ağa'nın zulmüne başkaldıran bir efsane." },
  { id: 20, baslik: "Aylak Adam", yazar: "Yusuf Atılgan", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 1959, sayfa: 156, isbn: "978-975-363-784-8", raf: "Salon A - Raf 3", ozet: "C.'nin kalabalıklar içinde gerçek sevgiyi ve kendini arayışı." },
  { id: 21, baslik: "Savaş ve Barış", yazar: "Lev Tolstoy", tur: "Klasik", yayinevi: "İletişim Yayınları", yil: 1869, sayfa: 1800, isbn: "978-975-05-1808-9", raf: "Salon C - Raf 5", ozet: "Napolyon istilası döneminde Rus aristokrasisinin destansı öyküsü." },
  { id: 22, baslik: "Anna Karenina", yazar: "Lev Tolstoy", tur: "Klasik", yayinevi: "İş Bankası Kültür", yil: 1877, sayfa: 1072, isbn: "978-994-488-828-8", raf: "Salon C - Raf 5", ozet: "Toplum baskısı ve tutkulu aşkın trajik sonuçları." },
  { id: 23, baslik: "Karamazov Kardeşler", yazar: "Fyodor Dostoyevski", tur: "Klasik", yayinevi: "İletişim Yayınları", yil: 1880, sayfa: 1024, isbn: "978-975-05-0145-6", raf: "Salon C - Raf 1", ozet: "Bir baba cinayeti etrafında inanç, ahlak ve şüphe savaşı." },
  { id: 24, baslik: "Vakıf", yazar: "Isaac Asimov", tur: "Bilim Kurgu", yayinevi: "İthaki Yayınları", yil: 1951, sayfa: 280, isbn: "978-605-375-731-3", raf: "Salon B - Raf 4", ozet: "Galaktik İmparatorluğun çöküşünü öngören psikotarih bilimi." },
  { id: 25, baslik: "Otostopçunun Galaksi Rehberi", yazar: "Douglas Adams", tur: "Bilim Kurgu", yayinevi: "Alfa Yayınları", yil: 1979, sayfa: 248, isbn: "978-605-171-886-9", raf: "Salon B - Raf 3", ozet: "Dünya yok edilmeden hemen önce başlayan kozmik bir mizah yolculuğu." },
  { id: 26, baslik: "Çavdar Tarlasında Çocuklar", yazar: "J.D. Salinger", tur: "Modern Klasik", yayinevi: "YKY", yil: 1951, sayfa: 198, isbn: "978-975-363-636-0", raf: "Salon C - Raf 2", ozet: "Holden Caulfield'ın sahte yetişkin dünyasına duyduğu isyan." },
  { id: 27, baslik: "Büyük Gatsby", yazar: "F. Scott Fitzgerald", tur: "Modern Klasik", yayinevi: "İş Bankası Kültür", yil: 1925, sayfa: 176, isbn: "978-605-360-607-9", raf: "Salon C - Raf 3", ozet: "Caz Çağı'nın ışıltısı ardındaki hayal kırıklığı ve saplantılı aşk." },
  { id: 28, baslik: "Puslu Kıtalar Atlası", yazar: "İhsan Oktay Anar", tur: "Tarihi Kurgu", yayinevi: "İletişim Yayınları", yil: 1995, sayfa: 238, isbn: "978-975-470-472-3", raf: "Salon A - Raf 6", ozet: "17. yüzyıl İstanbul'unda felsefe, düş ve gerçekliğin macerası." },
  { id: 29, baslik: "Beyaz Kale", yazar: "Orhan Pamuk", tur: "Tarihi Kurgu", yayinevi: "YKY", yil: 1985, sayfa: 192, isbn: "978-975-08-2577-4", raf: "Salon A - Raf 6", ozet: "Venedikli bir köle ile Osmanlı hocası arasındaki kimlik oyunu." },
  { id: 30, baslik: "Masumiyet Müzesi", yazar: "Orhan Pamuk", tur: "Türk Edebiyatı", yayinevi: "YKY", yil: 2008, sayfa: 592, isbn: "978-975-08-1492-1", raf: "Salon A - Raf 6", ozet: "Kemal'in Füsun'a duyduğu saplantılı aşk ve anılar koleksiyonu." },
  { id: 31, baslik: "Kırmızı Pazartesi", yazar: "Gabriel García Márquez", tur: "Polisiye / Klasik", yayinevi: "Can Yayınları", yil: 1981, sayfa: 112, isbn: "978-975-07-2157-1", raf: "Salon C - Raf 2", ozet: "Herkesin işleneceğini bildiği ama kimsenin engellemediği bir cinayet." },
  { id: 32, baslik: "Gülün Adı", yazar: "Umberto Eco", tur: "Tarihi Polisiye", yayinevi: "Can Yayınları", yil: 1980, sayfa: 704, isbn: "978-975-07-3890-6", raf: "Salon C - Raf 4", ozet: "Orta Çağ manastırında kütüphaneyi saran gizemli ölümler." },
  { id: 33, baslik: "Germinal", yazar: "Émile Zola", tur: "Natüralizm", yayinevi: "Can Yayınları", yil: 1885, sayfa: 592, isbn: "978-975-07-1601-0", raf: "Salon C - Raf 3", ozet: "Maden işçilerinin sefalet karşısındaki büyük grevi ve direnişi." },
  { id: 34, baslik: "Günün Kalanları", yazar: "Kazuo Ishiguro", tur: "Modern Klasik", yayinevi: "YKY", yil: 1989, sayfa: 208, isbn: "978-975-08-3605-3", raf: "Salon C - Raf 4", ozet: "Bir İngiliz uşağın görev bilinci arkasında kaçırdığı hayatı." },
  { id: 35, baslik: "Martı Jonathan Livingston", yazar: "Richard Bach", tur: "Kişisel Gelişim", yayinevi: "Epsilon", yil: 1970, sayfa: 152, isbn: "978-975-331-155-7", raf: "Salon A - Raf 1", ozet: "Sürünün sınırlarını aşarak uçmanın mükemmelliğini arayan bir martı." },
  { id: 36, baslik: "Bir İdam Mahkûmunun Son Günü", yazar: "Victor Hugo", tur: "Klasik", yayinevi: "İş Bankası Kültür", yil: 1829, sayfa: 136, isbn: "978-605-360-845-5", raf: "Salon C - Raf 3", ozet: "İdam cezasına karşı çarpıcı ve psikolojik bir başkaldırı mektubu." },
  { id: 37, baslik: "Koku", yazar: "Patrick Süskind", tur: "Roman", yayinevi: "Can Yayınları", yil: 1985, sayfa: 264, isbn: "978-975-07-3932-3", raf: "Salon C - Raf 2", ozet: "Olağanüstü koku alma duyusuyla kusursuz kokuyu arayan bir katil." },
  { id: 38, baslik: "Mai ve Siyah", yazar: "Halid Ziya Uşaklıgil", tur: "Türk Edebiyatı", yayinevi: "Özgür Yayınları", yil: 1897, sayfa: 420, isbn: "978-975-447-068-0", raf: "Salon A - Raf 4", ozet: "Ahmet Cemil'in mavi hayallerle başlayıp siyah gerçeklerle biten yaşamı." },
  { id: 39, baslik: "Eylül", yazar: "Mehmet Rauf", tur: "Türk Edebiyatı", yayinevi: "İş Bankası Kültür", yil: 1901, sayfa: 312, isbn: "978-994-488-847-9", raf: "Salon A - Raf 4", ozet: "Türk edebiyatının ilk psikolojik romanı sayılan yasak aşk hikayesi." },
  { id: 40, baslik: "Sineklerin Tanrısı", yazar: "William Golding", tur: "Alegori", yayinevi: "İş Bankası Kültür", yil: 1954, sayfa: 262, isbn: "978-975-458-812-5", raf: "Salon B - Raf 1", ozet: "Issız adada mahsur kalan çocukların vahşete sürüklenişi." },
  { id: 41, baslik: "Felsefenin Kısa Tarihi", yazar: "Nigel Warburton", tur: "Felsefe", yayinevi: "Alfa Yayınları", yil: 2011, sayfa: 304, isbn: "978-605-106-444-4", raf: "Salon D - Raf 1", ozet: "Sokrates'ten günümüze batı düşünce dünyasının akıcı rehberi." },
  { id: 42, baslik: "Sapiens: İnsan Türünün Kısa Bir Tarihi", yazar: "Yuval Noah Harari", tur: "Tarih / Bilim", yayinevi: "Kolektif Kitap", yil: 2011, sayfa: 412, isbn: "978-605-502-911-1", raf: "Salon D - Raf 2", ozet: "Taş devrinden günümüze insanın biyolojik ve kültürel serüveni." },
  { id: 43, baslik: "Homo Deus: Yarının Kısa Bir Tarihi", yazar: "Yuval Noah Harari", tur: "Tarih / Gelecek", yayinevi: "Kolektif Kitap", yil: 2015, sayfa: 456, isbn: "978-605-502-961-6", raf: "Salon D - Raf 2", ozet: "Yapay zeka, genetik mühendislik ve insanın geleceği üzerine öngörüler." },
  { id: 44, baslik: "Kozmos", yazar: "Carl Sagan", tur: "Popüler Bilim", yayinevi: "Altın Kitaplar", yil: 1980, sayfa: 384, isbn: "978-975-21-0027-5", raf: "Salon D - Raf 3", ozet: "Evrenin derinlikleri, bilimin doğuşu ve yıldızların hikayesi." },
  { id: 45, baslik: "Semerkant", yazar: "Amin Maalouf", tur: "Tarihi Roman", yayinevi: "YKY", yil: 1988, sayfa: 318, isbn: "978-975-08-0028-3", raf: "Salon A - Raf 6", ozet: "Ömer Hayyam'ın elyazması rubailerinin Doğu'dan Batı'ya macerası." },
  { id: 46, baslik: "Doğu'nun Limanları", yazar: "Amin Maalouf", tur: "Tarihi Roman", yayinevi: "YKY", yil: 1996, sayfa: 200, isbn: "978-975-363-549-3", raf: "Salon A - Raf 6", ozet: "Levanten kültürünün son izleri ve parçalanan hayatlar." },
  { id: 47, baslik: "Yabancılaşma", yazar: "Erich Fromm", tur: "Psikoloji", yayinevi: "Say Yayınları", yil: 1955, sayfa: 240, isbn: "978-975-468-231-1", raf: "Salon D - Raf 1", ozet: "Modern insanın toplumsal mekanizma karşısında kendine yabancılaşması." },
  { id: 48, baslik: "Sevme Sanatı", yazar: "Erich Fromm", tur: "Psikoloji", yayinevi: "Say Yayınları", yil: 1956, sayfa: 152, isbn: "978-975-468-028-7", raf: "Salon D - Raf 1", ozet: "Sevginin bir duygu değil, emek ve öğrenilen bir sanat olduğu tezi." },
  { id: 49, baslik: "İnsanın Anlam Arayışı", yazar: "Viktor E. Frankl", tur: "Psikoloji", yayinevi: "Okuyan Us", yil: 1946, sayfa: 172, isbn: "978-605-405-400-8", raf: "Salon D - Raf 1", ozet: "Toplama kamplarındaki zorluklara göğüs geren insanın anlam bulma gücü." },
  { id: 50, baslik: "Körleşme", yazar: "Elias Canetti", tur: "Roman", yayinevi: "Payel Yayınları", yil: 1935, sayfa: 560, isbn: "978-975-388-027-5", raf: "Salon C - Raf 1", ozet: "Kitapları dışında her şeye körleşen bir sinologun trajikomik sonu." }
];

const LOAN_KEY = "kutuphane_aktif_oduncler";

// Ödünç listesini getirir
function oduncleriGetir() {
  const kayitlar = localStorage.getItem(LOAN_KEY);
  return kayitlar ? JSON.parse(kayitlar) : [];
}

// Kitap listesini CANLI oluşturur (Durumu ödünç tablosuna göre anlık hesaplar)
function kitaplariGetir() {
  const oduncler = oduncleriGetir();
  const odunctekiKitapIdleri = oduncler.map(o => parseInt(o.kitapId));

  return varsayilanKitaplar.map(k => ({
    ...k,
    durum: odunctekiKitapIdleri.includes(k.id) ? "borrowed" : "available"
  }));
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

// İade Et (Tablodan çıkar, kitap otomatik olarak available olur)
function kitabiIadeEt(islemId) {
  let kayitlar = oduncleriGetir();
  kayitlar = kayitlar.filter(k => k.id !== islemId);
  localStorage.setItem(LOAN_KEY, JSON.stringify(kayitlar));
}