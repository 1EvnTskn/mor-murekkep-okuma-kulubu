# İçerik Paneli Kurulum Rehberi

Mor Mürekkep blogu **Decap CMS** ile yönetilir. Tamamen **ücretsizdir** ve birden fazla kişi aynı anda içerik ekleyebilir.

## Panel adresi

| Ortam | Adres |
|-------|-------|
| Yerel (bilgisayarınızda) | http://localhost:3000/admin |
| Canlı (yayında) | https://KENDI-SITENIZ.netlify.app/admin *(henüz yüklemediyseniz kullanmayın)* |

---

## Yerel kullanım (geliştirme / test)

İki ayrı terminal açın:

**Terminal 1 — site:**
```powershell
cd C:\Users\taski\mor-murekkep-okuma-kulubu
npm run dev
```

**Terminal 2 — panel sunucusu:**
```powershell
cd C:\Users\taski\mor-murekkep-okuma-kulubu
npm install
npm run cms
```

Tarayıcıda **http://localhost:3000/admin** adresini açın.

> Yerel modda değişiklikler doğrudan `content/` klasöründeki dosyalara yazılır.

---

## Canlı kullanım — Netlify (önerilen, ücretsiz)

Netlify, panel girişi ve çoklu kullanıcıyı ücretsiz sunar. GitHub hesabı gerekir.

### Adım 1: Projeyi GitHub'a yükleyin

1. [github.com](https://github.com) hesabı açın
2. Yeni repo oluşturun (ör. `mor-murekkep-okuma-kulubu`)
3. Projeyi yükleyin:

```powershell
cd C:\Users\taski\mor-murekkep-okuma-kulubu
git init
git add .
git commit -m "İlk commit"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/mor-murekkep-okuma-kulubu.git
git push -u origin main
```

### Adım 2: Netlify'a bağlayın

1. [netlify.com](https://www.netlify.com) → ücretsiz kayıt
2. **Add new site → Import an existing project → GitHub**
3. Repoyu seçin, ayarları olduğu gibi bırakın → **Deploy**

### Adım 3: Identity ve Git Gateway'i açın

Netlify panelinde sitenizi seçin:

1. **Site configuration → Identity → Enable Identity**
2. **Identity → Registration → Invite only** (sadece davetli kullanıcılar)
3. **Identity → Services → Git Gateway → Enable Git Gateway**

### Adım 4: Kullanıcı davet edin

1. **Identity → Invite users**
2. Her kulüp üyesinin e-postasını girin
3. Davet mailindeki linkle şifre oluştursunlar
4. **https://SITENIZ.netlify.app/admin** adresinden giriş yapsınlar

---

## Panelde neler yapılır?

### Kitap İncelemeleri
- Yeni inceleme ekleme
- Başlık, yazar, özet, tarih, metin
- Kapak görseli yükleme (`public/uploads/`)
- **Ayın Kitabı** işaretleme (aynı anda yalnızca bir tane)

### Alıntılar
- Tüm alıntıları tek listede düzenleme
- Yeni alıntı ekleme / silme

---

## Sık sorulan sorular

**Değişiklikler ne zaman yayına girer?**
Netlify'da panelden kaydettiğinizde otomatik yeniden deploy başlar (1–3 dk).

**Kaç kişi kullanabilir?**
Netlify ücretsiz planda Identity ile istediğiniz kadar kullanıcı davet edebilirsiniz.

**Teknik bilgi gerekir mi?**
Hayır. Panel form tabanlıdır; VS Code açmaya gerek kalmaz.

**Ücret var mı?**
Hayır. Netlify, Decap CMS ve GitHub ücretsiz planları yeterlidir.
