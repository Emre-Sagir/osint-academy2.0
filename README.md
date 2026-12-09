# OSINT Akademi — İnteraktif Açık Kaynak İstihbarat Eğitim Platformu

> **Canlı Uygulama:** https://emre-sagir.github.io/osint-academy2.0/

**OSINT Akademi**, siber güvenlik öğrencileri, gazeteciler ve bilgi güvenliği meraklılarının **Açık Kaynak İstihbarat (OSINT)** tekniklerini yasal risk ve sunucu maliyeti olmadan, etkileşimli vakalar ve kurumsal müfredat modülleri üzerinden uygulamalı öğrendiği dinamik bir web platformudur.

---

## 1. Problem, Amaç ve Farklılaşma

- **Çözdüğü Problem:** Geleneksel OSINT araçları (Sherlock, theHarvester, ExifTool vb.) komut satırı tabanlı olduğu için yeni başlayanlara karmaşıktır; canlı hedeflere sorgu atmak ise KVKK/TCK açısından hukuki risk ve API kota sorunları doğurur.
- **Çözümümüz:** Canlı hedefleri tarayan değil; **eğiten, güvenli tarayıcı-içi analiz yaptıran ve oyunlaştıran** bir akademi kurduk.
- **Benzerlerinden Farkı:**
  1. Klasik test siteleri yerine her vaka için özel etkileşimli analiz araçları (sokak ipucu işaretçileri, simüle Google Dork motoru, ADS-B uçuş radarı, Git commit diff inceleyici, Hex/ROT13/Base64 çözücü) sunar.
  2. Doğrudan cevabı vermek yerine öğrenciyi yönlendiren **Sokrates Usulü AI OSINT Mentor** içerir.
  3. **Eğitim Kütüphanesi** bölümünde ODNI/CIA, NATO, USOM, Europol SIRIUS, ENISA, CISA, Berkeley Protokolü ve KVKK/TCK/5846 FSEK kaynaklarından derlenmiş özgün Türkçe ders modülleri ve pekiştirme soruları yer alır.

---

## 2. Platform Özellikleri

| Modül | İçerik ve Yetenekler |
| :--- | :--- |
| **8 İnteraktif Vaka** | Geolocation (IMINT), SOCMINT sahte profil, EXIF & Chronolocation, Google Dorking, Oltalama/Header, ADS-B Havacılık Radarı, GitHub Commit Sızıntısı, Hex/ROT13 Adli Analiz |
| **Eğitim Kütüphanesi (5 Modül)** | Savunma Doktrinleri, Kolluk & USOM/7545, CTI & ENISA/CISA Standartları, Dijital Doğrulama & Berkeley Protokolü, KVKK/TCK/FSEK Hukuk Sınırları + modül sonu pekiştirme |
| **Tatbikat & Canlı Araçlar** | Oltalama Hız Testi, Google Dork Sprint, CyberDecoder (Base64/Hex/ROT13/Unix Zaman), Canlı Google DoH DNS & GitHub Profil Keşfi |
| **Gerçek Zamanlı EXIF Lab** | Tarayıcıda fotoğraf meta verisi (`exifr`), `SHA-256` hash, OpenStreetMap haritası, tarihi hava durumu kontrolü ve veritabanı CRUD (kaydet/düzenle/sil) |
| **Oyunlaştırma & AI Mentor** | XP, seviye, 6 rütbe basamağı, rozet koleksiyonu, Liderlik Tablosu, `.md` vaka raporu indirme ve Sokrates AI Mentor |

---

## 3. Kullanılan Teknolojiler ve Ücretsiz API'ler (Toplam Bütçe: 0 TL)

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS v4, React Router (`HashRouter`), `exifr`, `leaflet`, `lucide-react`
- **Backend / Veritabanı:** Supabase (`Auth`, `PostgreSQL`, `RLS`, `verify_case_answer` RPC, `ai-mentor` Deno Edge Function) + GitHub Pages (`GitHub Actions`)

| API / Servis | Kullanım Amacı | Ücret / Anahtar |
| :--- | :--- | :---: |
| **Supabase Free Tier** | Kullanıcı girişi, PostgreSQL veritabanı, sunucu taraflı cevap doğrulama (RPC) ve Edge Function | Ücretsiz |
| **OpenStreetMap & Nominatim** | Leaflet harita karoları ve GPS koordinatından Türkçe açık adres (ters coğrafi kodlama) | Ücretsiz / Anahtarsız |
| **Open-Meteo Archive API** | Fotoğraf çekim tarihindeki gerçek sıcaklık ve yağış verisi (*Chronolocation*) | Ücretsiz / Anahtarsız |
| **Google DNS-over-HTTPS** | Canlı alan adı `A`, `MX`, `TXT` (SPF) kayıt sorgulama | Ücretsiz / Anahtarsız |
| **GitHub Public REST API** | Canlı açık profil, repo sayısı ve hesap yaşı inceleme (SOCMINT) | Ücretsiz / Anahtarsız |
| **Google Gemini API (`gemini-2.0-flash`)** | AI OSINT Mentor için Sokrates usulü rehberlik yanıtları (Edge Function veya BYOK) | Ücretsiz Katman |

---

## 4. Mimari Güvenlik, YZ Metodolojisi ve Bilinen Kısıtlar

- **Güvenlik Tasarımı:**
  - Vaka cevapları istemci koduna gömülmez; Supabase'de `case_secrets` tablosuna istemci `SELECT` erişimi RLS ile kapalıdır ve kontrol `verify_case_answer` `SECURITY DEFINER` RPC fonksiyonuyla sunucuda yapılır.
  - Gemini API anahtarı `supabase/functions/ai-mentor/index.ts` içinde sunucu ortam değişkeninde (`GEMINI_API_KEY`) gizlenir.
- **YZ Geliştirme & Doğrulama Süreci:**
  - İlk fikir olan sunucuda ağır CLI OSINT araçları çalıştırmak yerine GitHub Pages uyumlu, güvenli ve yasal risk taşımayan hibrit SPA + BaaS mimarisi seçildi.
  - Kodlama sonrası `tsc -b` tip kontrolü, `vite build` paketlemesi ve canlı tarayıcı otomasyon testi ile tüm ekranlar, harita karoları, canlı API yanıtları ve arayüz hizalamaları doğrulandı.
- **Hukuki Uygunluk & Teknik Kısıtlar:**
  - Eğitim içerikleri **5846 sayılı FSEK m. 35** uyarınca tam PDF barındırma yerine özgün Türkçe ders özeti ve resmi kaynak atfı biçiminde hazırlanmıştır; senaryolar **KVKK ve TCK m. 132–136** sınırlarına uygun olarak tamamen sentetiktir.
  - Sosyal medya platformlarından indirilen görsellerde EXIF/GPS verisi otomatik silindiği için her fotoğraftan koordinat çıkarılamaz; sistem bunu kullanıcıya adli bütünlük uyarısı olarak raporlar.

---

## 5. Kurulum ve Yayınlama

```bash
# Yerel çalıştırma
npm install
npm run dev

# Üretim derlemesi
npm run build
```

1. **Supabase Bağlantısı:** [supabase/schema.sql](supabase/schema.sql) dosyasını Supabase **SQL Editor**'de çalıştırın; `.env.example` şablonunu `.env` olarak kopyalayıp `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değerlerini girin.
2. **AI Mentor Edge Function (Opsiyonel):** `supabase functions deploy ai-mentor` ve `supabase secrets set GEMINI_API_KEY=...`
3. **GitHub Pages:** Repoda **Settings > Pages > Source: GitHub Actions** seçin; canlı Supabase anahtarlarını **Settings > Secrets and variables > Actions** altına ekleyin.
