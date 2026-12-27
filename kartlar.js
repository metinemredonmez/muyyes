// araclar/uret.py üretir, elle değiştirme.
const DESTELER = [
 {
  "id": "writing",
  "baslik": "Writing",
  "taktik": [
   "5 dakika plan, 38 dakika yazı, 7 dakika kontrol. En az 250 kelime.",
   "Görüş yazısında iki gerekçe ve karşı görüşü ele al. Neden–sonuç yazısında sorunun istediği nedenlere veya sonuçlara odaklan.",
   "Aşağıdaki kalıplardan 8 tanesini ezbere bil, aralarını kendi cümlelerinle doldur."
  ],
  "kartlar": [
   [
    "In my opinion, ...",
    "Bence ...",
    "In my opinion, students should wear a uniform.",
    "Bence öğrenciler üniforma giymeli."
   ],
   [
    "I strongly believe that ...",
    "... olduğuna kesinlikle inanıyorum",
    "I strongly believe that everyone should learn a language.",
    "Herkesin bir dil öğrenmesi gerektiğine kesinlikle inanıyorum."
   ],
   [
    "It is often argued that ...",
    "Sık sık ... olduğu savunulur",
    "It is often argued that phones distract students.",
    "Telefonların öğrencilerin dikkatini dağıttığı sık sık savunulur."
   ],
   [
    "There are two main reasons for this.",
    "Bunun iki ana nedeni var.",
    "More people live in cities now. There are two main reasons for this.",
    "Artık daha çok insan şehirde yaşıyor. Bunun iki ana nedeni var."
   ],
   [
    "The first reason is that ...",
    "İlk neden, ... olmasıdır",
    "The first reason is that public transport is cheap.",
    "İlk neden, toplu taşımanın ucuz olmasıdır."
   ],
   [
    "Another important reason is that ...",
    "Bir diğer önemli neden, ... olmasıdır",
    "Another important reason is that it saves time.",
    "Bir diğer önemli neden, zaman kazandırmasıdır."
   ],
   [
    "For example, ...",
    "Örneğin ...",
    "For example, many students work at weekends.",
    "Örneğin birçok öğrenci hafta sonları çalışıyor."
   ],
   [
    "such as",
    "... gibi (örnek verirken)",
    "Big cities have problems such as traffic and noise.",
    "Büyük şehirlerin trafik ve gürültü gibi sorunları var."
   ],
   [
    "This means that ...",
    "Bu, ... demektir",
    "This means that families spend less time together.",
    "Bu, ailelerin birlikte daha az vakit geçirmesi demektir."
   ],
   [
    "As a result, ...",
    "Bunun sonucunda ...",
    "As a result, the air becomes dirty.",
    "Bunun sonucunda hava kirlenir."
   ],
   [
    "This leads to ...",
    "Bu, ... yol açar",
    "This leads to serious health problems.",
    "Bu, ciddi sağlık sorunlarına yol açar."
   ],
   [
    "One of the main causes of ... is ...",
    "...'in ana nedenlerinden biri ...'dir",
    "One of the main causes of stress is money.",
    "Stresin ana nedenlerinden biri paradır."
   ],
   [
    "This is mainly due to ...",
    "Bu esas olarak ... yüzündendir",
    "This is mainly due to a lack of time.",
    "Bu esas olarak zaman eksikliği yüzündendir."
   ],
   [
    "have a negative effect on",
    "üzerinde olumsuz etkisi olmak",
    "Fast food has a negative effect on our health.",
    "Hazır yemeğin sağlığımız üzerinde olumsuz etkisi var."
   ],
   [
    "play an important role in",
    "önemli rol oynamak",
    "Teachers play an important role in our lives.",
    "Öğretmenler hayatımızda önemli rol oynar."
   ],
   [
    "In addition, ...",
    "Ayrıca ...",
    "In addition, online lessons are cheaper.",
    "Ayrıca çevrimiçi dersler daha ucuz."
   ],
   [
    "On the other hand, ...",
    "Öte yandan ...",
    "On the other hand, living alone can be difficult.",
    "Öte yandan yalnız yaşamak zor olabilir."
   ],
   [
    "Some people think that ... However, ...",
    "Bazı insanlar ... düşünüyor. Ancak ...",
    "Some people think that exams are unfair. However, they are necessary.",
    "Bazı insanlar sınavların adil olmadığını düşünüyor. Ancak sınavlar gerekli."
   ],
   [
    "It is true that ..., but ...",
    "... doğru, ama ...",
    "It is true that cars are fast, but they cause pollution.",
    "Arabaların hızlı olduğu doğru, ama kirliliğe yol açıyorlar."
   ],
   [
    "allow somebody to do something",
    "birinin bir şey yapmasına izin vermek veya olanak sağlamak",
    "The internet allows us to work from home.",
    "İnternet evden çalışmamızı sağlıyor."
   ],
   [
    "It is important to ...",
    "... önemlidir",
    "It is important to sleep well before an exam.",
    "Sınavdan önce iyi uyumak önemlidir."
   ],
   [
    "instead of + Ving",
    "-mek yerine",
    "We should walk instead of driving.",
    "Araba kullanmak yerine yürümeliyiz."
   ],
   [
    "In order to solve this problem, ...",
    "Bu sorunu çözmek için ...",
    "In order to solve this problem, the government should build parks.",
    "Bu sorunu çözmek için hükümet park yapmalı."
   ],
   [
    "If this continues, ...",
    "Bu böyle devam ederse ...",
    "If this continues, many animals will disappear.",
    "Bu böyle devam ederse birçok hayvan yok olacak."
   ],
   [
    "In conclusion, ...",
    "Sonuç olarak ...",
    "In conclusion, the advantages are greater.",
    "Sonuç olarak avantajları daha fazla."
   ],
   [
    "For these reasons, I believe that ...",
    "Bu nedenlerle ... olduğuna inanıyorum",
    "For these reasons, I believe that uniforms are useful.",
    "Bu nedenlerle üniformaların yararlı olduğuna inanıyorum."
   ]
  ]
 },
 {
  "id": "use-of-english",
  "baslik": "Use of English",
  "taktik": [
   "Örnek sınavda 20 soru. Hedefin 20 dakika. Takıldığın soruya 1 dakikadan fazla verme.",
   "Önce boşluktan sonrasına bak: cümle mi, isim mi, fiil mi?",
   "Yakın anlam sorusunda \"oldu mu, olmadı mı?\" diye sor."
  ],
  "kartlar": [
   [
    "Choose the best answer.",
    "En uygun cevabı seç.",
    "",
    "Yönerge cümlesi."
   ],
   [
    "Choose the sentence closest in meaning.",
    "Anlamca en yakın cümleyi seç.",
    "",
    "Kelimelere değil anlama bak."
   ],
   [
    "although + cümle",
    "-e rağmen",
    "Although it was late, he kept working.",
    "Geç olmasına rağmen çalışmaya devam etti."
   ],
   [
    "despite / in spite of + isim",
    "-e rağmen",
    "Despite the rain, we went out.",
    "Yağmura rağmen dışarı çıktık."
   ],
   [
    "however",
    "ancak (iki cümleyi tek başına bağlamaz: nokta koy)",
    "The flat is small. However, it is cheap.",
    "Daire küçük. Ancak ucuz."
   ],
   [
    "whereas",
    "oysa, ise",
    "I like tea, whereas my wife prefers coffee.",
    "Ben çay severim, eşim ise kahveyi tercih eder."
   ],
   [
    "because of / due to + isim",
    "yüzünden",
    "We stayed at home because of the cold.",
    "Soğuk yüzünden evde kaldık."
   ],
   [
    "therefore",
    "bu yüzden (iki cümleyi tek başına bağlamaz: nokta koy)",
    "He was ill. Therefore, he didn't come.",
    "Hastaydı. Bu yüzden gelmedi."
   ],
   [
    "so that + cümle",
    "-sin diye",
    "Speak slowly so that everyone understands.",
    "Herkes anlasın diye yavaş konuş."
   ],
   [
    "unless",
    "-mezse, -medikçe",
    "We'll be late unless we run.",
    "Koşmazsak geç kalırız."
   ],
   [
    "in case",
    "olur da ... diye",
    "Take some money in case you need it.",
    "İhtiyacın olur diye biraz para al."
   ],
   [
    "as long as",
    "şartıyla, -dığı sürece",
    "You can go as long as you call me.",
    "Beni araman şartıyla gidebilirsin."
   ],
   [
    "so + sıfat + that",
    "o kadar ... ki",
    "It was so cold that the lake froze.",
    "O kadar soğuktu ki göl dondu."
   ],
   [
    "too + sıfat + to",
    "-emeyecek kadar",
    "The box is too heavy to carry.",
    "Kutu taşınamayacak kadar ağır."
   ],
   [
    "hardly",
    "neredeyse hiç",
    "I hardly know him.",
    "Onu neredeyse hiç tanımıyorum."
   ],
   [
    "no longer",
    "artık ... değil",
    "She no longer lives here.",
    "Artık burada yaşamıyor."
   ],
   [
    "must have + V3",
    "-miş olmalı",
    "You must have left your keys at home.",
    "Anahtarlarını evde bırakmış olmalısın."
   ],
   [
    "can't have + V3",
    "-miş olamaz",
    "He can't have finished already.",
    "Şimdiden bitirmiş olamaz."
   ],
   [
    "should have + V3",
    "-meliydi (burada geçmişe yönelik eleştiri)",
    "You should have told me.",
    "Bana söylemeliydin."
   ],
   [
    "needn't have + V3",
    "gerek yoktu (ama yaptı)",
    "You needn't have cooked.",
    "Yemek yapmana gerek yoktu."
   ],
   [
    "had better + V1",
    "-se iyi olur",
    "We had better take a taxi.",
    "Taksiye binsek iyi olur."
   ],
   [
    "would rather + V1",
    "-meyi tercih etmek",
    "I'd rather stay at home.",
    "Evde kalmayı tercih ederim."
   ],
   [
    "used to + V1",
    "eskiden yapardı",
    "I used to play the piano.",
    "Eskiden piyano çalardım."
   ],
   [
    "be used to + Ving",
    "-e alışkın olmak",
    "She is used to getting up early.",
    "Erken kalkmaya alışkın."
   ],
   [
    "look forward to + Ving",
    "dört gözle beklemek",
    "I look forward to meeting you.",
    "Sizinle tanışmayı dört gözle bekliyorum."
   ],
   [
    "have something done",
    "bir şeyi yaptırmak",
    "We had the roof repaired.",
    "Çatıyı tamir ettirdik."
   ],
   [
    "the more ..., the more ...",
    "ne kadar ... o kadar ...",
    "The more you read, the more you learn.",
    "Ne kadar çok okursan o kadar çok öğrenirsin."
   ],
   [
    "be responsible for",
    "-den sorumlu olmak",
    "He is responsible for the garden.",
    "Bahçeden o sorumlu."
   ],
   [
    "depend on",
    "-e bağlı olmak",
    "It depends on the weather.",
    "Havaya bağlı."
   ],
   [
    "run out of",
    "-i tükenmek, bitmek",
    "We ran out of time.",
    "Zamanımız bitti."
   ],
   [
    "put off = postpone",
    "ertelemek",
    "They put off the meeting.",
    "Toplantıyı ertelediler."
   ],
   [
    "call off = cancel",
    "iptal etmek",
    "The match was called off.",
    "Maç iptal edildi."
   ]
  ]
 },
 {
  "id": "reading",
  "baslik": "Reading",
  "taktik": [
   "Örnek sınavda 3 metin, 20 soru. Hedefin 40 dakika, metin başına 13.",
   "Başlığa ve paragraf girişlerine göz at. Soruları okuduktan sonra metni ayrıntılı oku. Doğru şık aynı şeyi başka kelimelerle söyler.",
   "all, only, always, never geçen şıktan şüphelen."
  ],
  "kartlar": [
   [
    "What is the main idea of the text?",
    "Metnin ana fikri nedir?",
    "",
    "Bütün paragrafları kapsayan şıkkı seç. En sona bırak."
   ],
   [
    "What is the main purpose of the text?",
    "Metnin ana amacı nedir?",
    "",
    "Yazar ne yapıyor: anlatıyor mu, uyarıyor mu, karşılaştırıyor mu?"
   ],
   [
    "What would be the best title?",
    "En iyi başlık hangisi olur?",
    "",
    "Tek paragrafı anlatan başlık yanlıştır."
   ],
   [
    "According to paragraph 2, ...",
    "2. paragrafa göre ...",
    "",
    "Yalnız o paragrafa bak."
   ],
   [
    "It can be inferred from paragraph 4 that ...",
    "4. paragraftan ... çıkarılabilir",
    "",
    "Doğrudan yazmaz. Metindeki ipuçlarının en güçlü desteklediği şıkkı bul."
   ],
   [
    "The writer suggests that ...",
    "Yazar ... düşündürüyor, ima ediyor",
    "",
    "Doğrudan yazmayabilir, tona bak."
   ],
   [
    "The word \"it\" refers to ...",
    "\"it\" kelimesi ... gösterir",
    "",
    "Şıkkı \"it\" yerine koyup oku."
   ],
   [
    "is closest in meaning to ...",
    "anlamca en yakın olan ...",
    "",
    "Kelimeyi bilmesen de cümledeki sebep ve sonuçtan çıkar."
   ],
   [
    "Which of the following is NOT mentioned?",
    "Hangisinden SÖZ EDİLMEMİŞTİR?",
    "",
    "Üç şıkkı metinde bul, kalan cevaptır."
   ],
   [
    "Which of the following is TRUE?",
    "Hangisi DOĞRUDUR?",
    "",
    "Her şıkkı metinle tek tek karşılaştır."
   ],
   [
    "Why does the writer mention ...?",
    "Yazar neden ...'den söz ediyor?",
    "",
    "Örneğin kendisi değil, desteklediği fikir cevaptır."
   ],
   [
    "point out that",
    "-e dikkat çekmek",
    "Experts point out that sleep is important.",
    "Uzmanlar uykunun önemli olduğuna dikkat çekiyor."
   ],
   [
    "claim that",
    "iddia etmek",
    "The company claims that its product is safe.",
    "Şirket ürününün güvenli olduğunu iddia ediyor."
   ],
   [
    "argue that",
    "savunmak",
    "Some people argue that zoos are cruel.",
    "Bazı insanlar hayvanat bahçelerinin acımasız olduğunu savunuyor."
   ],
   [
    "tend to",
    "-me eğiliminde olmak",
    "Children tend to copy their parents.",
    "Çocuklar anne babalarını taklit etme eğilimindedir."
   ],
   [
    "be regarded as / be seen as",
    "olarak görülmek",
    "He is regarded as a great writer.",
    "Büyük bir yazar olarak görülüyor."
   ],
   [
    "have to do with",
    "ile ilgili olmak",
    "The problem has to do with money.",
    "Sorun parayla ilgili."
   ],
   [
    "rather than",
    "-den çok, yerine",
    "He walks rather than taking the bus.",
    "Otobüse binmek yerine yürüyor."
   ],
   [
    "nevertheless",
    "yine de",
    "It was risky. Nevertheless, they tried.",
    "Riskliydi. Yine de denediler."
   ],
   [
    "moreover",
    "üstelik",
    "The hotel is old. Moreover, it is dirty.",
    "Otel eski. Üstelik kirli."
   ],
   [
    "in fact",
    "aslında",
    "It looks easy. In fact, it is very hard.",
    "Kolay görünüyor. Aslında çok zor."
   ],
   [
    "on average",
    "ortalama olarak",
    "On average, people sleep seven hours.",
    "İnsanlar ortalama olarak yedi saat uyur."
   ],
   [
    "a considerable number of",
    "hatırı sayılır sayıda",
    "A considerable number of shops closed.",
    "Hatırı sayılır sayıda dükkân kapandı."
   ],
   [
    "be at risk",
    "risk altında olmak",
    "Many animals are at risk.",
    "Birçok hayvan risk altında."
   ],
   [
    "take something for granted",
    "bir şeyin değerini bilmemek, hep var sanmak",
    "We take clean water for granted.",
    "Temiz suyu hep var sanıp kıymetini bilmiyoruz."
   ],
   [
    "the consequences of",
    "-in sonuçları",
    "They didn't think about the consequences of their decision.",
    "Kararlarının sonuçlarını düşünmediler."
   ],
   [
    "in the long term",
    "uzun vadede",
    "It is cheaper in the long term.",
    "Uzun vadede daha ucuz."
   ],
   [
    "fail to + V1",
    "-ememek, -memek",
    "The plan failed to solve the problem.",
    "Plan sorunu çözemedi."
   ]
  ]
 },
 {
  "id": "listening",
  "baslik": "Listening",
  "taktik": [
   "Örnek sınavda 3 kayıt, 20 soru. Her kayıt iki kez çalınır. Kayıt başlamadan soruların altını çiz.",
   "İlk dinlemede emin olduklarını, ikincide kalanları işaretle.",
   "but, actually, in fact duyunca dikkat et: çoğu zaman önceki bilgiyi düzeltir."
  ],
  "kartlar": [
   [
    "What does the speaker say about ...?",
    "Konuşmacı ... hakkında ne diyor?",
    "",
    "Aynı kelimeyi değil aynı anlamı ara."
   ],
   [
    "What did the reviewer NOT like about it?",
    "Eleştirmen nesini BEĞENMEDİ?",
    "",
    "\"the only weak point\", \"unfortunately\" gibi sözleri bekle."
   ],
   [
    "What does she want to do next?",
    "Bundan sonra ne yapmak istiyor?",
    "",
    "\"I'd like to\", \"I'm planning to\" sözlerini bekle."
   ],
   [
    "be best known for",
    "en çok ... ile tanınmak",
    "She is best known for her comedies.",
    "En çok komedileriyle tanınıyor."
   ],
   [
    "Actually, ...",
    "Aslında ... (önceki bilgiyi düzeltebilir)",
    "People think I'm shy. Actually, I love parties.",
    "İnsanlar utangaç olduğumu sanıyor. Aslında partileri çok severim."
   ],
   [
    "Not at all.",
    "Hiç de değil.",
    "Was it difficult? Not at all.",
    "Zor muydu? Hiç de değil."
   ],
   [
    "at first",
    "ilk başta (sonrasında ne değiştiğine bak)",
    "At first I hated the job.",
    "İlk başta işten nefret ettim."
   ],
   [
    "in the end",
    "sonunda",
    "In the end, we took the train.",
    "Sonunda trene bindik."
   ],
   [
    "above all",
    "hepsinden önemlisi",
    "Above all, be honest.",
    "Hepsinden önemlisi, dürüst ol."
   ],
   [
    "I'd like to ... instead",
    "onun yerine ... isterim",
    "I don't want coffee. I'd like to have tea instead.",
    "Kahve istemiyorum. Onun yerine çay içmek isterim."
   ],
   [
    "What really surprised me was ...",
    "Beni asıl şaşırtan ... idi",
    "What really surprised me was the price.",
    "Beni asıl şaşırtan fiyattı."
   ],
   [
    "I would have preferred ...",
    "... olmasını tercih ederdim (olmadı)",
    "I would have preferred a happy ending.",
    "Mutlu bir son olmasını tercih ederdim."
   ],
   [
    "the only weak point is ...",
    "tek zayıf yanı ...",
    "The only weak point is the music.",
    "Tek zayıf yanı müziği."
   ],
   [
    "can't afford",
    "parası yetmemek",
    "I can't afford a new car.",
    "Yeni bir arabaya param yetmiyor."
   ],
   [
    "get used to",
    "alışmak",
    "You will get used to the noise.",
    "Gürültüye alışacaksın."
   ],
   [
    "give up",
    "bırakmak, vazgeçmek",
    "He gave up his job.",
    "İşini bıraktı."
   ],
   [
    "handle",
    "üstesinden gelmek",
    "She can handle difficult customers.",
    "Zor müşterilerle baş edebilir."
   ],
   [
    "warn somebody about",
    "birini ... konusunda uyarmak",
    "They warned us about the storm.",
    "Bizi fırtına konusunda uyardılar."
   ],
   [
    "turn out to be",
    "... çıkmak",
    "The story turned out to be true.",
    "Hikâye doğru çıktı."
   ],
   [
    "end up + Ving",
    "sonunda kendini ... yaparken bulmak",
    "We ended up sleeping at the airport.",
    "Sonunda havaalanında uyuduk."
   ],
   [
    "be based on",
    "-e dayanmak",
    "The film is based on a true story.",
    "Film gerçek bir hikâyeye dayanıyor."
   ],
   [
    "be set in",
    "(hikâye) ...'de geçmek",
    "The series is set in London.",
    "Dizi Londra'da geçiyor."
   ],
   [
    "it's worth + Ving",
    "-meye değer",
    "It's worth watching.",
    "İzlemeye değer."
   ],
   [
    "hardly ever",
    "neredeyse hiç",
    "I hardly ever eat meat.",
    "Neredeyse hiç et yemem."
   ],
   [
    "I'm afraid ...",
    "korkarım, maalesef",
    "I'm afraid we are closed.",
    "Maalesef kapalıyız."
   ],
   [
    "on the other hand",
    "öte yandan",
    "On the other hand, the actors are great.",
    "Öte yandan oyuncular harika."
   ],
   [
    "run a business",
    "işletme yönetmek",
    "They run a small hotel.",
    "Küçük bir otel işletiyorlar."
   ],
   [
    "according to rumours",
    "söylentilere göre",
    "According to rumours, they are getting married.",
    "Söylentilere göre evleniyorlar."
   ]
  ]
 },
 {
  "id": "kelime-1",
  "baslik": "1. Sebep ve sonuç",
  "taktik": [],
  "kartlar": [
   [
    "cause",
    "neden olmak",
    "cause serious problems",
    "ciddi sorunlara neden olmak"
   ],
   [
    "lead to",
    "yol açmak",
    "lead to higher prices",
    "fiyatların yükselmesine yol açmak"
   ],
   [
    "result in",
    "ile sonuçlanmak",
    "result in job losses",
    "iş kayıplarıyla sonuçlanmak"
   ],
   [
    "result from",
    "-den kaynaklanmak",
    "result from poor planning",
    "kötü planlamadan kaynaklanmak"
   ],
   [
    "due to",
    "-den dolayı",
    "due to bad weather",
    "kötü hava koşulları yüzünden"
   ],
   [
    "consequence",
    "sonuç",
    "a serious consequence",
    "ciddi bir sonuç"
   ],
   [
    "influence",
    "etkilemek",
    "influence young people",
    "gençleri etkilemek"
   ],
   [
    "affect",
    "etkilemek (fiil)",
    "affect our health",
    "sağlığımızı etkilemek"
   ],
   [
    "effect",
    "etki (isim)",
    "have an effect on",
    "… üzerinde etkisi olmak"
   ],
   [
    "prevent",
    "önlemek",
    "prevent accidents",
    "kazaları önlemek"
   ]
  ]
 },
 {
  "id": "kelime-2",
  "baslik": "2. Değişim ve sayılar",
  "taktik": [],
  "kartlar": [
   [
    "increase",
    "artmak, artış",
    "an increase in demand",
    "talepte artış"
   ],
   [
    "decrease",
    "azalmak",
    "decrease by 10%",
    "yüzde 10 azalmak"
   ],
   [
    "rise / rose / risen",
    "yükselmek",
    "prices have risen",
    "fiyatlar yükseldi"
   ],
   [
    "decline",
    "düşüş",
    "a decline in sales",
    "satışlarda düşüş"
   ],
   [
    "sharply",
    "keskin biçimde",
    "rise sharply",
    "hızla yükselmek"
   ],
   [
    "gradually",
    "yavaş yavaş",
    "gradually improve",
    "yavaş yavaş iyileşmek"
   ],
   [
    "remain",
    "kalmak",
    "remain the same",
    "aynı kalmak"
   ],
   [
    "average",
    "ortalama",
    "on average",
    "ortalama olarak"
   ],
   [
    "majority",
    "çoğunluk",
    "the majority of people",
    "insanların çoğunluğu"
   ],
   [
    "approximately",
    "yaklaşık",
    "approximately 200 people",
    "yaklaşık 200 kişi"
   ]
  ]
 },
 {
  "id": "kelime-3",
  "baslik": "3. Görüş bildirme",
  "taktik": [],
  "kartlar": [
   [
    "argue",
    "savunmak",
    "argue that ...",
    "… olduğunu savunmak"
   ],
   [
    "claim",
    "iddia etmek",
    "claim that ...",
    "… olduğunu iddia etmek"
   ],
   [
    "suggest",
    "önermek, göstermek",
    "research suggests that",
    "araştırmalar … olduğunu gösteriyor"
   ],
   [
    "point out",
    "belirtmek",
    "point out a problem",
    "bir soruna dikkat çekmek"
   ],
   [
    "agree with",
    "aynı fikirde olmak",
    "agree with this idea",
    "bu görüşe katılmak"
   ],
   [
    "oppose",
    "karşı çıkmak",
    "oppose the plan",
    "plana karşı çıkmak"
   ],
   [
    "admit",
    "kabul etmek",
    "admit a mistake",
    "bir hatayı kabul etmek"
   ],
   [
    "benefit",
    "yarar",
    "the benefits of sport",
    "sporun yararları"
   ],
   [
    "drawback",
    "sakınca",
    "the main drawback",
    "en önemli sakınca"
   ],
   [
    "concern",
    "endişe",
    "a growing concern",
    "giderek artan bir endişe"
   ]
  ]
 },
 {
  "id": "kelime-4",
  "baslik": "4. Eğitim",
  "taktik": [],
  "kartlar": [
   [
    "attend",
    "devam etmek, katılmak",
    "attend a course",
    "bir kursa katılmak"
   ],
   [
    "gain",
    "kazanmak",
    "gain experience",
    "deneyim kazanmak"
   ],
   [
    "improve",
    "geliştirmek",
    "improve your skills",
    "becerilerini geliştirmek"
   ],
   [
    "achieve",
    "başarmak",
    "achieve a goal",
    "bir hedefe ulaşmak"
   ],
   [
    "knowledge",
    "bilgi",
    "a good knowledge of",
    "… konusunda iyi bir bilgi birikimi"
   ],
   [
    "ability",
    "yetenek",
    "the ability to learn",
    "öğrenme yeteneği"
   ],
   [
    "encourage",
    "teşvik etmek",
    "encourage sb to do sth",
    "birini bir şey yapmaya teşvik etmek"
   ],
   [
    "concentrate on",
    "odaklanmak",
    "concentrate on work",
    "işe odaklanmak"
   ],
   [
    "compulsory",
    "zorunlu",
    "a compulsory subject",
    "zorunlu bir ders"
   ],
   [
    "deadline",
    "son tarih",
    "meet a deadline",
    "bir işi zamanında yetiştirmek"
   ]
  ]
 },
 {
  "id": "kelime-5",
  "baslik": "5. İş ve para",
  "taktik": [],
  "kartlar": [
   [
    "employee",
    "çalışan",
    "a full-time employee",
    "tam zamanlı bir çalışan"
   ],
   [
    "employer",
    "işveren",
    "a good employer",
    "iyi bir işveren"
   ],
   [
    "income",
    "gelir",
    "a low income",
    "düşük gelir"
   ],
   [
    "afford",
    "parası yetmek",
    "can't afford to buy",
    "satın almaya parası yetmemek"
   ],
   [
    "earn",
    "kazanmak",
    "earn a living",
    "geçimini sağlamak"
   ],
   [
    "spend on",
    "harcamak",
    "spend money on",
    "… için para harcamak"
   ],
   [
    "reduce",
    "azaltmak",
    "reduce costs",
    "maliyetleri azaltmak"
   ],
   [
    "provide",
    "sağlamak",
    "provide sb with sth",
    "birine bir şey sağlamak"
   ],
   [
    "demand",
    "talep",
    "demand for housing",
    "konut talebi"
   ],
   [
    "launch",
    "başlatmak, piyasaya sürmek",
    "launch a product",
    "bir ürünü piyasaya sürmek"
   ]
  ]
 },
 {
  "id": "kelime-6",
  "baslik": "6. Çevre",
  "taktik": [],
  "kartlar": [
   [
    "environment",
    "çevre",
    "protect the environment",
    "çevreyi korumak"
   ],
   [
    "pollution",
    "kirlilik",
    "air pollution",
    "hava kirliliği"
   ],
   [
    "waste",
    "atık, israf etmek",
    "food waste",
    "gıda israfı"
   ],
   [
    "energy source",
    "enerji kaynağı",
    "a clean energy source",
    "temiz bir enerji kaynağı"
   ],
   [
    "destroy",
    "yok etmek",
    "destroy forests",
    "ormanları yok etmek"
   ],
   [
    "survive",
    "hayatta kalmak",
    "survive the winter",
    "kışı sağ geçirmek"
   ],
   [
    "threat",
    "tehdit",
    "a threat to animals",
    "hayvanlara yönelik bir tehdit"
   ],
   [
    "climate",
    "iklim",
    "climate change",
    "iklim değişikliği"
   ],
   [
    "recycle",
    "geri dönüştürmek",
    "recycle paper",
    "kâğıdı geri dönüştürmek"
   ],
   [
    "supply",
    "arz, kaynak",
    "water supply",
    "su kaynağı"
   ]
  ]
 },
 {
  "id": "kelime-7",
  "baslik": "7. Teknoloji ve bilim",
  "taktik": [],
  "kartlar": [
   [
    "research",
    "araştırma",
    "do research on",
    "… üzerine araştırma yapmak"
   ],
   [
    "discover",
    "keşfetmek",
    "discover a new species",
    "yeni bir tür keşfetmek"
   ],
   [
    "invent",
    "icat etmek",
    "invent a machine",
    "bir makine icat etmek"
   ],
   [
    "develop",
    "geliştirmek",
    "develop a method",
    "bir yöntem geliştirmek"
   ],
   [
    "device",
    "cihaz",
    "an electronic device",
    "elektronik bir cihaz"
   ],
   [
    "replace",
    "yerini almak",
    "replace workers",
    "işçilerin yerini almak"
   ],
   [
    "evidence",
    "kanıt",
    "strong evidence",
    "güçlü kanıt"
   ],
   [
    "experiment",
    "deney",
    "carry out an experiment",
    "bir deney yapmak"
   ],
   [
    "accurate",
    "doğru, kesin",
    "accurate information",
    "doğru bilgi"
   ],
   [
    "rely on",
    "güvenmek",
    "rely on technology",
    "teknolojiye güvenmek"
   ]
  ]
 },
 {
  "id": "kelime-8",
  "baslik": "8. Toplum ve sağlık",
  "taktik": [],
  "kartlar": [
   [
    "community",
    "topluluk",
    "a local community",
    "yerel bir topluluk"
   ],
   [
    "society",
    "toplum",
    "modern society",
    "modern toplum"
   ],
   [
    "population",
    "nüfus",
    "a growing population",
    "artan nüfus"
   ],
   [
    "suffer from",
    "çekmek (hastalık)",
    "suffer from stress",
    "stres yaşamak"
   ],
   [
    "recover",
    "iyileşmek",
    "recover from an illness",
    "bir hastalığı atlatmak"
   ],
   [
    "treatment",
    "tedavi",
    "medical treatment",
    "tıbbi tedavi"
   ],
   [
    "disease",
    "hastalık",
    "heart disease",
    "kalp hastalığı"
   ],
   [
    "habit",
    "alışkanlık",
    "a healthy habit",
    "sağlıklı bir alışkanlık"
   ],
   [
    "avoid",
    "kaçınmak",
    "avoid eating late",
    "geç saatte yemek yemekten kaçınmak"
   ],
   [
    "responsible for",
    "sorumlu",
    "be responsible for",
    "…den sorumlu olmak"
   ]
  ]
 },
 {
  "id": "kelime-9",
  "baslik": "9. Phrasal verbs",
  "taktik": [],
  "kartlar": [
   [
    "give up",
    "bırakmak",
    "give up smoking",
    "sigarayı bırakmak"
   ],
   [
    "put off",
    "ertelemek",
    "put off a meeting",
    "bir toplantıyı ertelemek"
   ],
   [
    "call off",
    "iptal etmek",
    "call off a match",
    "bir maçı iptal etmek"
   ],
   [
    "carry out",
    "yürütmek",
    "carry out a plan",
    "bir planı uygulamak"
   ],
   [
    "look after",
    "bakmak",
    "look after a child",
    "bir çocuğa bakmak"
   ],
   [
    "look for",
    "aramak",
    "look for a job",
    "iş aramak"
   ],
   [
    "set up",
    "kurmak",
    "set up a company",
    "bir şirket kurmak"
   ],
   [
    "run out of",
    "tükenmek",
    "run out of time",
    "zamanı tükenmek"
   ],
   [
    "turn down",
    "reddetmek",
    "turn down an offer",
    "bir teklifi reddetmek"
   ],
   [
    "take up",
    "başlamak (hobi)",
    "take up tennis",
    "tenis oynamaya başlamak"
   ]
  ]
 },
 {
  "id": "kelime-10",
  "baslik": "10. Anlamı yanıltan kelimeler",
  "taktik": [],
  "kartlar": [
   [
    "actually",
    "aslında",
    "",
    "Karıştırma: aktüel"
   ],
   [
    "eventually",
    "sonunda",
    "",
    "Karıştırma: olası"
   ],
   [
    "sensible",
    "mantıklı",
    "",
    "Karıştırma: hassas (sensitive)"
   ],
   [
    "hardly",
    "neredeyse hiç",
    "",
    "Karıştırma: zorla"
   ],
   [
    "lately",
    "son zamanlarda",
    "",
    "Karıştırma: geç (late)"
   ],
   [
    "sympathetic",
    "anlayışlı, halden anlayan",
    "",
    "Karıştırma: sempatik = genellikle likeable"
   ],
   [
    "library",
    "kütüphane",
    "",
    "Karıştırma: kitapçı (bookshop)"
   ],
   [
    "economical",
    "hesaplı, tasarruflu",
    "",
    "Karıştırma: ekonomiyle ilgili = economic"
   ],
   [
    "experience",
    "deneyim (sayılmaz)",
    "",
    "Karıştırma: an experience = yaşanan olay"
   ],
   [
    "lend / borrow",
    "ödünç vermek / almak",
    "",
    "Karıştırma: ikisi ters yöndedir"
   ]
  ]
 }
];
