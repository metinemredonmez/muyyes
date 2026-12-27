# MÜYYES İngilizce eğitimi

**Sınav: 15 Ocak 2027 Cuma** · Baraj 60/100 · Hedef 70 · Başlangıç 28 Aralık

18 günlük, günde yaklaşık 2 saatlik eğitim: 12 ders, 165 özgün soru, 2 deneme, 5 essay ve 214 hızlı hazırlık kartı. Her sorunun ve metnin Türkçesi var.

> **Önce bunu hallet.** Kış sınavına girmek geçen yıl şarta bağlıydı. Yeni kayıtlı öğrenciler 29 Aralık–9 Ocak arasında katılım formu doldurdu; 1. dönem ortalamasının en az 60 olması ve devamsızlıktan kalmamak gerekiyordu. Eski kayıtlılar güz harç borcunu 7 Ocak'a kadar ödedi. ([geçen yılın duyurusu](https://ydil.marmara.edu.tr/notice/2025-2026-muyyes-kis-duyurusu)) Bu yılın duyurusu 27 Aralık'ta sitede bulunamadı. Şartları ve son tarihi [YADYO](https://ydil.marmara.edu.tr/)'ya sor.

## Günlük plan

Hazırlıkta okuyorsan 29–31 Aralık'ta 2. ara sınavın var. Önce ona çalış, bu üç dersi 1–3 Ocak'a kaydır.

<!-- plan -->
| Gün | Ne yapılacak | Kelime grubu |
|---|---|---|
| 28 Ara Pzt | YADYO’yu ara. [Ders 1: Sınav haritası](dersler/01-sinav-haritasi.md), sonra **1. deneme**: [Deneme.pdf](Deneme.pdf) ve [Writing.pdf](Writing.pdf) (okul üniforması konusu) | 1 |
| 29 Ara Sal | Yanlış analizi, [Ders 2: Zamanlar](dersler/02-zamanlar.md) | 2 |
| 30 Ara Çar | [Ders 3: Bağlaçlar](dersler/03-baglaclar.md) ve 1 okuma metni | 3 |
| 31 Ara Per | [Ders 10: Yazma](dersler/10-yazma.md), 1 giriş ve 1 gelişme paragrafı | 4 |
| 1 Oca Cum | [Ders 9: Dinleme](dersler/09-dinleme.md) ve [Ders 6](dersler/06-bosluk-doldurma-kelime.md) Test 1 | 5 |
| 2 Oca Cmt | **2. essay**, 50 dk: küresel ısınma. Ardından 1 dinleme | 6 |
| 3 Oca Paz | Tekrar, yarım gün dinlenme | 1–6 |
| 4 Oca Pzt | [Ders 4: Modals ve yakın anlam](dersler/04-modals-yakin-anlam.md) | 7 |
| 5 Oca Sal | [Ders 8: Okuma](dersler/08-okuma.md) | 8 |
| 6 Oca Çar | [Ders 7: Cümle ve diyalog](dersler/07-cumle-diyalog.md) ve 1 dinleme | 9 |
| 7 Oca Per | **3. essay**, 50 dk: üniversitede yapay zekâ. Ardından 1 okuma metni | 10 |
| 8 Oca Cum | [Ders 5: If, passive, relative](dersler/05-if-passive-relative.md). Saat ve salon duyurusunu kontrol et | 7–10 |
| 9 Oca Cmt | [Ders 6](dersler/06-bosluk-doldurma-kelime.md) Test 2 ve 3 | hepsi |
| 10 Oca Paz | **2. deneme**: [Test.html](Test.html) ya da [yazılı hali](dersler/12-deneme-2.md), 4. essay ile birlikte | – |
| 11–12 Oca | En düşük iki bölümünün derslerini ve testlerini yeniden çöz | yanlışlar |
| 13 Oca Çar | **5. essay** (çevrimiçi eğitim) ve [100_sample_exam.pdf](100_sample_exam.pdf) metin I ve II. Metin III ilk denemeyle aynı | yanlışlar |
| 14 Oca Per | Hafif tekrar. Kimlik, kalem, silgi, salon. Erken uyu | – |
| 15 Oca Cum | **SINAV** | – |
<!-- /plan -->

**Her gün ilk 10 dakika:** `Hizli.html` ile o günün kelime grubu ve bir bölümün kartları. Telefonda: [Hızlı hazırlık](dersler/13-hizli-hazirlik.md) ve [Ders 11](dersler/11-kelime-listesi.md).

## Kurulum

Kurulacak program, `.env` ya da sertifika yok. Depoyu çek, `Hizli.html`, `Test.html` ve `Basla.html` dosyalarını tarayıcıda aç:

```bash
gh repo clone metinemredonmez/muyyes
```

`araclar/` içindeki soru ya da kartları değiştirdiysen `python3 araclar/uret.py` çalıştır. Hatalı içerikte durur, doğruysa sayfaları ve dersleri yeniden üretir.

## Dersler

| Ders | Konu | Test |
|---|---|---|
| [1](dersler/01-sinav-haritasi.md) | Sınav haritası ve taktik | – |
| [2](dersler/02-zamanlar.md) | Zamanlar | 12 soru |
| [3](dersler/03-baglaclar.md) | Bağlaçlar | 12 soru |
| [4](dersler/04-modals-yakin-anlam.md) | Modals ve yakın anlam | 12 soru |
| [5](dersler/05-if-passive-relative.md) | If, passive, relative | 14 soru |
| [6](dersler/06-bosluk-doldurma-kelime.md) | Boşluk doldurma ve kelime | 30 soru |
| [7](dersler/07-cumle-diyalog.md) | Cümle ve diyalog tamamlama | 18 soru |
| [8](dersler/08-okuma.md) | Okuma | 7 soru |
| [9](dersler/09-dinleme.md) | Dinleme | kayıt listesi |
| [10](dersler/10-yazma.md) | Yazma | 5 konu, 2 örnek essay |
| [11](dersler/11-kelime-listesi.md) | Kelime listesi | 10 grup |
| [12](dersler/12-deneme-2.md) | 2. deneme | 60 soru + essay |
| [Hızlı](dersler/13-hizli-hazirlik.md) | Her bölüm için kalıplar, soru kökleri ve Türkçeleri | 114 kart |

## Nasıl çalışılır

- **GitHub'da:** derslere tıkla, oku, testi çöz. Cevaplar gizlidir, üstüne basınca açılır.
- **Bilgisayarda:** Code → Download ZIP, sonra `Basla.html` (1. deneme, sayaç, essay) `Test.html` (bütün testler, dinleme, puan) ve `Hizli.html` (kartlar, cümle arama) dosyalarını tarayıcıda aç. GitHub bu dosyaların yalnız kodunu gösterir.

## Resmi örnekler

- [Deneme.pdf](Deneme.pdf) (cevaplar bölüm sonlarında), kayıtları [A.mp3](A.mp3), [B.mp3](B.mp3), [C.mp3](C.mp3)
- [Writing.pdf](Writing.pdf) · [100_sample_exam.pdf](100_sample_exam.pdf) ve [anahtarı](100_sample_exam_key.pdf)
- [Kis2026.pdf](Kis2026.pdf): geçen yılın yönergesi

Bu dosyalar Marmara Üniversitesi Yabancı Diller Yüksekokulu'na aittir, kişisel çalışma için burada. Bütün kaynaklar: [KAYNAKLAR.md](KAYNAKLAR.md)
