# OSINT Akademi — İnteraktif Açık Kaynak İstihbarat Eğitim Platformu

## 1. Proje Özeti

**OSINT Akademi**, siber güvenlik öğrencileri, araştırmacı gazeteciler ve bilgi güvenliği meraklılarının **Açık Kaynak İstihbarat (OSINT)** disiplinlerini yasal/etik risk ve sunucu maliyeti olmadan, etkileşimli vakalar ve kurumsal müfredat modülleri üzerinden uygulamalı öğrendiği dinamik bir web uygulamasıdır.

- **Canlı Web Sitesi:** https://emre-sagir.github.io/osint-academy2.0/
- **Kaynak Kod Deposu:** https://github.com/Emre-Sagir/osint-academy2.0

### Temel Özellikler
- **8 İnteraktif OSINT Vakası:** Geolocation (IMINT), SOCMINT sahte profil tespiti, EXIF & Chronolocation, simüle Google Dorking motoru, Oltalama/Header + Base64 analizi, ADS-B havacılık radarı, GitHub commit sızıntısı ve Hex/ROT13 dijital adli analiz.
- **Eğitim Kütüphanesi (5 Modül):** ODNI/CIA, NATO, USOM/7545, Europol SIRIUS, ENISA, CISA, Berkeley Protokolü ve KVKK/TCK/5846 FSEK kaynaklarından derlenmiş özgün Türkçe özetler ve pekiştirme soruları.
- **Tatbikat & Canlı Araçlar Merkezi (`/arcade`):** Oltalama Hız Testi, Google Dork Sprint, CyberDecoder (Base64/Hex/ROT13/Unix Epoch) ve canlı Google DNS-over-HTTPS / GitHub Public API keşif araçları.
- **Gerçek Zamanlı EXIF Laboratuvarı (`/exif-lab`):** Fotoğrafı sunucuya yüklemeden tarayıcı içinde `exifr` + `SHA-256` analizi, OpenStreetMap harita işaretleme, Open-Meteo arşiv hava durumu kontrolü ve Supabase veritabanında tam CRUD (ekle, not güncelle, sil).
- **Sokrates Usulü AI OSINT Mentor:** Cevabı doğrudan vermek yerine öğrenciyi doğru ipuçlarına yönlendiren 3 katmanlı yapay zekâ sohbet asistanı (Supabase Edge Function → BYOK Gemini API → yerel Sokrates yedeği).
- **Oyunlaştırma ve Güvenli Puanlama:** XP, seviye, 6 rütbe basamağı, rozetler, canlı Liderlik Tablosu, `.md` vaka raporu dışa aktarma ve F12 hilesini önleyen sunucu taraflı cevap doğrulama (`verify_case_answer` RPC).

---

## 2. Teknoloji Yığını

- **Ön Yüz (Frontend):** React 18, TypeScript 5.6, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v6 (`HashRouter`), Lucide React.
- **Tarayıcı İçi OSINT & Harita:** `exifr` (EXIF/XMP/GPS çıkarımı), Web Crypto API (`SHA-256`), `leaflet` (OpenStreetMap harita).
- **Arka Yüz / Veritabanı (BaaS):** Supabase (`PostgreSQL`, `Supabase Auth`, `Row Level Security`, `SECURITY DEFINER RPC`, `Deno Edge Functions`).
- **CI/CD & Hosting:** GitHub Actions (`.github/workflows/deploy.yml`) + GitHub Pages (Frontend), Supabase Cloud (Backend/DB).
- **Harici Ücretsiz API'ler (Toplam Maliyet: 0 TL):**
  - **OpenStreetMap Tiles & Nominatim API:** Harita karoları ve GPS koordinatından Türkçe açık adres (anahtarsız).
  - **Open-Meteo Archive API:** Fotoğraf çekim tarihindeki geçmiş sıcaklık ve yağış doğrulaması / *Chronolocation* (anahtarsız).
  - **Google DNS-over-HTTPS (`dns.google`):** Canlı alan adı `A`, `MX` ve `TXT (SPF)` kayıt sorgulama (anahtarsız).
  - **GitHub Public REST API (`api.github.com`):** Canlı kullanıcı profili, repo sayısı ve hesap yaşı keşfi (anahtarsız).
  - **Google Gemini API (`gemini-2.0-flash`, Free Tier):** AI OSINT Mentor yanıtları (Supabase Edge Function veya opsiyonel BYOK).

---

## 3. Gereksinimler

Projeyi yerel bilgisayarınızda çalıştırmak için:
- **Node.js:** v20.x veya v22.x (geliştirme ve üretim derlemesi Node.js 22+ ile test edilmiştir)
- **npm:** v10+ (Node.js ile birlikte gelir)
- **Modern Web Tarayıcısı:** Chrome, Firefox, Edge veya Safari
- *(Canlı veritabanı modu için)* Ücretsiz bir **Supabase** hesabı ve projesi
- *(Opsiyonel Edge Function dağıtımı için)* **Supabase CLI**

---

## 4. Kurulum Adımları

```bash
# 1. Proje dizinine geçin
cd osint-academy-teslim

# 2. Bağımlılıkları yükleyin
npm install
```

---

## 5. Ortam Değişkenleri (`.env.example`)

Proje kök dizinindeki `.env.example` dosyasını `.env` olarak kopyalayıp değerleri doldurun:

```bash
cp .env.example .env
```

| Değişken | Ne İşe Yarar? | Nereden Alınır? |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Supabase projenizin REST/Auth uç noktası (`https://<ref>.supabase.co`) | Supabase Dashboard → **Project Settings > API / Data API** |
| `VITE_SUPABASE_ANON_KEY` | İstemci tarafında RLS politikalarıyla güvenle kullanılan `publishable` / `anon` genel anahtarı | Supabase Dashboard → **Project Settings > API Keys** *(Asla `service_role` / `secret` anahtarını kullanmayın)* |

- *(Opsiyonel — Sunucu tarafı Edge Function için)* `GEMINI_API_KEY`: Google AI Studio'dan alınan ücretsiz Gemini API anahtarı. İstemci `.env` dosyasına **yazılmaz**; yalnızca `supabase secrets set GEMINI_API_KEY=...` ile Supabase sunucusunda saklanır.
- **Not:** `.env` dosyası tanımlanmazsa uygulama yerel geliştirme/inceleme kolaylığı için otomatik olarak tarayıcı depolaması (`localStorage`) ile yerel oturum modunda da çalışır.

---

## 6. Veritabanı Kurulumu (Supabase PostgreSQL)

1. [supabase.com](https://supabase.com/) üzerinde ücretsiz bir proje oluşturun.
2. **SQL Editor → New query** ekranında `supabase/schema.sql` dosyasının tüm içeriğini yapıştırıp **Run** butonuna basın. Bu betik şunları tek seferde kurar:
   - **Tablolar:** `profiles`, `case_secrets`, `case_submissions`, `exif_lab_logs`
   - **Yetkiler (`GRANT`):** `anon` ve `authenticated` rolleri için gerekli tablo ve fonksiyon izinleri
   - **RLS Politikaları:** Kullanıcı bazlı veri izolasyonu (`case_secrets` tablosuna istemci `SELECT` erişimi kapalıdır)
   - **Tetikleyici & RPC:** `handle_new_user()` otomatik profil oluşturma tetikleyicisi ve `verify_case_answer()` sunucu taraflı cevap/XP doğrulama fonksiyonu
   - **Örnek Veri (Seed):** 8 vaka, 3 tatbikat ve 5 eğitim modülünün cevap/ödül kayıtları `case_secrets` tablosuna otomatik yüklenir.
3. **Authentication Ayarları:**
   - **Authentication → Sign In / Providers → Email:** `Enable email provider` açık, `Confirm email` kapalı (anında kayıt/giriş için).
   - **Authentication → Sign In / Providers:** `Allow anonymous sign-ins` açık (Misafir Analist girişinin de gerçek veritabanı kaydı oluşturması için).
   - **Authentication → URL Configuration:** `Site URL` alanına canlı veya yerel URL'nizi girin.
4. *(Opsiyonel)* AI Mentor Edge Function kurulumu:
   ```bash
   supabase functions deploy ai-mentor
   supabase secrets set GEMINI_API_KEY=your_gemini_api_key
   ```

---

## 7. Çalıştırma (Geliştirme Modu)

```bash
npm run dev
```

Uygulama varsayılan olarak şu adreste açılır:
- **Yerel Adres:** `http://localhost:5173/`

---

## 8. Build / Üretim Derlemesi

TypeScript tip kontrolü (`tsc -b`) ve Vite üretim paketini (`dist/`) almak için:

```bash
npm run build
```

Üretim derlemesini yerelde önizlemek için:

```bash
npm run preview
```

---

## 9. Deploy (Yayınlama)

Proje **GitHub Actions + GitHub Pages** ile otomatik yayınlanacak şekilde yapılandırılmıştır (`.github/workflows/deploy.yml`, `vite.config.ts` içinde `base: './'` ve `HashRouter`):

1. Kaynak kodları GitHub'da **Public** bir deponun `main` dalına yükleyin.
2. Depoda **Settings → Secrets and variables → Actions** altına `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` gizli değişkenlerini ekleyin.
3. **Settings → Pages → Build and deployment → Source** seçeneğini **`GitHub Actions`** yapın.
4. `main` dalına her push işleminde veya **Actions** sekmesinden manuel tetiklendiğinde uygulama otomatik derlenip `https://<kullaniciadi>.github.io/<repo-adi>/` adresinde yayınlanır.

---

## 10. Test ve Doğrulama

- **Derleme ve Statik Tip Testi:** `npm run build` (`tsc -b && vite build`) ile tüm TypeScript türleri ve paketleme doğrulanır.
- **Canlı API ve Veritabanı Doğrulaması:**
  - Yeni kullanıcı kaydı → `handle_new_user` tetikleyicisi ile `profiles` kaydı oluşumu
  - Vaka #01 (`Kadıköy`) gönderimi → `verify_case_answer` RPC → `+100 XP` ve `Sokak Gözlemcisi` rozeti
  - Sayfa yenileme (`reload`) sonrası XP, rozet ve vaka durumunun Supabase PostgreSQL'den kalıcı okunması
  - Canlı Open-Meteo, Nominatim, Google DoH ve GitHub Public API yanıtları
- YZ destekli geliştirme metodolojisi, sistem prompt'ları ve çözülen teknik hataların ayrıntıları için `AGENTS.md` ve `docs/AI_PROMPTS_VE_METODOLOJI.md` dosyalarına bakabilirsiniz.

---

## 11. Bilinen Sorunlar ve Kısıtlar

1. **Sosyal Medya EXIF Temizliği:** WhatsApp, Instagram veya X gibi platformlardan indirilen görsellerde meta veriler platform tarafından otomatik silindiği için EXIF Laboratuvarı bu görsellerden GPS çıkaramaz; sistem bunu kullanıcıya adli bütünlük uyarısı olarak bildirir.
2. **Ücretsiz API Hız Limitleri:** GitHub Public API (saatte 60 kimliksiz istek) ve Nominatim (saniyede 1 istek) ücretsiz kullanım limitlerine tabidir.
3. **Statik Hosting Kısıtı:** GitHub Pages sunucu taraflı Python/CLI OSINT araçları çalıştırmadığı için ağır CLI araçları yerine tarayıcı içi analiz (`exifr`, `Web Crypto`), pasif açık API'ler ve Supabase RPC/Edge Functions mimarisi tercih edilmiştir.
4. **Telif ve Hukuk Sınırı:** Eğitim Kütüphanesi'ndeki kurum raporları 5846 sayılı FSEK m. 35 uyarınca tam PDF yerine özgün Türkçe özet ve resmi kaynak bağlantısı olarak sunulmaktadır; tüm vaka senaryoları KVKK ve TCK m. 132–136'ya uygun biçimde sentetiktir.

---

## 12. Ekip ve İş Bölümü

Bu proje **bireysel** olarak geliştirilmiştir.

| Ad Soyad | Bölüm | Üstlenilen Görevler |
| :--- | :--- | :--- |
| **Hanefi Emre Sağır** | Arka Yüz Yazılım Geliştirme | Proje fikri ve gereksinim analizi, YZ yönlendirme ve mimari kararlar, ön yüz geliştirme (React/TypeScript/Tailwind), 8 interaktif OSINT vakası ve 5 müfredat modülü içeriği, Supabase PostgreSQL / RLS / `verify_case_answer` RPC / Edge Function kurulumu, GitHub Pages CI/CD yayını ve uçtan uca doğrulama |
