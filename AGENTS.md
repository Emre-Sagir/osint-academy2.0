# AGENTS.md — OSINT Akademi YZ Destekli Geliştirme Kuralları

Bu dosya, **OSINT Akademi** projesinin YZ destekli kodlama sürecinde izlenen mimari kuralları, güvenlik sınırlarını ve doğrulama protokolünü tanımlar.

## 1. Mimari ve Teknoloji Kuralları
- **Frontend:** React 18 + TypeScript (`strict: true`) + Vite 6 (`base: './'`) + Tailwind CSS v4.
- **Yönlendirme:** GitHub Pages uyumluluğu için `BrowserRouter` yerine `HashRouter` kullanılır.
- **Harita:** `Leaflet` marker ikonları üretim derlemesinde kırılmaması için harici PNG yerine inline `L.divIcon` olarak tanımlanır.
- **Veri Katmanı:** Tüm veri erişimi `src/lib/dataStore.ts` üzerinden soyutlanır; Supabase ortam değişkenleri mevcutsa canlı PostgreSQL/RPC, mevcut değilse yerel depolama yedeği çalışır.

## 2. Güvenlik ve Hukuki Sınırlar
- **Gizli Anahtar Yasağı:** `service_role` veya `GEMINI_API_KEY` gibi gizli anahtarlar asla istemci (`src/`) koduna veya `.env.example` dosyasına yazılmaz. İstemcide yalnızca RLS ile korunan `VITE_SUPABASE_ANON_KEY` kullanılır.
- **Sunucu Taraflı Doğrulama:** Vaka cevap anahtarları `public.case_secrets` tablosunda tutulur; bu tabloya istemci `SELECT` izni verilmez. Doğrulama ve XP hesaplaması yalnızca `SECURITY DEFINER` tipindeki `public.verify_case_answer` RPC fonksiyonu üzerinden yapılır.
- **PostgreSQL İzinleri:** Yeni Supabase projelerinde otomatik API erişimi kapalı olabileceğinden `supabase/schema.sql` içinde `anon` ve `authenticated` rolleri için açık `GRANT` ve `GRANT EXECUTE` ifadeleri mutlaka tanımlanır.
- **KVKK, TCK ve 5846 FSEK Uyumu:**
  - Gerçek kişilere ait kişisel veri, aktif ağ/port tarama veya izinsiz veri kazıma (scraping) kodlanmaz; tüm vakalar sentetiktir.
  - Kurum raporlarının tam PDF'leri barındırılmaz; 5846 sayılı FSEK m. 35 kapsamında özgün Türkçe ders özetleri ve resmi kaynak bağlantıları eklenir.

## 3. Yapay Zekâ Mentor (Sokrates Kuralı)
- `supabase/functions/ai-mentor/index.ts` ve `src/lib/mentor.ts` içindeki AI Mentor, öğrenciye vakanın doğru cevabını **asla doğrudan söylemez**; yalnızca görsel/teknik ipuçlarına yönlendirici kısa Türkçe sorular üretir.

## 4. Kod Kalitesi ve Doğrulama Kapısı
- Her değişiklik sonrasında `npm run build` (`tsc -b && vite build`) sıfır hata ile geçmelidir.
- Canlı veya yerel arayüz değişiklikleri tarayıcı üzerinden konsol/ağ hatası, responsive taşma ve sayfa yenileme (`reload`) kalıcılığı açısından doğrulanır.
