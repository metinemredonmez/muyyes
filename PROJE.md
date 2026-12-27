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
| Hızlı hazırlık kartları ve cümle arama | `Hizli.html`, `araclar/kartlar.txt` | Hazır |
| Kaynaklar | `KAYNAKLAR.md` | 27 Aralık 2026'da tarandı |

Soru ya da plan değişince: `python3 araclar/uret.py`

## Kararlar

- Gerçek geçmiş sınav yayımlanmadığı için sorular 2021 resmi örneğinin **tiplerine** göre özgün yazıldı.
- Kurs sitelerindeki "çıkmış sorular" doğrulanamadığı için alınmadı.
- İkinci denemenin kayıtları ses dosyası değil, tarayıcının kendi İngilizce sesiyle okunur.
- `Test.html`'deki cevaplar ve puanlar yalnız kullanıcının tarayıcısında tutulur (localStorage).

## Bilinen eksikler

- 2026-2027 kış duyurusu 27 Aralık'ta sitede yoktu: saat, salon, katılım şartı ve son tarih YADYO'dan öğrenilmeli.
- İkinci denemenin zorluğu gerçek sınavla karşılaştırılmadı.
- Bilgisayar sesi gerçek sınavdaki insan sesinin yerini tutmaz.
- `Basla.html`'deki essay tarayıcıda saklanır (tek yazı), 1. denemenin cevapları saklanmaz.
