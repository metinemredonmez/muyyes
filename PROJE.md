# Proje notları

Kişisel sınav çalışma deposu. Sunucu, hesap ve yönetim paneli yok; her şey dosyadan çalışır.

## Envanter

| Parça | Nerede | Durum |
|---|---|---|
| Günlük plan | `README.md`, `Basla.html` | Hazır, ikisi de `araclar/uret.py` içindeki PLAN'dan üretilir |
| 12 ders | `dersler/` | Hazır |
| 165 özgün soru | `araclar/sorular.txt` | Hazır |
| 1. deneme (resmi örnek), sayaç, essay alanı | `Basla.html` | Hazır |
| Konu testleri, 2. deneme, dinleme, puan | `Test.html` | Hazır |
| Türkçe anlamlar (165 soru, 49 paragraf) | `araclar/sorular.txt` | Hazır |
| Resmî örneklerin okuma parçaları, soruları ve doğru yanıtlarının Türkçesi | `Basla.html#turkce` | 60 + 40 soru |
| Yazma konuları ve iki örnek kompozisyonun Türkçesi | `dersler/10-yazma.md`, `dersler/12-deneme-2.md` | Hazır |
| Hızlı hazırlık kartları ve cümle arama | `Hizli.html`, `araclar/kartlar.txt`, `dersler/11-kelime-listesi.md` | 114 bölüm kartı + 100 kelime kartı |
| Kaynaklar | `KAYNAKLAR.md` | 27 Aralık 2026'da tarandı |

Soruları, kartları, Ders 11 tablolarını veya planı değiştirdiğinde `python3 araclar/uret.py` çalıştır. Sayfaları kullanmak için HTML dosyalarını doğrudan açabilirsin.

## Kararlar

- Gerçek geçmiş sınav yayımlanmadığı için sorular 2021 resmi örneğinin **tiplerine** göre özgün yazıldı.
- Kurs sitelerindeki "çıkmış sorular" doğrulanamadığı için alınmadı.
- Birinci denemenin A, B ve C kayıtlarını `Basla.html` içinde veya `Test.html` listesinden açabilirsin. Her kaydı iki kez dinle. Resmî örneklerin Türkçe açıklamaları kişisel çalışma amaçlıdır.
- İkinci denemenin metinlerini tarayıcının İngilizce sesi iki kez okur. Ses kesilirse aynı cümle bir kez daha denenir.
- `Test.html` cevapları ve puanları, kart ilerlemesi ve essay bu tarayıcıya kaydedilir (localStorage). Tarayıcı kayda izin veriyorsa 50 ve 60 dakikalık sayaçlar aynı sekmede yenileme sonrasında da devam eder (sessionStorage).

## Bilinen eksikler

- 2026-2027 kış duyurusu 27 Aralık'ta sitede yoktu: saat, salon, katılım şartı ve son tarih YADYO'dan öğrenilmeli.
- İkinci denemenin zorluğu gerçek sınavla karşılaştırılmadı.
- Bilgisayar sesi gerçek sınavdaki insan sesinin yerini tutmaz.
- `Basla.html`'deki essay tarayıcıda saklanır (tek yazı), 1. denemenin cevapları saklanmaz.
