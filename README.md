Ekip arkadaşlarının projeyi kendi bilgisayarlarına çekip sorunsuz şekilde çalışabilmesi için izlemeleri gereken adımlar şunlardır:

---

### 1. Ön Hazırlık (Senin Yapman Gereken)

Repo kilitli (Private) olduğu için arkadaşlarının repoyu görebilmesi ve kod gönderebilmesi gerekir:

1. Üst menüden **Settings** sekmesine tıkla.
2. Sol menüden **Collaborators** bölümüne gir.
3. **Add people** diyerek 3 arkadaşının GitHub kullanıcı adını veya e-postasını ekle.
4. Arkadaşlarının e-postalarına veya GitHub bildirimlerine gelen daveti **kabul etmeleri gerekir**.

---

### 2. Ekip Arkadaşlarının Kendi Bilgisayarlarında Yapacağı Adımlar

Arkadaşlarının bilgisayarında **Git** ve tercih ettikleri kod editörünün (örneğin **VS Code**) kurulu olması gerekir.

#### Adım 1: Projeyi Bilgisayara İndirmek (Clone)

1. Ekip arkadaşın reponun ana sayfasına (`TheX-01/LIBRARY-WEBSITE`) gider.
2. Yeşil renkli **Code** butonuna tıklar, **HTTPS** sekmesindeki bağlantıyı kopyalar:
```text
https://github.com/TheX-01/LIBRARY-WEBSITE.git

```


3. Bilgisayarında terminali (veya Git Bash) açıp projeyi indirmek istediği klasörde şu komutu çalıştırır:
```bash
git clone https://github.com/TheX-01/LIBRARY-WEBSITE.git

```


4. Klasörün içine girer:
```bash
cd LIBRARY-WEBSITE/Website-library

```



---

#### Adım 2: Projeyi Çalıştırmak ve İncelemek

Proje saf HTML, CSS ve JavaScript (`db.js`, `index.html` vb.) yapısında olduğu için çalıştırmak oldukça basittir:

* **VS Code ile:** Klasörü VS Code ile açıp `Live Server` eklentisiyle `index.html` dosyasına sağ tıklayıp **"Open with Live Server"** demeleri yeterlidir.
* Ya da doğrudan `index.html` dosyasına çift tıklayarak tarayıcıda açabilirler.

---

#### Adım 3: Kod Yazarken Çakışmaları Önleme (İş Akışı)

Ekipteki herkesin `main` dalına doğrudan yazması çakışmalara (`merge conflict`) yol açar. Sağlıklı çalışma rutini şu şekilde olmalıdır:

1. **Yeni bir özellik/sayfa yaparken kendi dalını (branch) açma:**
```bash
git checkout -b feature/login-ekrani

```


2. **Değişiklikleri kaydedip GitHub'a gönderme:**
```bash
git add .
git commit -m "Login formu tasarımı eklendi"
git push origin feature/login-ekrani

```


3. **GitHub'da Birleştirme:**
GitHub arayüzüne girip **Pull Request (PR)** açarlar. Ekip kodu onaylayınca değişiklikler `main` dalına birleştirilir.
4. **Güncel Kodu Çekme:**
Çalışmaya başlamadan önce ana koldaki yenilikleri almak için:
```bash
git checkout main
git pull origin main

```
