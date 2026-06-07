# Mor Mürekkep Okuma Kulübü

Next.js App Router, Tailwind CSS ve TypeScript ile oluşturulmuş okuma kulübü blog sitesi.

## Başlangıç

```bash
npm install
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Yönetim Paneli (sadece yöneticiler)

Panel şifre ile korunur. `.env.local` dosyasını oluşturun:

```env
ADMIN_PASSWORD=guclu-sifreniz
ADMIN_SESSION_SECRET=rastgele-uzun-anahtar
```

Giriş: **http://localhost:3000/panel/giris**

| Adres | Açıklama |
|-------|----------|
| `/panel/giris` | Yönetici girişi |
| `/panel` | İçerik yönetimi (giriş sonrası) |

## Proje Yapısı

```
content/blog/          # MDX inceleme yazıları
public/image_0.png     # Kulüp logosu
src/app/               # Sayfalar (App Router)
src/components/        # UI bileşenleri
src/lib/               # MDX ve içerik yardımcıları
```

## Yeni İnceleme Ekleme

`content/blog/` klasörüne yeni bir `.mdx` dosyası ekleyin:

```mdx
---
title: "Kitap Adı"
bookAuthor: "Yazar Adı"
excerpt: "Kısa özet"
date: "2026-06-01"
author: "İnceleme Yazarı"
bookOfMonth: false
coverImage: "/covers/kitap.svg"
---

İnceleme içeriği buraya...
```

## Renk Paleti

| Renk | Hex |
|------|-----|
| Krem (arka plan) | `#FDFBF7` |
| Mor (vurgu) | `#6A35C9` |
| Lila (ikincil) | `#D4C1EC` |

## Logo

Logo dosyası `public/image_0.png` konumundadır. Değiştirmek için aynı dosya adıyla üzerine yazmanız yeterlidir.
