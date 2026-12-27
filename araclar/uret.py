"""sorular.txt, kartlar.txt, Ders 11 ve PLAN'dan sorular.js, kartlar.js, derslerdeki testler, hızlı hazırlık dersi ve planı üretir.
Çalıştır: python3 araclar/uret.py"""
import html, json, pathlib, random, re

KOK = pathlib.Path(__file__).resolve().parent.parent
DEPO = 'https://github.com/metinemredonmez/muyyes/blob/main/'
D = 'dersler/'
# (gün, yapılacak iş, kelime grubu). [yazı](dosya) bağlantıları iki biçime de çevrilir.
PLAN = [
 ('28 Ara Pzt', f'YADYO’yu ara. [Ders 1: Sınav haritası]({D}01-sinav-haritasi.md), sonra **1. deneme**: [Deneme.pdf](Deneme.pdf) ve [Writing.pdf](Writing.pdf) (okul üniforması konusu)', '1'),
 ('29 Ara Sal', f'Yanlış analizi, [Ders 2: Zamanlar]({D}02-zamanlar.md)', '2'),
 ('30 Ara Çar', f'[Ders 3: Bağlaçlar]({D}03-baglaclar.md) ve 1 okuma metni', '3'),
 ('31 Ara Per', f'[Ders 10: Yazma]({D}10-yazma.md), 1 giriş ve 1 gelişme paragrafı', '4'),
 ('1 Oca Cum', f'[Ders 9: Dinleme]({D}09-dinleme.md) ve [Ders 6]({D}06-bosluk-doldurma-kelime.md) Test 1', '5'),
 ('2 Oca Cmt', '**2. essay**, 50 dk: küresel ısınma. Ardından 1 dinleme', '6'),
 ('3 Oca Paz', 'Tekrar, yarım gün dinlenme', '1–6'),
 ('4 Oca Pzt', f'[Ders 4: Modals ve yakın anlam]({D}04-modals-yakin-anlam.md)', '7'),
 ('5 Oca Sal', f'[Ders 8: Okuma]({D}08-okuma.md)', '8'),
 ('6 Oca Çar', f'[Ders 7: Cümle ve diyalog]({D}07-cumle-diyalog.md) ve 1 dinleme', '9'),
 ('7 Oca Per', '**3. essay**, 50 dk: üniversitede yapay zekâ. Ardından 1 okuma metni', '10'),
 ('8 Oca Cum', f'[Ders 5: If, passive, relative]({D}05-if-passive-relative.md). Saat ve salon duyurusunu kontrol et', '7–10'),
 ('9 Oca Cmt', f'[Ders 6]({D}06-bosluk-doldurma-kelime.md) Test 2 ve 3', 'hepsi'),
 ('10 Oca Paz', f'**2. deneme**: [Test.html](Test.html) ya da [yazılı hali]({D}12-deneme-2.md), 4. essay ile birlikte', '–'),
 ('11–12 Oca', 'En düşük iki bölümünün derslerini ve testlerini yeniden çöz', 'yanlışlar'),
 ('13 Oca Çar', '**5. essay** (çevrimiçi eğitim) ve [100_sample_exam.pdf](100_sample_exam.pdf) metin I ve II. Metin III ilk denemeyle aynı', 'yanlışlar'),
 ('14 Oca Per', 'Hafif tekrar. Kimlik, kalem, silgi, salon. Erken uyu', '–'),
 ('15 Oca Cum', '**SINAV**', '–'),
]

def kontrol(kosul, mesaj):
    if not kosul: raise ValueError(mesaj)

def oku(metin):
    setler, s, soru, blok = [], None, None, None
    for ham in metin.splitlines():
        l = ham.strip()
        if not l or l.startswith('// '): continue
        if blok:
            kontrol(not l.startswith(('## ', '@')) or l == '@son', f'@son eksik: {s["id"]}')
            if l == '@son': blok = None
            else: s[blok].append(l)
        elif l.startswith('## '):
            k, b = (x.strip() for x in l[3:].split('|'))
            s = {'id': k, 'baslik': b, 'metin': [], 'dinle': [], 'ceviri': [], 'sorular': []}; setler.append(s); soru = None
        elif l in ('@metin', '@dinle', '@ceviri'): blok = l[1:]
        elif l[:2] in ('* ', '- ', '> ', '= ') and soru is None: raise ValueError(f'sorusuz satır: {l}')
        elif l[:2] == '* ':
            kontrol(soru['dogru'] is None, f'iki doğru şık: {soru}'); soru['dogru'] = l[2:]; soru['siklar'].append(l[2:])
        elif l[:2] == '- ': soru['siklar'].append(l[2:])
        elif l[:2] == '> ': soru['neden'] = l[2:]
        elif l[:2] == '= ': soru['tr'] = l[2:]
        else:
            soru = {'kok': l.replace(' // ', '\n'), 'siklar': [], 'dogru': None, 'neden': '', 'tr': ''}; s['sorular'].append(soru)
    kontrol(blok is None, '@son eksik'); idler = [s['id'] for s in setler]; kontrol(len(idler) == len(set(idler)), 'aynı test iki kez')
    for s in setler:
        kontrol(s['sorular'], f'soru yok: {s["id"]}')
        kontrol(len(s['ceviri']) == len(s['metin'] + s['dinle']), f'çeviri paragraf sayısı tutmuyor: {s["id"]}')
        for i, q in enumerate(s['sorular'], 1):
            m = re.fullmatch(r'\((\d+)\)', q['kok']); kontrol(not m or int(m[1]) == i and any(f'({i}) ____' in p for p in s['metin']), f'boşluk numarası: {s["id"]} {i}')
            n = 3 if s['dinle'] else 4
            kontrol(q['dogru'] and q['neden'] and q['tr'] and len(q['siklar']) == n == len(set(q['siklar'])), f'{s["id"]}: {q}')
            random.Random(s['id'] + q['kok']).shuffle(q['siklar'])
            q['dogru'] = q['siklar'].index(q['dogru'])
    return setler

kacis = lambda t: html.escape(t, quote=False).replace('_', r'\_').replace('*', r'\*')

def md(s, bas):
    c = []
    if s['metin']: c += ['\n\n'.join('> ' + kacis(p) + '\n>' for p in s['metin']).replace('\n>\n\n>', '\n>\n>').rstrip('\n>'), '']
    if s['ceviri'] and s['metin']: c += ['<details>', '<summary>Metnin Türkçesi (önce kendin oku)</summary>', '', '\n\n'.join(kacis(p) for p in s['ceviri']), '', '</details>', '']
    cevap = []
    for i, q in enumerate(s['sorular'], bas):
        bosluk = re.fullmatch(r'\(\d+\)', q['kok'])
        kok = '' if bosluk else ' ' + '  \n'.join(kacis(x) for x in q['kok'].split('\n'))
        sik = [f'{"ABCD"[j]}) {kacis(o)}' for j, o in enumerate(q['siklar'])]
        c += [f'**{i}.** ' + ' · '.join(sik) if bosluk else f'**{i}.**{kok}\n\n' + '  \n'.join(sik), '']
        cevap.append(f'{i}. **{"ABCD"[q["dogru"]]}** · {kacis(q["neden"])}' + (f'<br>*Türkçesi:* {kacis(q["tr"])}' if q['tr'] else ''))
    if s['dinle']: c += ['<details>', '<summary>Dinleme metni (çözdükten sonra aç)</summary>', '', '\n\n'.join(f'{kacis(p)}<br>*{kacis(t)}*' for p, t in zip(s['dinle'], s['ceviri'])), '', '</details>', '']
    c += ['<details>', '<summary>Cevaplar ve nedenleri</summary>', '', '\n'.join(cevap), '', '</details>']
    return '\n'.join(c)

def doldur(yol, desen, uret):
    t = yol.read_text(encoding='utf-8'); y, n = re.subn(desen, uret, t, flags=re.S)
    yol.write_text(y, encoding='utf-8'); return n

setler = oku((KOK / 'araclar/sorular.txt').read_text(encoding='utf-8'))
kontrol(sum(len(s['sorular']) for s in setler) == 165, 'README ile soru sayısı uyuşmuyor')
kontrol(sum(len(s['ceviri']) for s in setler) == 49, 'PROJE ile çevrilmiş paragraf sayısı uyuşmuyor')
(KOK / 'sorular.js').write_text('// araclar/uret.py üretir, elle değiştirme.\nconst SETLER = ' + json.dumps(setler, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
ad = {s['id']: s for s in setler}; kullanilan = []
for b in ('d2-a d2-b', 'd2-r1 d2-r2 d2-r3', 'd2-l1 d2-l2 d2-l3'):
    kontrol(sum(len(ad[i]['sorular']) for i in b.split()) == 20, f'denemede 20 soru olmalı: {b}')
def test(m):
    kullanilan.append(m[1])
    return f'<!-- test:{m[1]}{m[2] or ""} -->\n\n{md(ad[m[1]], int((m[2] or " start=1").split("=")[1]))}\n\n<!-- /test -->'
for f in sorted((KOK / 'dersler').glob('*.md')):
    doldur(f, r'<!-- test:([\w-]+)( start=\d+)? -->.*?<!-- /test -->', test)
kontrol(sorted(kullanilan) == sorted(ad), f'derslerde eksik test: {set(ad) ^ set(kullanilan)}')

# Hızlı hazırlık kartları: bölüm kartları kartlar.txt'den, kelimeler Ders 11'in tablolarından
desteler = []
for l in (KOK / 'araclar/kartlar.txt').read_text(encoding='utf-8').splitlines():
    if not l.strip() or l.startswith('// '): continue
    if l.startswith('## '): k, b = (x.strip() for x in l[3:].split('|')); desteler.append({'id': k, 'baslik': b, 'taktik': [], 'kartlar': []})
    elif l.startswith('! '): desteler[-1]['taktik'].append(l[2:])
    else:
        a = [x.strip() for x in l.split('|')]; kontrol(len(a) == 4 and a[0] and a[1] and a[3], f'kart: {l}'); desteler[-1]['kartlar'].append(a)
for no, b, govde in re.findall(r'^## (\d+)\. (.+?) \(.+?\)\n(.*?)(?=^## )', (KOK / 'dersler/11-kelime-listesi.md').read_text(encoding='utf-8'), re.S | re.M):
    a = [[x.strip().replace('~~', '') for x in l.strip('| ').split('|')] for l in govde.splitlines() if l.startswith('| ')][1:]
    yanlis = 'Sanılan' in govde
    kontrol(len(a) == 10 and all(len(x) == (3 if yanlis else 4) and all(x) for x in a), f'kelime grubu {no}')
    kartlar = [[k, t, '', f'Karıştırma: {not_}'] for k, t, not_ in a] if yanlis else a
    desteler.append({'id': f'kelime-{no}', 'baslik': f'{no}. {b}', 'taktik': [], 'kartlar': kartlar})
kontrol(sum(len(d['kartlar']) for d in desteler[:4]) == 114, 'README ile bölüm kartı sayısı uyuşmuyor')
kontrol(len(desteler) == 14, 'deste sayısı'); [kontrol(len({c[0] for c in d['kartlar']}) == len(d['kartlar']), f'aynı kart iki kez: {d["id"]}') for d in desteler]
(KOK / 'kartlar.js').write_text('// araclar/uret.py üretir, elle değiştirme.\nconst DESTELER = ' + json.dumps(desteler, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
h = '# Hızlı hazırlık\n\nHer bölümden önce 10 dakika oku. Kartlı hali: `Hizli.html` (bilgisayarda aç). Kelimeler [Ders 11](11-kelime-listesi.md)\'de.\n'
for d in desteler[:4]:
    h += f'\n## {d["baslik"]}\n\n' + ''.join(f'- {t}\n' for t in d['taktik']) + '\n| İngilizce | Türkçe | Örnek ya da taktik |\n|---|---|---|\n'
    h += ''.join(f'| **{kacis(a)}** | {kacis(b)} | {kacis(c) + "<br>" if c else ""}{kacis(e)} |\n' for a, b, c, e in d['kartlar'])
(KOK / 'dersler/13-hizli-hazirlik.md').write_text(h, encoding='utf-8')

def baglanti(m):
    hedef = DEPO + m[2] if m[2].endswith('.md') else m[2]
    return f'<a href="{hedef}" target="_blank">{m[1]}</a>'
def web(t): return re.sub(r'\[(.+?)\]\((.+?)\)', baglanti, re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t))
for _, t, _ in PLAN:
    for h in re.findall(r'\]\((.+?)\)', t): kontrol((KOK / h).exists(), h)
tablo = '| Gün | Ne yapılacak | Kelime grubu |\n|---|---|---|\n' + ''.join(f'| {g} | {t} | {k} |\n' for g, t, k in PLAN)
n = doldur(KOK / 'README.md', r'<!-- plan -->.*?<!-- /plan -->', lambda m: f'<!-- plan -->\n{tablo}<!-- /plan -->'); kontrol(n == 1, 'README planı')
satir = '<tr><th scope="col">Gün</th><th scope="col">Ne yapılacak</th><th scope="col">Kelime</th></tr>' + ''.join(f'<tr><th scope="row">{g}</th><td>{web(t)}</td><td>{k}</td></tr>' for g, t, k in PLAN)
n = doldur(KOK / 'Basla.html', r'<table>.*?</table>', lambda m: f'<table>{satir}</table>'); kontrol(n == 1, 'Basla planı')
print(len(desteler), 'deste,', sum(len(d['kartlar']) for d in desteler), 'kart;', len(setler), 'test,', sum(len(s['sorular']) for s in setler), 'soru; doğru şık dağılımı', [sum(q['dogru'] == i for s in setler for q in s['sorular']) for i in range(4)])
