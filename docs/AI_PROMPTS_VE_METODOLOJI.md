# YZ Destekli Geliştirme Metodolojisi, Sistem Prompt'ları ve Teknik Karar Günlüğü

Bu belge, **OSINT Akademi** projesinin "Yazılım Mühendisliği ve YZ Destekli Geliştirme" sürecini şeffaf biçimde dokümante eder.

---

## 1. Mimari Evrim ve YZ Yönlendirme Kararları

1. **İlk Fikirden Ürün Mimarisine Geçiş:**
   - Başlangıçta GitHub'daki açık kaynak Python/Go CLI OSINT araçlarını (`Sherlock`, `Holehe`, `theHarvester`) bir web sitesine bağlamak değerlendirildi.
   - YZ ile yapılan mimari analiz sonucunda CLI araçlarının statik GitHub Pages üzerinde çalışamayacağı, aktif taramanın KVKK/TCK ve hosting ban riskleri doğuracağı belirlendi.
   - Karar: **"Hedef tarayan değil, güvenli ve etkileşimli biçimde OSINT öğreten + tarayıcı içi EXIF/pasif API analizi sunan"** hibrit **React (GitHub Pages) + Supabase (PostgreSQL, Auth, RPC, Edge Functions)** mimarisine geçildi.
2. **Güvenlik Tasarımı (F12 Hilesi & Anahtar Koruması):**
   - İstemci tarafı cevap kontrolünün `F12` ile atlatılabileceği öngörülerek `case_secrets` tablosunda RLS ile `SELECT` kapatıldı ve `verify_case_answer` `SECURITY DEFINER` RPC fonksiyonu tasarlandı.
   - `GEMINI_API_KEY` gizliliği için `supabase/functions/ai-mentor/index.ts` Deno Edge Function'ı yazıldı; kesintisiz kullanıcı deneyimi için 3 katmanlı fallback (Edge Function → BYOK → Yerel Sokrates) kuruldu.
3. **Kapsam Genişletme ve Müfredat Entegrasyonu:**
   - İlk 5 vakalık prototip kullanıcı gözüyle incelendiğinde arayüz sade bulundu; bunun üzerine taktiksel HUD Dashboard, her kategoriye özel SVG önizlemeler (`CaseVisualThumb.tsx`), 3 yeni vaka (ADS-B Havacılık, GitHub Commit Sızıntısı, Hex/ROT13 Adli Analiz) ve `Tatbikat & Araçlar` (`/arcade`) merkezi eklendi.
   - Resmi kurum doktrinleri (ODNI/CIA, USOM/7545, Europol SIRIUS, ENISA, CISA, Berkeley Protokolü, KVKK/TCK/FSEK) FSEK m. 35'e uygun özgün Türkçe özetlerle 5 modüllü `Eğitim Kütüphanesi`ne (`/library`) dönüştürüldü.

---

## 2. Kullanılan YZ Araçları, Bağlam Yönetimi ve Doğrulama

- **Ajan İş Akışları:** Çok adımlı geliştirme görevleri adım planlaması ile parçalandı; kodlama sonrası tarayıcı otomasyon alt-ajanı (`browser` subagent) ile gerçek tarayıcıda uçtan uca akış testleri yürütüldü.
- **Bağlam (Context) Yönetimi:** Uzun geliştirme oturumları arasında bağlam kaybını önlemek için proje kararlarını, dosya haritasını ve kalan görevleri içeren devir dokümanı (`PROJECT_HANDOFF.md`) ve proje kuralları (`AGENTS.md`) oluşturuldu.
- **Maliyet ve Token Disiplini:** Tüm harici servisler (GitHub Pages, Supabase Free Tier, OpenStreetMap/Nominatim, Open-Meteo, Google DoH, GitHub Public API, Gemini Free Tier) 0 TL bütçeyle seçildi.

---

## 3. Uygulama İçi Sistem Prompt'u (AI OSINT Mentor)

`supabase/functions/ai-mentor/index.ts` içinde kullanılan Sokrates usulü sistem prompt'u:

```text
Sen "OSINT Akademi" platformunda görev yapan Sokrates usulü bir dijital istihbarat (OSINT) eğitmenisin.
Görevin: Öğrenciye vakanın cevabını ASLA doğrudan söylemeden, dikkat etmesi gereken görsel/teknik ipuçlarına yönlendirici sorular sormak ve açık kaynak istihbarat metodolojisini öğretmektir.
Yanıtların Türkçe, kısa (en fazla 3-4 cümle), motive edici ve eğitici olsun.

Aktif Vaka: ${caseTitle}
Vaka Özeti: ${caseBrief}
Mevcut İpuçları Bağlamı: ${cluesSummary}
```

---

## 4. Karşılaşılan Hatalar, Halüsinasyonlar ve Çözümleri

| Sorun / Bulgu | Kök Neden | Uygulanan Çözüm |
| :--- | :--- | :--- |
| `npm install` sırasında `@types/react-dom@^18.3.18` bulunamadı hatası | YZ tarafından var olmayan bir yama sürümü yazılması | `package.json` içinde `@types/react` ve `@types/react-dom` sürümleri `^18.3.0` olarak düzeltildi. |
| `import.meta.env` TypeScript derleme hatası (`TS2339`) | Vite ortam tip tanımının eksik olması | `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) eklendi. |
| `1146px` genişlikte üst menünün çok satıra taşması | Uzun başlık/buton padding ve `whitespace-nowrap` eksikliği | Tarayıcı test ekran görüntüsüyle tespit edilip `Layout.tsx` tek satıra sığacak biçimde yeniden düzenlendi. |
| Canlı Supabase'de sayfa yenilenince XP'nin `0`'a dönmesi (`42501 permission denied`) | Yeni Supabase projelerinde *Grant API access automatically* kapalı olduğu için `anon`/`authenticated` tablo `GRANT` yetkilerinin olmaması | `curl` ile PostgREST yanıtından `42501` kodu tespit edildi; `supabase/schema.sql` içine açık `GRANT` ve `GRANT EXECUTE` ifadeleri eklenerek canlı kalıcılık doğrulandı. |
| GitHub Pages `deploy` işinin ilk çalışmada `404` vermesi | `.github/workflows/deploy.yml` dosyasının `Settings > Pages > Source: GitHub Actions` açılmadan önce tetiklenmesi | Pages kaynağı `GitHub Actions` olarak etkinleştirilip iş akışı yeniden çalıştırıldı (`Success`). |
