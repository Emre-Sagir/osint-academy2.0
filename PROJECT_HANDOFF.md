# OSINT Akademi — Proje Bağlam ve Devir Dokümanı (AI Handoff)

> **Kullanım:** Bu dosyayı yeni bir yapay zekâ sohbetine yüklediğinde veya yapıştırdığında; projenin amacını, ders şartlarını, mimarisini, dosya yapısını, veritabanını ve kalan adımları eksiksiz anlayacaktır.

---

## 1. Proje Özeti ve Ders Bağlamı

- **Ders:** YZ Destekli Kodlama / Yapay Zeka ile Yazılım Geliştirme
- **Proje Adı:** **OSINT Akademi** *(Dijital Dedektiflik & Açık Kaynak İstihbarat Eğitim Platformu)*
- **Konum:** `/home/mintders/.gemini/antigravity/scratch/osint-academy`
- **Ana Kararlar (Neden Bu Mimari Seçildi?):**
  1. İlk fikir olan GitHub CLI OSINT araçlarını (`Sherlock`, `Holehe` vb.) sunucuda çalıştırmak; statik GitHub Pages kısıtı, Docker/VPS ihtiyacı ve API/yasal riskler nedeniyle elendi.
  2. Bunun yerine **"OSINT yapan değil, interaktif biçimde OSINT öğreten + tarayıcı içi güvenli analiz sunan"** dinamik bir web platformuna geçildi.
  3. **GitHub Pages + Supabase** ikilisi seçildi: Frontend tamamen statik build (`dist/`) ile GitHub Pages'te yayınlanır; veritabanı, kullanıcı oturumu, sunucu taraflı cevap doğrulama (RPC) ve AI proxy (Edge Function) Supabase üzerinde çalışır.

---

## 2. Ders Yönergesi Gereksinimleri

1. **Zorunlu Canlı Web Sitesi & Ekip Künyesi:** Herkese açık canlı URL (GitHub Pages) + sitede projenin tanıtımı ve tüm ekip üyelerinin **Ad, Soyad, Bölüm** bilgileri yer almalıdır. *(Not: Ekip künyesi henüz kullanıcıdan bilgi beklenildiği için koda eklenmemiştir — sonraki öncelikli iştir.)*
2. **Dinamik Web & Sunucu Taraflı İşlem:** Sadece statik arayüz kabul edilmez; aktif veritabanı ve/veya sunucu taraflı işlem şarttır. Supabase (`PostgreSQL` + `Auth` + `verify_case_answer` RPC + `ai-mentor` Edge Function) bu şartı karşılar.
3. **Sunum:** Maksimum 10 dakika; sunum başlıkları: Fikir/problem, hedef kitle, farklılaşma, YZ geliştirme metodolojisi (ajan/model/doğrulama), karşılaşılan sorunlar & çözülemeyen kısıtlar, bütçe (0 TL ücretsiz katmanlar), ekip iş bölümü, gelecek vizyonu.

---

## 3. Teknoloji Yığını

- **Frontend:** React 18, TypeScript, Vite 6 (`base: './'`), Tailwind CSS v4 (`@tailwindcss/vite`), `react-router-dom` v6 (`HashRouter` — GitHub Pages yenileme 404 hatasını önler), `lucide-react`.
- **Tarayıcı İçi OSINT & Harita:** `exifr` (EXIF/GPS çıkarımı), Web Crypto API (`SHA-256`), `leaflet` + OpenStreetMap (özel SVG `L.divIcon` pinleri ile), Nominatim API (ters coğrafi kodlama), Open-Meteo Archive API (tarihsel hava durumu / chronolocation), Google DNS-over-HTTPS (`dns.google`), GitHub Public API.
- **Backend / BaaS:** Supabase (`@supabase/supabase-js`)
  - Auth: Email/Şifre kayıt & giriş.
  - DB Tabloları (`supabase/schema.sql`): `profiles`, `case_secrets` (RLS ile istemci `SELECT` kapalı), `case_submissions`, `exif_lab_logs`.
  - Sunucu Taraflı Fonksiyonlar: `handle_new_user()` trigger, `verify_case_answer(p_case_id, p_answer, p_hints_used)` `SECURITY DEFINER` RPC, `supabase/functions/ai-mentor/index.ts` (Deno Edge Function -> Gemini API).
- **Çift Mod (Dual Mode) Desteği:** `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) tanımlı değilse uygulama otomatik **Yerel Demo Modu** (`localStorage`) ile çalışır; tanımlıysa **Supabase Live** moduna geçer.

---

## 4. Dosya Haritası

```text
osint-academy/
├── .github/workflows/deploy.yml   # GitHub Actions -> GitHub Pages otomatik derleme & yayın
├── .env.example                   # VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY şablonu
├── supabase/
│   ├── schema.sql                 # PostgreSQL tabloları, RLS, trigger, verify_case_answer RPC, seed
│   └── functions/ai-mentor/index.ts # Sokrates AI Mentor Deno Edge Function
└── src/
    ├── App.tsx                    # HashRouter rotaları (/, /arcade, /case/:caseId, /exif-lab, /leaderboard, /settings)
    ├── types.ts                   # Tüm TypeScript arayüzleri
    ├── index.css                  # Tailwind v4 + .cyber-grid teması
    ├── context/AuthContext.tsx    # Supabase Auth + Demo Oturum yönetimi
    ├── data/
    │   ├── cases.ts               # 8 interaktif OSINT vakası
    │   └── drills.ts              # Tatbikat soruları (Oltalama hız testi, Dork sprint, Decoder bulmacaları)
    ├── lib/
    │   ├── supabase.ts            # Supabase client + isSupabaseConfigured kontrolü
    │   ├── dataStore.ts           # Supabase Live & Local Demo veri katmanı (CRUD, Leaderboard, XP)
    │   ├── osintTools.ts          # exifr, SHA-256, Nominatim, Open-Meteo, Dork parser, Base64/Hex/ROT13, DoH, GitHub API
    │   └── mentor.ts              # 3 katmanlı AI Mentor (Supabase Edge -> Gemini BYOK -> Yerel Sokrates yedek)
    ├── components/
    │   ├── Layout.tsx             # Tek satırlık üst HUD menü, canlı seviye/XP çubuğu
    │   ├── CaseVisualThumb.tsx    # 8 vaka kategorisi için özel SVG önizlemeler
    │   ├── CaseEvidenceViewer.tsx # Vakaya özel etkileşimli analiz araçları (SVG hotspot, Dork sim, ADS-B, Git diff, Hex/ROT13)
    │   ├── LeafletMap.tsx         # OpenStreetMap harita sarmalayıcısı
    │   └── AiMentorPanel.tsx      # Sokrates AI Mentor sohbet paneli
    └── pages/
        ├── LoginPage.tsx          # Giriş / Kayıt + Tek tıkla Demo girişi
        ├── DashboardPage.tsx      # Hero banner, tamamlama oranı, 4 HUD kart, arama, kategori filtresi, 8 vaka kartı
        ├── CaseDetailPage.tsx     # Vaka brifingi, kanıt aracı, cevap doğrulama, analist notu CRUD, .md rapor indirme
        ├── ArcadePage.tsx         # Tatbikat & Araçlar (Oltalama Hız Testi, Dork Sprint, CyberDecoder, Canlı DNS/GitHub Keşif)
        ├── ExifLabPage.tsx        # Gerçek fotoğraf yükleme, EXIF/GPS/Hava doğrulama ve veritabanı CRUD
        ├── LeaderboardPage.tsx    # Canlı XP Liderlik Tablosu ve rütbe basamakları
        └── SettingsPage.tsx       # Veritabanı durumu ve opsiyonel Gemini API (BYOK) ayarı
```

---

## 5. Mevcut Durum ve Doğrulamalar

- `npm run build` (`tsc -b && vite build`) hatasız geçmektedir.
- Tarayıcı test ajanı ile `http://localhost:5173/` üzerinde uçtan uca test yapıldı:
  - Demo girişi, Dashboard filtre/arama, Vaka #01/#03/#04/#06/#07/#08 etkileşimleri, AI Mentor, EXIF Lab, Tatbikat & Araçlar (`/arcade`), Liderlik Tablosu (`/leaderboard`) ve tek satırlık üst menü yerleşimi konsol hatası olmadan doğrulandı.
  - Yerel test için açılan geliştirme sunucusu sonradan kapatıldı.

---

## 6. Sıradaki Yapılacaklar (TODO)

1. **[Zorunlu - Ders Şartı]** Ekip üyelerinin **Ad, Soyad, Bölüm** bilgileri alınıp giriş ekranı ve uygulama içi **"Proje Hakkında & Ekip"** sayfasına eklenmeli.
2. **[Zorunlu - Ders Şartı]** Ücretsiz **Supabase** projesi açılıp `supabase/schema.sql` çalıştırılmalı; `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değerleri GitHub Secrets'a eklenerek canlı veritabanı aktif edilmeli.
3. **[Opsiyonel AI]** `supabase functions deploy ai-mentor` ve `supabase secrets set GEMINI_API_KEY=...` ile Edge Function canlıya alınabilir.
4. **[GitHub Pages]** Web üzerinden yükleme yaparken `node_modules` ve `dist` hariç tutulmalı; `.github/workflows/deploy.yml` dosyası eklenip **Settings > Pages > Source: GitHub Actions** seçilmeli.
5. **[Sunum]** Yönergedeki 8 başlıklı maksimum 10 dakikalık sunum hazırlanmalı.
