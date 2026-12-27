// araclar/uret.py üretir, elle değiştirme.
const SETLER = [
 {
  "id": "zamanlar",
  "baslik": "Zamanlar",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "By the time we got to the cinema, the film ____.",
    "siklar": [
     "has already started",
     "already starts",
     "had already started",
     "will already start"
    ],
    "dogru": 2,
    "neden": "Sinemaya varmak geçmişteki referans noktası. Ondan önce başlayan film için past perfect (had + V3) kullanılır.",
    "tr": "Biz sinemaya varana kadar film çoktan başlamıştı."
   },
   {
    "kok": "For three weeks now, I ____ this book every evening, and I still haven't finished it.",
    "siklar": [
     "was reading",
     "have been reading",
     "read",
     "am reading"
    ],
    "dogru": 1,
    "neden": "\"for three weeks now\", hâlâ sürüyor: present perfect continuous.",
    "tr": "Üç haftadır her akşam bu kitabı okuyorum ve hâlâ bitirmedim."
   },
   {
    "kok": "While my sister ____ dinner, the lights suddenly went out.",
    "siklar": [
     "was preparing",
     "had prepared",
     "prepares",
     "has prepared"
    ],
    "dogru": 0,
    "neden": "Süren iş past continuous, onu bölen kısa olay past simple.",
    "tr": "Kız kardeşim akşam yemeğini hazırlarken ışıklar aniden söndü."
   },
   {
    "kok": "The number of people who work from home ____ sharply since 2020.",
    "siklar": [
     "rose",
     "has risen",
     "had risen",
     "is rising"
    ],
    "dogru": 1,
    "neden": "\"since 2020\" bugüne kadar demektir: present perfect. \"The number of\" tekil fiil alır.",
    "tr": "Evden çalışan insanların sayısı 2020'den beri hızla arttı."
   },
   {
    "kok": "This time next week we ____ on a beach in Antalya.",
    "siklar": [
     "lie",
     "will be lying",
     "have been lying",
     "will have lain"
    ],
    "dogru": 1,
    "neden": "\"This time next week\" o anda sürüyor olacak iş: future continuous.",
    "tr": "Gelecek hafta bu saatlerde Antalya'da bir plajda uzanıyor olacağız."
   },
   {
    "kok": "By the end of next year, the company ____ more than fifty new shops.",
    "siklar": [
     "has opened",
     "had opened",
     "will have opened",
     "opens"
    ],
    "dogru": 2,
    "neden": "\"By + gelecek zaman\" o tarihe kadar bitmiş olacak iş: future perfect.",
    "tr": "Şirket gelecek yılın sonuna kadar elliden fazla yeni mağaza açmış olacak."
   },
   {
    "kok": "When the teacher finally walked in, the students ____ for almost half an hour, so they were bored.",
    "siklar": [
     "are waiting",
     "have been waiting",
     "wait",
     "had been waiting"
    ],
    "dogru": 3,
    "neden": "Geçmişteki bir andan önce süren iş: past perfect continuous.",
    "tr": "Öğretmen sonunda içeri girdiğinde öğrenciler neredeyse yarım saattir bekliyordu, bu yüzden sıkılmışlardı."
   },
   {
    "kok": "Water ____ at a lower temperature in the mountains than at sea level.",
    "siklar": [
     "boils",
     "has boiled",
     "is boiling",
     "boiled"
    ],
    "dogru": 0,
    "neden": "Genel doğru: present simple.",
    "tr": "Su dağlarda, deniz seviyesine göre daha düşük sıcaklıkta kaynar."
   },
   {
    "kok": "I'm sorry, but the manager ____ her office ten minutes ago.",
    "siklar": [
     "had left",
     "has left",
     "left",
     "leaves"
    ],
    "dogru": 2,
    "neden": "\"ten minutes ago\" geçmişte belli bir an ve iş bitmiş: past simple. Present perfect \"ago\" ile kullanılmaz.",
    "tr": "Üzgünüm ama müdür on dakika önce ofisinden ayrıldı."
   },
   {
    "kok": "As soon as you ____ the results, please give me a call.",
    "siklar": [
     "got",
     "would get",
     "will get",
     "get"
    ],
    "dogru": 3,
    "neden": "Burada “as soon as” gelecekteki bir olayın zamanını gösterir. Bu yan cümlede present simple kullanılır.",
    "tr": "Sonuçları alır almaz lütfen beni ara."
   },
   {
    "kok": "My grandfather ____ to work by bicycle when he was young, but now he takes the bus.",
    "siklar": [
     "gets used to going",
     "is used to going",
     "has gone",
     "used to go"
    ],
    "dogru": 3,
    "neden": "\"used to + V1\" bırakılmış eski alışkanlık. \"be used to + Ving\" alışkın olmak.",
    "tr": "Büyükbabam gençken işe bisikletle giderdi ama şimdi otobüse biniyor."
   },
   {
    "kok": "It is the first time she ____ abroad on her own.",
    "siklar": [
     "travels",
     "has travelled",
     "had travelled",
     "travelled"
    ],
    "dogru": 1,
    "neden": "İlk kez şimdi yaşanan bir deneyim için “It is the first time” ile present perfect yaygındır.",
    "tr": "Bu, onun yurt dışına ilk kez tek başına çıkışı."
   }
  ]
 },
 {
  "id": "baglaclar",
  "baslik": "Bağlaçlar",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "____ the weather was terrible, we enjoyed the trip.",
    "siklar": [
     "However",
     "Despite",
     "Because of",
     "Although"
    ],
    "dogru": 3,
    "neden": "Boşluktan sonra tam cümle (özne + fiil) var ve zıtlık gerekiyor: although.",
    "tr": "Hava berbat olmasına rağmen gezinin tadını çıkardık."
   },
   {
    "kok": "____ her lack of experience, she got the job.",
    "siklar": [
     "In spite of",
     "Because",
     "Unless",
     "Even though"
    ],
    "dogru": 0,
    "neden": "Boşluktan sonra cümle değil isim var. Zıtlık + isim/Ving: despite / in spite of.",
    "tr": "Deneyimsizliğine rağmen işi aldı."
   },
   {
    "kok": "The flight was cancelled ____ heavy snow.",
    "siklar": [
     "because of",
     "so that",
     "because",
     "although"
    ],
    "dogru": 0,
    "neden": "\"heavy snow\" isim grubu: because of. Cümle gelseydi because olurdu.",
    "tr": "Uçuş yoğun kar yağışı yüzünden iptal edildi."
   },
   {
    "kok": "You won't pass the exam ____ you study regularly.",
    "siklar": [
     "as long as",
     "in case",
     "if",
     "unless"
    ],
    "dogru": 3,
    "neden": "unless = if not. \"Düzenli çalışmazsan geçemezsin.\"",
    "tr": "Düzenli çalışmazsan sınavı geçemezsin."
   },
   {
    "kok": "Take an umbrella ____ it rains later.",
    "siklar": [
     "despite",
     "in case",
     "so that",
     "unless"
    ],
    "dogru": 1,
    "neden": "in case: olur da, önlem için.",
    "tr": "Daha sonra yağmur yağar diye yanına şemsiye al."
   },
   {
    "kok": "She spoke quietly ____ she wouldn't wake the baby.",
    "siklar": [
     "in order to",
     "therefore",
     "because of",
     "so that"
    ],
    "dogru": 3,
    "neden": "Amaç + özne + modal: so that. \"in order to\"dan sonra V1 gelir.",
    "tr": "Bebeği uyandırmamak için alçak sesle konuştu."
   },
   {
    "kok": "The city is expensive to live in. ____, it offers excellent job opportunities.",
    "siklar": [
     "Therefore",
     "Otherwise",
     "However",
     "For example"
    ],
    "dogru": 2,
    "neden": "İki ayrı cümle arasında zıtlık: However + virgül.",
    "tr": "Şehirde yaşamak pahalı. Ancak şehir mükemmel iş fırsatları sunuyor."
   },
   {
    "kok": "My brother loves crowded places, ____ I prefer quiet ones.",
    "siklar": [
     "whereas",
     "so that",
     "unless",
     "due to"
    ],
    "dogru": 0,
    "neden": "whereas / while: iki kişiyi ya da şeyi karşılaştırır.",
    "tr": "Erkek kardeşim kalabalık yerleri çok sever, bense sakin yerleri tercih ederim."
   },
   {
    "kok": "He had ____ a bad headache that he couldn't concentrate.",
    "siklar": [
     "very",
     "too",
     "so",
     "such"
    ],
    "dogru": 3,
    "neden": "such + (a/an) + sıfat + isim + that.",
    "tr": "Başı o kadar kötü ağrıyordu ki dikkatini toplayamadı."
   },
   {
    "kok": "The soup was ____ salty that nobody could eat it.",
    "siklar": [
     "too",
     "enough",
     "such",
     "so"
    ],
    "dogru": 3,
    "neden": "Burada “salty” tek başına sıfat. Derece ve sonucu so + sıfat + that ile bağlıyoruz.",
    "tr": "Çorba o kadar tuzluydu ki kimse içemedi."
   },
   {
    "kok": "Prices have gone up; ____, many families have cut their spending.",
    "siklar": [
     "for instance",
     "on the other hand",
     "as a result",
     "in contrast"
    ],
    "dogru": 2,
    "neden": "İkinci cümle birincinin sonucu: as a result / therefore / consequently.",
    "tr": "Fiyatlar arttı; bunun sonucunda birçok aile harcamalarını kıstı."
   },
   {
    "kok": "You can borrow my car ____ you bring it back before six.",
    "siklar": [
     "as long as",
     "even though",
     "in spite of",
     "as well as"
    ],
    "dogru": 0,
    "neden": "as long as / provided that: şartıyla.",
    "tr": "Altıdan önce geri getirmen şartıyla arabamı ödünç alabilirsin."
   }
  ]
 },
 {
  "id": "modals",
  "baslik": "Modals ve yakın anlam",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "The lights are off and nobody is answering the door, so they ____ be at home.",
    "siklar": [
     "can't",
     "must",
     "needn't",
     "should"
    ],
    "dogru": 0,
    "neden": "Bu soruda konuşmacı kanıtlardan olumsuz bir sonuç çıkarıyor. Bu anlamı “can’t be” verir.",
    "tr": "Işıklar kapalı ve kapıya kimse bakmıyor, yani evde olamazlar."
   },
   {
    "kok": "You ____ bring any food, but you can if you like.",
    "siklar": [
     "can't",
     "shouldn't have",
     "mustn't",
     "don't have to"
    ],
    "dogru": 3,
    "neden": "don't have to = gerek yok. mustn't = yasak. En sık karıştırılan ikili budur.",
    "tr": "Yiyecek getirmek zorunda değilsin ama istersen getirebilirsin."
   },
   {
    "kok": "I failed the exam. I ____ harder.",
    "siklar": [
     "may have studied",
     "should have studied",
     "must have studied",
     "needn't have studied"
    ],
    "dogru": 1,
    "neden": "Burada should have + V3 pişmanlık anlatır. Konuşan kişi yeterince çalışmamış.",
    "tr": "Sınavda kaldım. Daha çok çalışmalıydım."
   },
   {
    "kok": "You needn't have waited for me.",
    "siklar": [
     "You didn't wait for me because it wasn't necessary.",
     "You shouldn't wait for me next time.",
     "It wasn't necessary for you to wait for me, but you did.",
     "You weren't able to wait for me."
    ],
    "dogru": 2,
    "neden": "needn't have + V3: gereksizdi ama yapıldı.",
    "tr": "Beni beklemene gerek yoktu (ama bekledin). → Beni beklemen gerekmiyordu ama bekledin."
   },
   {
    "kok": "Tom must have missed the bus.",
    "siklar": [
     "Tom was obliged to miss the bus.",
     "Tom may miss the bus.",
     "It was necessary for Tom to catch the bus.",
     "I'm almost sure that Tom missed the bus."
    ],
    "dogru": 3,
    "neden": "Burada must have + V3 zorunluluk değil, geçmişe dair güçlü tahmindir.",
    "tr": "Tom otobüsü kaçırmış olmalı. → Tom’un otobüsü kaçırdığından neredeyse eminim."
   },
   {
    "kok": "You had better see a doctor.",
    "siklar": [
     "I strongly advise you to see a doctor.",
     "You would prefer to see a doctor.",
     "You used to see a doctor more often.",
     "You are feeling better after seeing a doctor."
    ],
    "dogru": 0,
    "neden": "“Had better” güçlü bir tavsiye verir. “Would prefer” ise tercih bildirir.",
    "tr": "Bir doktora görünsen iyi olur. → Bir doktora görünmeni önemle tavsiye ederim."
   },
   {
    "kok": "It is possible that she forgot about the meeting.",
    "siklar": [
     "She must have forgotten about the meeting.",
     "She should have forgotten about the meeting.",
     "She can't have forgotten about the meeting.",
     "She may have forgotten about the meeting."
    ],
    "dogru": 3,
    "neden": "Geçmişe dair olasılık için may / might / could have + V3 kullanılır.",
    "tr": "Toplantıyı unutmuş olması mümkün. → Toplantıyı unutmuş olabilir."
   },
   {
    "kok": "The test was too difficult for me to finish.",
    "siklar": [
     "The test was so difficult that I couldn't finish it.",
     "I finished the test although it was difficult.",
     "The test was difficult, but I managed to finish it.",
     "The test was not difficult enough for me."
    ],
    "dogru": 0,
    "neden": "too + sıfat + to V1 = so + sıfat + that + can't/couldn't.",
    "tr": "Sınav benim için bitiremeyeceğim kadar zordu. → Sınav o kadar zordu ki bitiremedim."
   },
   {
    "kok": "I haven't seen Ali for two years.",
    "siklar": [
     "It took me two years to find Ali.",
     "The last time I saw Ali was two years ago.",
     "I saw Ali regularly for two years.",
     "Ali and I first met two years ago."
    ],
    "dogru": 1,
    "neden": "Son görüşmeden bu yana geçen süre iki yıl. “The last time” ile o görüşmenin zamanını belirtiriz.",
    "tr": "Ali'yi iki yıldır görmedim. → Ali’yi en son iki yıl önce gördüm."
   },
   {
    "kok": "She regrets not accepting the job offer.",
    "siklar": [
     "She is glad that she rejected the job offer.",
     "She wishes she had accepted the job offer.",
     "She will accept the job offer if they repeat it.",
     "She accepted the job offer, but now she regrets it."
    ],
    "dogru": 1,
    "neden": "Geçmiş pişmanlık: wish + past perfect. \"not accepting\" olduğuna dikkat: işi kabul etmedi.",
    "tr": "İş teklifini kabul etmediğine pişman. → “Keşke iş teklifini kabul etseydim” diye düşünüyor."
   },
   {
    "kok": "No other student in the class is as hardworking as Elif.",
    "siklar": [
     "Some students in the class are more hardworking than Elif.",
     "All the students in the class are as hardworking as Elif.",
     "Elif is not as hardworking as the other students.",
     "Elif is the most hardworking student in the class."
    ],
    "dogru": 3,
    "neden": "No other ... as ... as = en üstünlük (the most).",
    "tr": "Sınıfta başka hiçbir öğrenci Elif kadar çalışkan değil. → Elif sınıfın en çalışkan öğrencisidir."
   },
   {
    "kok": "Students are not allowed to use their phones during the exam.",
    "siklar": [
     "Students needn't use their phones during the exam.",
     "Students mustn't use their phones during the exam.",
     "Students might not use their phones during the exam.",
     "Students don't have to use their phones during the exam."
    ],
    "dogru": 1,
    "neden": "not allowed = yasak = mustn't.",
    "tr": "Öğrencilerin sınav sırasında telefon kullanmasına izin verilmez. → Öğrencilerin sınav sırasında telefon kullanması yasaktır."
   }
  ]
 },
 {
  "id": "yapilar",
  "baslik": "If, passive, relative ve diğer yapılar",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "If I ____ you, I would accept the offer.",
    "siklar": [
     "were",
     "am",
     "will be",
     "had been"
    ],
    "dogru": 0,
    "neden": "Type 2 (hayali şimdi): If + past, would + V1. \"If I were you\" kalıptır.",
    "tr": "Senin yerinde olsam teklifi kabul ederdim."
   },
   {
    "kok": "If she had left home earlier, she ____ the train.",
    "siklar": [
     "doesn't miss",
     "won't miss",
     "wouldn't have missed",
     "hadn't missed"
    ],
    "dogru": 2,
    "neden": "Type 3 (geçmişte olmadı): If + had V3, would have + V3.",
    "tr": "Evden daha erken çıkmış olsaydı treni kaçırmazdı."
   },
   {
    "kok": "If water ____ to 100 °C at sea level, it boils.",
    "siklar": [
     "would heat",
     "will be heated",
     "would be heated",
     "is heated"
    ],
    "dogru": 3,
    "neden": "Bu genel kuralda iki taraf da present simple. Tekil “water” için edilgen yapı “is heated” olur.",
    "tr": "Su deniz seviyesinde 100 °C'ye ısıtılırsa kaynar."
   },
   {
    "kok": "I wish I ____ more time to read, but I work every day.",
    "siklar": [
     "will have",
     "had",
     "have had",
     "have"
    ],
    "dogru": 1,
    "neden": "Şimdiki durum için dilek: wish + past simple.",
    "tr": "Keşke okumak için daha çok vaktim olsa ama her gün çalışıyorum."
   },
   {
    "kok": "The old bridge ____ by a French engineer in 1890.",
    "siklar": [
     "had built",
     "has been built",
     "was built",
     "built"
    ],
    "dogru": 2,
    "neden": "Köprü yapmaz, yapılır: passive. \"in 1890\" belli tarih: past simple passive.",
    "tr": "Eski köprü 1890'da bir Fransız mühendis tarafından inşa edildi."
   },
   {
    "kok": "The report ____ at the moment, so you can't read it yet.",
    "siklar": [
     "is writing",
     "was written",
     "has written",
     "is being written"
    ],
    "dogru": 3,
    "neden": "Şu anda yapılıyor: am/is/are being + V3.",
    "tr": "Rapor şu anda yazılıyor, bu yüzden henüz okuyamazsın."
   },
   {
    "kok": "The woman ____ car was stolen called the police.",
    "siklar": [
     "who",
     "whom",
     "whose",
     "which"
    ],
    "dogru": 2,
    "neden": "Boşluktan sonra ona ait bir isim (car) var: whose.",
    "tr": "Arabası çalınan kadın polisi aradı."
   },
   {
    "kok": "My hometown, ____ is famous for its castle, attracts many tourists.",
    "siklar": [
     "which",
     "where",
     "that",
     "who"
    ],
    "dogru": 0,
    "neden": "Virgüller arasındaki ek bilgide “that” kullanılmaz. “Is famous” için bir özne gerekir. “Which” bu görevi üstlenir.",
    "tr": "Kalesiyle ünlü olan memleketim çok sayıda turist çeker."
   },
   {
    "kok": "This is the café ____ we first met.",
    "siklar": [
     "which",
     "whose",
     "when",
     "where"
    ],
    "dogru": 3,
    "neden": "Yer + tam cümle (we first met): where.",
    "tr": "Burası ilk tanıştığımız kafe."
   },
   {
    "kok": "She asked me where ____.",
    "siklar": [
     "lived I",
     "do I live",
     "I lived",
     "did I live"
    ],
    "dogru": 2,
    "neden": "Dolaylı soruda soru düzeni kalkar: özne + fiil.",
    "tr": "Bana nerede yaşadığımı sordu."
   },
   {
    "kok": "He told me that he ____ the email the day before.",
    "siklar": [
     "will send",
     "has sent",
     "sends",
     "had sent"
    ],
    "dogru": 3,
    "neden": "Dolaylı anlatımda zaman genellikle bir geri gider: sent → had sent. \"yesterday\" → \"the day before\".",
    "tr": "Bana e-postayı bir önceki gün gönderdiğini söyledi."
   },
   {
    "kok": "I can't repair the computer myself, so I'm going to ____.",
    "siklar": [
     "have repaired it",
     "repair it",
     "have it repaired",
     "be repaired"
    ],
    "dogru": 2,
    "neden": "Başkasına yaptırmak: have + nesne + V3.",
    "tr": "Bilgisayarı kendim tamir edemiyorum, bu yüzden tamir ettireceğim."
   },
   {
    "kok": "People say that he is very rich.",
    "siklar": [
     "People told him to be very rich.",
     "He says that he is very rich.",
     "He was said to have been very rich.",
     "He is said to be very rich."
    ],
    "dogru": 3,
    "neden": "People say that he is... = He is said to be... Zaman aynı kalır; \"was said to have been\" geçmişi anlatır.",
    "tr": "İnsanlar onun çok zengin olduğunu söylüyor. → Onun çok zengin olduğu söyleniyor."
   },
   {
    "kok": "____ in a small village, he wasn't used to the noise of the city.",
    "siklar": [
     "To grow up",
     "Having grown up",
     "Grow up",
     "He grew up"
    ],
    "dogru": 1,
    "neden": "Büyüme daha önce gerçekleşti. İki eylemin öznesi de aynı kişi olduğu için “Having grown up” kullanılabilir.",
    "tr": "Küçük bir köyde büyüdüğü için şehrin gürültüsüne alışık değildi."
   }
  ]
 },
 {
  "id": "bosluk1",
  "baslik": "Boşluk doldurma 1: Uyku",
  "metin": [
   "Most adults need between seven and eight hours of sleep, (1) ____ many people get far less. Scientists have found that a lack of sleep has a negative (2) ____ on memory and concentration. When we sleep, the brain organises the information it has (3) ____ in during the day. (4) ____ we sleep too little, this process is interrupted and we forget things more easily. Sleep is also important (5) ____ our physical health. People who regularly sleep less than six hours are more (6) ____ to catch colds. One common reason for poor sleep is the use of phones in bed, because the light (7) ____ screens tells the brain that it is still daytime. Experts therefore advise people to (8) ____ off their devices an hour before bedtime. It is also a good idea to go to bed (9) ____ the same time every night. If you follow this advice, you will probably feel much (10) ____ in the morning."
  ],
  "dinle": [],
  "ceviri": [
   "Çoğu yetişkinin yedi ile sekiz saat arası uykuya ihtiyacı vardır, ama birçok insan çok daha az uyur. Bilim insanları uyku eksikliğinin hafıza ve konsantrasyon üzerinde olumsuz etkisi olduğunu buldu. Uyurken beyin, gün boyunca aldığı bilgileri düzenler. Çok az uyursak bu süreç kesintiye uğrar ve bazı şeyleri daha kolay unuturuz. Uyku beden sağlığımız için de önemlidir. Düzenli olarak altı saatten az uyuyan insanların üşütme olasılığı daha yüksektir. Kötü uykunun yaygın bir nedeni yatakta telefon kullanmaktır, çünkü ekranlardan gelen ışık beyne hâlâ gündüz olduğunu söyler. Bu yüzden uzmanlar insanlara yatmadan bir saat önce cihazlarını kapatmalarını önerir. Her gece aynı saatte yatmak da iyi bir fikirdir. Bu tavsiyeye uyarsan sabahları muhtemelen kendini çok daha iyi hissedersin."
  ],
  "sorular": [
   {
    "kok": "(1)",
    "siklar": [
     "so",
     "but",
     "because",
     "unless"
    ],
    "dogru": 1,
    "neden": "\"Gerekiyor ama çok daha az uyuyorlar\": zıtlık.",
    "tr": "but = ama"
   },
   {
    "kok": "(2)",
    "siklar": [
     "cause",
     "affect",
     "reason",
     "effect"
    ],
    "dogru": 3,
    "neden": "have an effect on: üzerinde etkisi olmak. \"affect\" fiildir.",
    "tr": "have an effect on = üzerinde etkisi olmak"
   },
   {
    "kok": "(3)",
    "siklar": [
     "taken",
     "made",
     "done",
     "given"
    ],
    "dogru": 0,
    "neden": "take in information: bilgiyi almak, özümsemek.",
    "tr": "take in information = bilgi almak, özümsemek"
   },
   {
    "kok": "(4)",
    "siklar": [
     "So",
     "If",
     "Unless",
     "Although"
    ],
    "dogru": 1,
    "neden": "Koşul: çok az uyursak süreç bozulur.",
    "tr": "if = eğer"
   },
   {
    "kok": "(5)",
    "siklar": [
     "by",
     "for",
     "of",
     "with"
    ],
    "dogru": 1,
    "neden": "important for: için önemli.",
    "tr": "important for = için önemli"
   },
   {
    "kok": "(6)",
    "siklar": [
     "possible",
     "likely",
     "able",
     "probably"
    ],
    "dogru": 1,
    "neden": "be likely to + V1: olasılığı yüksek olmak. \"possible\" kişi öznesiyle bu kalıpta kullanılmaz.",
    "tr": "be likely to + V1 = -mesi olası olmak"
   },
   {
    "kok": "(7)",
    "siklar": [
     "since",
     "from",
     "until",
     "at"
    ],
    "dogru": 1,
    "neden": "the light from screens: ekranlardan gelen ışık.",
    "tr": "the light from screens = ekranlardan gelen ışık"
   },
   {
    "kok": "(8)",
    "siklar": [
     "put",
     "take",
     "switch",
     "fall"
    ],
    "dogru": 2,
    "neden": "switch off: kapatmak. take off çıkarmak/havalanmak, put off ertelemek.",
    "tr": "switch off = kapatmak"
   },
   {
    "kok": "(9)",
    "siklar": [
     "on",
     "at",
     "in",
     "to"
    ],
    "dogru": 1,
    "neden": "at the same time: aynı saatte.",
    "tr": "at the same time = aynı saatte"
   },
   {
    "kok": "(10)",
    "siklar": [
     "best",
     "good",
     "better",
     "well"
    ],
    "dogru": 2,
    "neden": "much + karşılaştırma: much better.",
    "tr": "much better = çok daha iyi"
   }
  ]
 },
 {
  "id": "bosluk2",
  "baslik": "Boşluk doldurma 2: Şehir bahçeleri",
  "metin": [
   "In recent years, urban gardens (1) ____ popular in many large cities. People who live in flats (2) ____ have a garden of their own, so they share a piece of land with their neighbours. Each member is responsible (3) ____ a small area (4) ____ they can grow vegetables, herbs or flowers. These gardens do more than (5) ____ fresh food. They also bring together people who would never have met (6) ____. In addition, children who (7) ____ up in the city learn where their food comes from. Of course, there are some problems. Land in city centres is expensive, and some gardens (8) ____ to close because the owners wanted to build offices. (9) ____ these difficulties, the number of urban gardens continues to grow, and many city councils now (10) ____ them with money and equipment."
  ],
  "dinle": [],
  "ceviri": [
   "Son yıllarda şehir bahçeleri birçok büyük şehirde popüler oldu. Apartman dairesinde yaşayanların kendi bahçesi nadiren olur, bu yüzden komşularıyla bir arazi parçasını paylaşırlar. Her üye, sebze, ot ya da çiçek yetiştirebileceği küçük bir alandan sorumludur. Bu bahçeler taze yiyecek sağlamaktan fazlasını yapar. Başka türlü asla tanışmayacak insanları da bir araya getirir. Ayrıca şehirde büyüyen çocuklar yiyeceklerinin nereden geldiğini öğrenir. Elbette bazı sorunlar da var. Şehir merkezlerinde arazi pahalıdır ve sahipleri ofis yapmak istediği için bazı bahçeler kapanmak zorunda kaldı. Bu zorluklara rağmen şehir bahçelerinin sayısı artmaya devam ediyor ve birçok belediye artık onları para ve malzemeyle destekliyor."
  ],
  "sorular": [
   {
    "kok": "(1)",
    "siklar": [
     "have become",
     "will become",
     "has become",
     "had become"
    ],
    "dogru": 0,
    "neden": "Geçmişten bugüne uzanan değişim için present perfect uygun. “Urban gardens” çoğul olduğu için “have” gerekir.",
    "tr": "have become popular = popüler oldu"
   },
   {
    "kok": "(2)",
    "siklar": [
     "rarely",
     "already",
     "yet",
     "always"
    ],
    "dogru": 0,
    "neden": "Kendi bahçelerinin nadiren olması ortak arazi kullanmalarını açıklıyor.",
    "tr": "rarely = nadiren"
   },
   {
    "kok": "(3)",
    "siklar": [
     "for",
     "about",
     "of",
     "to"
    ],
    "dogru": 0,
    "neden": "responsible for: -den sorumlu.",
    "tr": "responsible for = -den sorumlu"
   },
   {
    "kok": "(4)",
    "siklar": [
     "who",
     "which",
     "what",
     "where"
    ],
    "dogru": 3,
    "neden": "Yer + tam cümle: where.",
    "tr": "where = (yer için) orada, -dığı yer"
   },
   {
    "kok": "(5)",
    "siklar": [
     "provides",
     "provide",
     "providing",
     "provided"
    ],
    "dogru": 1,
    "neden": "“Do more than” ifadesinde “do”nun anlattığı işi burada yalın fiille belirtiriz.",
    "tr": "do more than provide = sağlamaktan fazlasını yapmak"
   },
   {
    "kok": "(6)",
    "siklar": [
     "otherwise",
     "despite",
     "therefore",
     "although"
    ],
    "dogru": 0,
    "neden": "otherwise: başka türlü, yoksa.",
    "tr": "otherwise = başka türlü, yoksa"
   },
   {
    "kok": "(7)",
    "siklar": [
     "come",
     "grow",
     "bring",
     "take"
    ],
    "dogru": 1,
    "neden": "grow up: büyümek. bring up: büyütmek (nesne ister).",
    "tr": "grow up = büyümek"
   },
   {
    "kok": "(8)",
    "siklar": [
     "must",
     "can",
     "have had",
     "should"
    ],
    "dogru": 2,
    "neden": "Boşluktan sonra \"to\" var: have had to. must, should, can'den sonra \"to\" gelmez.",
    "tr": "have had to close = kapanmak zorunda kaldı"
   },
   {
    "kok": "(9)",
    "siklar": [
     "However",
     "Despite",
     "Because of",
     "Although"
    ],
    "dogru": 1,
    "neden": "\"these difficulties\" isim grubu + zıtlık: despite.",
    "tr": "despite these difficulties = bu zorluklara rağmen"
   },
   {
    "kok": "(10)",
    "siklar": [
     "support",
     "prevent",
     "borrow",
     "avoid"
    ],
    "dogru": 0,
    "neden": "support sb with: ile desteklemek.",
    "tr": "support = desteklemek"
   }
  ]
 },
 {
  "id": "kelime",
  "baslik": "Kelime, edat ve phrasal verb",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "The manager turned ____ our offer because it was too low.",
    "siklar": [
     "into",
     "up",
     "on",
     "down"
    ],
    "dogru": 3,
    "neden": "turn down: reddetmek.",
    "tr": "Müdür teklifimizi çok düşük olduğu için reddetti."
   },
   {
    "kok": "I'm looking forward to ____ you next week.",
    "siklar": [
     "seeing",
     "have seen",
     "see",
     "be seen"
    ],
    "dogru": 0,
    "neden": "look forward to + Ving. Buradaki \"to\" edattır.",
    "tr": "Gelecek hafta seni görmeyi dört gözle bekliyorum."
   },
   {
    "kok": "Smoking was banned in restaurants in order to ____ public health.",
    "siklar": [
     "protect",
     "prevent",
     "reduce",
     "avoid"
    ],
    "dogru": 0,
    "neden": "protect: korumak. prevent: önlemek (kötü bir şeyi).",
    "tr": "Halk sağlığını korumak için restoranlarda sigara yasaklandı."
   },
   {
    "kok": "She is very good ____ solving problems.",
    "siklar": [
     "on",
     "to",
     "at",
     "for"
    ],
    "dogru": 2,
    "neden": "good at + Ving: -de iyi.",
    "tr": "Sorun çözmede çok iyidir."
   },
   {
    "kok": "We have run out ____ milk, so I'm going to the shop.",
    "siklar": [
     "off",
     "of",
     "with",
     "from"
    ],
    "dogru": 1,
    "neden": "run out of: bitmek, tükenmek.",
    "tr": "Sütümüz bitti, bu yüzden markete gidiyorum."
   },
   {
    "kok": "The government has ____ new measures to reduce traffic.",
    "siklar": [
     "done",
     "held",
     "given",
     "taken"
    ],
    "dogru": 3,
    "neden": "take measures: önlem almak.",
    "tr": "Hükümet trafiği azaltmak için yeni önlemler aldı."
   },
   {
    "kok": "He apologised ____ being late.",
    "siklar": [
     "at",
     "of",
     "for",
     "to"
    ],
    "dogru": 2,
    "neden": "apologise for + Ving (neden), apologise to + kişi.",
    "tr": "Geç kaldığı için özür diledi."
   },
   {
    "kok": "The teacher asked us to hand ____ our essays by Friday.",
    "siklar": [
     "down",
     "in",
     "apart",
     "away"
    ],
    "dogru": 1,
    "neden": "Ödevi değerlendirilmek üzere teslim etmek için “hand in” kullanılır.",
    "tr": "Öğretmen kompozisyonlarımızı cumaya kadar teslim etmemizi istedi."
   },
   {
    "kok": "Our town depends ____ tourism.",
    "siklar": [
     "of",
     "on",
     "to",
     "from"
    ],
    "dogru": 1,
    "neden": "depend on: -e bağlı olmak.",
    "tr": "Kasabamız turizme bağlı."
   },
   {
    "kok": "You should pay ____ to the road signs.",
    "siklar": [
     "attention",
     "notice",
     "care",
     "interest"
    ],
    "dogru": 0,
    "neden": "pay attention to: dikkat etmek. (take care, take notice)",
    "tr": "Trafik levhalarına dikkat etmelisin."
   }
  ]
 },
 {
  "id": "tamamlama",
  "baslik": "Cümle tamamlama",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "I'll call you ____ to let you know I'm safe.",
    "siklar": [
     "as soon as I will arrive at the hotel",
     "when I arrived at the hotel",
     "as soon as I arrive at the hotel",
     "since I arrive at the hotel"
    ],
    "dogru": 2,
    "neden": "Burada “as soon as” ile gelecekteki bir an anlatılıyor. Bu yüzden “as soon as I arrive” kullanılır.",
    "tr": "Güvende olduğumu haber vermek için seni ... arayacağım. → otele varır varmaz"
   },
   {
    "kok": "The film was so boring ____.",
    "siklar": [
     "than the one we saw last week",
     "to watch it until the end",
     "that half of the audience left",
     "which nobody liked it"
    ],
    "dogru": 2,
    "neden": "so + sıfat + that + sonuç.",
    "tr": "Film o kadar sıkıcıydı ... → ki seyircilerin yarısı çıktı."
   },
   {
    "kok": "____, he managed to finish the marathon.",
    "siklar": [
     "Although the pain in his knee",
     "Despite the pain in his knee",
     "However his knee was painful",
     "Because of his knee was hurting"
    ],
    "dogru": 1,
    "neden": "Ağrıya rağmen yarışı bitiriyor. “Despite” isim grubuyla kullanılır. “Because of” sonrasında tam cümle gelmez.",
    "tr": "... maratonu bitirmeyi başardı. → Dizindeki ağrıya rağmen"
   },
   {
    "kok": "Not only does she speak three languages, ____.",
    "siklar": [
     "and she neither writes novels",
     "so does she write novels",
     "but she also writes novels",
     "but also writes she novels"
    ],
    "dogru": 2,
    "neden": "Not only ..., but (özne) also ...",
    "tr": "Yalnızca üç dil konuşmakla kalmıyor, ... → aynı zamanda roman da yazıyor."
   },
   {
    "kok": "By the time the police arrived, ____.",
    "siklar": [
     "the thieves are escaping through the window",
     "the thieves have escaped through the window",
     "the thieves had escaped through the window",
     "the thieves will escape through the window"
    ],
    "dogru": 2,
    "neden": "Hırsızlar polis gelmeden önce kaçmış. Önce olan iş past perfect olur.",
    "tr": "Polis gelene kadar ... → hırsızlar pencereden kaçmıştı."
   },
   {
    "kok": "The more you practise, ____.",
    "siklar": [
     "the most confident you become",
     "the more confident you become",
     "you become more confident than",
     "as confident as you become"
    ],
    "dogru": 1,
    "neden": "The more ..., the more ...: ne kadar ... o kadar ...",
    "tr": "Ne kadar çok pratik yaparsan ... → o kadar özgüvenli olursun."
   },
   {
    "kok": "If I had known about the traffic, ____.",
    "siklar": [
     "I take the metro",
     "I had taken the metro",
     "I will take the metro",
     "I would have taken the metro"
    ],
    "dogru": 3,
    "neden": "If + had V3 → would have + V3.",
    "tr": "Trafiği bilseydim ... → metroya binerdim."
   },
   {
    "kok": "She moved to a smaller flat ____.",
    "siklar": [
     "in order to save money",
     "in case saving money",
     "because of save money",
     "so that save money"
    ],
    "dogru": 0,
    "neden": "in order to + V1. so that'ten sonra özne gerekir.",
    "tr": "... daha küçük bir daireye taşındı. → Para biriktirmek için"
   },
   {
    "kok": "Hardly anyone came to the concert ____.",
    "siklar": [
     "although the tickets were very expensive",
     "despite it was raining",
     "because it hadn't been advertised well",
     "so that the tickets were cheap"
    ],
    "dogru": 2,
    "neden": "\"Neredeyse kimse gelmedi, çünkü iyi duyurulmamıştı.\" Anlam ve dilbilgisi birlikte uyan tek şık.",
    "tr": "Konsere neredeyse hiç kimse gelmedi ... → çünkü iyi duyurulmamıştı."
   },
   {
    "kok": "My parents have lived in the same house ____.",
    "siklar": [
     "since ten years",
     "since they got married",
     "for they got married",
     "when they get married"
    ],
    "dogru": 1,
    "neden": "since + başlangıç noktası, for + süre.",
    "tr": "Annemle babam ... aynı evde yaşıyor. → evlendiklerinden beri"
   }
  ]
 },
 {
  "id": "diyalog",
  "baslik": "Diyalog tamamlama",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "A: I've got a job interview tomorrow and I'm really nervous.\nB: ____\nA: That's a good idea. Could you ask me some questions now?",
    "siklar": [
     "I hope the company is near your house.",
     "I've never had an interview in my life.",
     "You should have prepared last week.",
     "Why don't we practise together?"
    ],
    "dogru": 3,
    "neden": "\"That's a good idea\" bir öneriye cevaptır.",
    "tr": "A: Yarın iş görüşmem var ve çok gerginim. B: ... A: İyi fikir. Şimdi bana birkaç soru sorar mısın? → B: Neden birlikte prova yapmıyoruz?"
   },
   {
    "kok": "A: How long will it take to repair my laptop?\nB: ____\nA: That's too long. I need it for a presentation on Friday.",
    "siklar": [
     "At least ten days, I'm afraid.",
     "We can do it while you wait.",
     "It will cost about fifty pounds.",
     "You bought it two years ago."
    ],
    "dogru": 0,
    "neden": "\"too long\" süre söylendiğini gösterir.",
    "tr": "A: Dizüstü bilgisayarımın tamiri ne kadar sürer? B: ... A: Bu çok uzun. Cuma günkü sunum için lazım. → B: Korkarım en az on gün."
   },
   {
    "kok": "A: Excuse me, is this seat taken?\nB: ____\nA: Thanks. It's a relief to sit down on such a crowded train.",
    "siklar": [
     "I'd like a window seat.",
     "No, please sit down.",
     "Yes, I took it yesterday.",
     "Yes, my friend is coming back."
    ],
    "dogru": 1,
    "neden": "\"taken\" = dolu. A oturabildiğine göre yer boş.",
    "tr": "A: Affedersiniz, burası dolu mu? B: ... A: Teşekkürler. Bu kadar kalabalık bir trende oturmak rahatlatıcı. → B: Hayır, buyurun oturun."
   },
   {
    "kok": "A: You look tired. Didn't you sleep well?\nB: ____\nA: Maybe you should ask them to turn the music down.",
    "siklar": [
     "Yes, I went to bed early.",
     "Not really. My neighbours had a party until three.",
     "I slept like a baby, thank you.",
     "No, I drank too much coffee."
    ],
    "dogru": 1,
    "neden": "\"them\" ve \"music\" ipucu: komşular ve parti.",
    "tr": "A: Yorgun görünüyorsun. İyi uyumadın mı? B: ... A: Belki müziğin sesini kısmalarını istemelisin. → B: Pek sayılmaz. Komşularım üçe kadar parti verdi."
   },
   {
    "kok": "A: Have you decided what to study at university?\nB: ____\nA: Really? But you've always hated science!",
    "siklar": [
     "No, I'd rather start working.",
     "Not yet. It's a difficult decision.",
     "Yes, I'm going to study literature.",
     "Yes, I've chosen biology."
    ],
    "dogru": 3,
    "neden": "\"hated science\" cevabın fen dalı olduğunu gösterir.",
    "tr": "A: Üniversitede ne okuyacağına karar verdin mi? B: ... A: Gerçekten mi? Ama sen fenden hep nefret ettin! → B: Evet, biyolojiyi seçtim."
   },
   {
    "kok": "A: I'm thinking of buying a second-hand car.\nB: ____\nA: You're right. I'll ask my uncle; he is a mechanic.",
    "siklar": [
     "New cars are becoming more expensive.",
     "Make sure someone checks the engine first.",
     "My car is five years old now.",
     "I sold my car last month."
    ],
    "dogru": 1,
    "neden": "\"You're right\" + \"mechanic\": bir tavsiyeye cevap.",
    "tr": "A: İkinci el araba almayı düşünüyorum. B: ... A: Haklısın. Amcama sorarım; o tamirci. → B: Önce birinin motoru kontrol etmesini sağla."
   },
   {
    "kok": "A: Did you enjoy the museum?\nB: ____\nA: What a pity! You should have checked the opening hours online.",
    "siklar": [
     "It was fantastic, especially the paintings.",
     "The tickets were more expensive than I thought.",
     "There was a long queue, but we got in.",
     "We couldn't even get in because it was closed."
    ],
    "dogru": 3,
    "neden": "\"opening hours\" kapalı olduğunu gösterir.",
    "tr": "A: Müzeyi beğendin mi? B: ... A: Ne yazık! Açılış saatlerine internetten bakmalıydın. → B: Kapalı olduğu için içeri bile giremedik."
   },
   {
    "kok": "A: Shall we eat out tonight?\nB: ____\nA: Fine. Then I'll cook and you can do the washing-up.",
    "siklar": [
     "I'd rather stay in; I'm trying to save money.",
     "Great, I'll book a table.",
     "I know a nice Italian restaurant.",
     "Sure, what time shall we meet?"
    ],
    "dogru": 0,
    "neden": "Evde yemek yapılacağına göre dışarı çıkma teklifi reddedildi.",
    "tr": "A: Bu akşam dışarıda yiyelim mi? B: ... A: Tamam. O zaman ben yemek yaparım, sen de bulaşıkları yıkarsın. → B: Evde kalmayı tercih ederim; para biriktirmeye çalışıyorum."
   }
  ]
 },
 {
  "id": "okuma1",
  "baslik": "Okuma alıştırması: Fix It, Don't Throw It",
  "metin": [
   "(1) When a toaster stops working, most people throw it away and buy a new one. Repairing it often costs more than replacing it, and many shops no longer offer repairs at all. In 2009, however, a Dutch journalist called Martine Postma decided to do something about this. She organised an event in Amsterdam where volunteers helped visitors to repair their broken things for free. She called it a \"repair café\". Today there are thousands of similar events around the world.",
   "(2) The idea is simple. Once or twice a month, people bring broken lamps, torn clothes, old bicycles or silent radios to a community centre. Volunteers who are good with tools sit down with them and try to solve the problem together. The visitors are not customers; they are expected to watch, ask questions and, if possible, do part of the work themselves. While they are waiting, they can drink coffee and chat with others.",
   "(3) Not everything can be saved. Some modern products are glued together, so they cannot be opened without breaking them. Spare parts may be hard to find or surprisingly expensive. A considerable number of objects leave the café in the same condition as when they arrived. Even so, few visitors go home disappointed, because they have at least learned why the object failed.",
   "(4) Supporters argue that the greatest benefit is not the money people save. A repaired lamp keeps a little waste out of the rubbish dump, but the experience can change the way its owner thinks. Somebody who has repaired one object tends to look at the next broken one differently. The cafés also connect generations: retired engineers and tailors, whose skills were once taken for granted, suddenly find that younger people are eager to learn from them.",
   "(5) Critics point out that such events are too small to solve the problem of electronic waste. That is probably true. Real change will require companies to design products that last longer and can be opened with an ordinary screwdriver. Nevertheless, as more people discover that repair is possible, they may begin to demand exactly that."
  ],
  "dinle": [],
  "ceviri": [
   "(1) Bir ekmek kızartma makinesi bozulunca çoğu insan onu atıp yenisini alır. Tamir ettirmek çoğu zaman yenisini almaktan pahalıdır ve birçok dükkân artık hiç tamir yapmıyor. Ancak 2009'da Martine Postma adlı Hollandalı bir gazeteci bu konuda bir şey yapmaya karar verdi. Amsterdam'da, gönüllülerin ziyaretçilere bozuk eşyalarını ücretsiz tamir etmede yardım ettiği bir etkinlik düzenledi. Adını \"tamir kafesi\" koydu. Bugün dünyada binlerce benzer etkinlik var.",
   "(2) Fikir basit. İnsanlar ayda bir iki kez bozuk lambaları, yırtık giysileri, eski bisikletleri ya da ses vermeyen radyoları bir mahalle merkezine getirir. Alet kullanmayı iyi bilen gönüllüler onlarla birlikte oturur ve sorunu birlikte çözmeye çalışır. Ziyaretçiler müşteri değildir; izlemeleri, soru sormaları ve mümkünse işin bir kısmını kendilerinin yapması beklenir. Beklerken kahve içip başkalarıyla sohbet edebilirler.",
   "(3) Her şey kurtarılamaz. Bazı modern ürünler yapıştırılmıştır, bu yüzden kırılmadan açılamaz. Yedek parça bulmak zor ya da şaşırtıcı derecede pahalı olabilir. Hatırı sayılır miktarda eşya kafeden geldiği gibi ayrılır. Yine de çok az ziyaretçi eve hayal kırıklığıyla döner, çünkü en azından eşyanın neden bozulduğunu öğrenmişlerdir.",
   "(4) Destekçiler, en büyük faydanın insanların tasarruf ettiği para olmadığını savunur. Tamir edilen bir lamba çöplüğe giden atığı biraz azaltır, ama bu deneyim sahibinin düşünme biçimini değiştirebilir. Bir eşyayı tamir etmiş biri, bir sonraki bozuk eşyaya farklı bakma eğilimindedir. Kafeler kuşakları da birleştirir: becerilerinin değeri bir zamanlar bilinmeyen emekli mühendisler ve terziler, birden gençlerin onlardan öğrenmeye istekli olduğunu görür.",
   "(5) Eleştirenler, bu tür etkinliklerin elektronik atık sorununu çözemeyecek kadar küçük olduğuna dikkat çeker. Bu muhtemelen doğru. Gerçek değişim, şirketlerin daha uzun ömürlü ve sıradan bir tornavidayla açılabilen ürünler tasarlamasını gerektirecek. Yine de daha çok insan tamirin mümkün olduğunu keşfettikçe tam da bunu talep etmeye başlayabilir."
  ],
  "sorular": [
   {
    "kok": "What is the main purpose of the text?",
    "siklar": [
     "To persuade readers to become professional repairers",
     "To explain how to fix common household objects",
     "To describe a repair movement and what it can and cannot achieve",
     "To compare Dutch shops with shops in other countries"
    ],
    "dogru": 2,
    "neden": "Metin hem yararlarını (2. ve 4. paragraf) hem sınırlarını (3. ve 5.) anlatıyor. Diğer şıklar ya çok dar ya da metinde yok.",
    "tr": "Metnin ana amacı nedir? → Bir tamir hareketini, neyi başarıp neyi başaramayacağını anlatmak"
   },
   {
    "kok": "According to paragraph 1, why do people usually replace broken things?",
    "siklar": [
     "It is often cheaper than repairing them.",
     "Repair shops do poor work.",
     "Volunteers charge too much.",
     "They enjoy shopping for new products."
    ],
    "dogru": 0,
    "neden": "\"Repairing it often costs more than replacing it.\"",
    "tr": "1. paragrafa göre insanlar bozuk eşyaları neden genellikle yenileriyle değiştirir? → Yenisini almak çoğu zaman tamir ettirmekten daha ucuzdur."
   },
   {
    "kok": "What is expected of the visitors?",
    "siklar": [
     "To take part in the repair as much as they can",
     "To bring their own tools",
     "To leave the object and collect it later",
     "To pay the volunteers a small fee"
    ],
    "dogru": 0,
    "neden": "\"expected to watch, ask questions and, if possible, do part of the work themselves.\"",
    "tr": "Ziyaretçilerden ne beklenir? → Ellerinden geldiğince tamire katılmaları"
   },
   {
    "kok": "The word \"them\" in the phrase \"sit down with them\" (paragraph 2) refers to ____.",
    "siklar": [
     "the people who bring broken things",
     "the volunteers",
     "the tools",
     "the broken lamps"
    ],
    "dogru": 0,
    "neden": "Gönüllüler kiminle oturuyor? Eşya getiren kişilerle.",
    "tr": "\"sit down with them\" ifadesindeki \"them\" (2. paragraf) kimi gösterir? → Bozuk eşya getiren insanları"
   },
   {
    "kok": "Why are few visitors disappointed when an object cannot be repaired?",
    "siklar": [
     "The volunteers promise to try again.",
     "They get their money back.",
     "They understand what went wrong with it.",
     "They receive a new object instead."
    ],
    "dogru": 2,
    "neden": "\"they have at least learned why the object failed.\"",
    "tr": "Bir eşya tamir edilemediğinde neden çok az ziyaretçi hayal kırıklığına uğrar? → Eşyanın neden bozulduğunu anlarlar."
   },
   {
    "kok": "It can be inferred from paragraph 4 that retired engineers and tailors ____.",
    "siklar": [
     "feel that their knowledge is now valued",
     "earn more money than before",
     "prefer to work alone",
     "no longer remember their skills"
    ],
    "dogru": 0,
    "neden": "Eskiden değeri bilinmeyen beceriler (taken for granted) şimdi gençlerin öğrenmek istediği şey.",
    "tr": "4. paragraftan emekli mühendisler ve terziler hakkında ne çıkarılabilir? → Bilgilerine artık değer verildiğini hissederler."
   },
   {
    "kok": "The word \"that\" at the end of the text refers to ____.",
    "siklar": [
     "cheaper electronic goods",
     "products that last longer and can be opened easily",
     "better rubbish collection",
     "a larger number of repair cafés"
    ],
    "dogru": 1,
    "neden": "Bir önceki cümle: \"products that last longer and can be opened with an ordinary screwdriver.\"",
    "tr": "Metnin sonundaki \"that\" neyi gösterir? → Daha uzun ömürlü ve kolay açılabilen ürünleri"
   }
  ]
 },
 {
  "id": "d2-a",
  "baslik": "Deneme 2 · Use of English · Part A",
  "metin": [
   "Honey bees are among the most useful insects in the world, (1) ____ not because of the honey they make. When a bee (2) ____ a flower to collect food, it carries pollen from one plant to (3) ____. Without this service, many fruits and vegetables (4) ____ disappear from our tables. In the last few decades, farmers in many countries (5) ____ that they are losing more and more of their bees. There is no single reason (6) ____ this. Chemicals used in farming, the loss of wild flowers and a small parasite all play a (7) ____. Some farmers now have to (8) ____ bees from companies which transport them from field to field in lorries. Ordinary people can help, too. Even a few pots of flowers on a balcony can (9) ____ a difference, especially if the flowers bloom (10) ____ different times of the year."
  ],
  "dinle": [],
  "ceviri": [
   "Bal arıları dünyadaki en faydalı böceklerdendir, ama yaptıkları bal yüzünden değil. Bir arı yiyecek toplamak için bir çiçeğe konduğunda bir bitkiden diğerine polen taşır. Bu hizmet olmasa birçok meyve ve sebze soframızdan kaybolurdu. Son birkaç on yılda birçok ülkedeki çiftçiler giderek daha çok arı kaybettiklerini fark etti. Bunun tek bir nedeni yok. Tarımda kullanılan kimyasallar, yabani çiçeklerin azalması ve küçük bir parazit bu kayıplarda rol oynuyor. Bazı çiftçiler artık arıları, onları kamyonlarla tarladan tarlaya taşıyan şirketlerden kiralamak zorunda. Sıradan insanlar da yardım edebilir. Balkondaki birkaç saksı çiçek bile fark yaratabilir, özellikle de çiçekler yılın farklı zamanlarında açıyorsa."
  ],
  "sorular": [
   {
    "kok": "(1)",
    "siklar": [
     "or",
     "but",
     "since",
     "so"
    ],
    "dogru": 1,
    "neden": "\"Yararlılar ama nedeni bal değil\": zıtlık.",
    "tr": "but not because of ... = ama ... yüzünden değil"
   },
   {
    "kok": "(2)",
    "siklar": [
     "visits",
     "visited",
     "will visit",
     "is visited"
    ],
    "dogru": 0,
    "neden": "Genel doğru ve \"when\" ile başlayan zaman cümleciği: present simple.",
    "tr": "visit a flower = bir çiçeğe konmak"
   },
   {
    "kok": "(3)",
    "siklar": [
     "another",
     "other",
     "every",
     "each other"
    ],
    "dogru": 0,
    "neden": "“From one plant to another” bir bitkiden diğerine demektir. “Another” burada başka bir tekil bitkinin yerini tutar.",
    "tr": "from one plant to another = bir bitkiden diğerine"
   },
   {
    "kok": "(4)",
    "siklar": [
     "would",
     "had to",
     "must",
     "need"
    ],
    "dogru": 0,
    "neden": "Arıların bu işi yapmadığı varsayımsal durumda ne olacağını “would + V1” ile anlatıyoruz.",
    "tr": "would disappear = kaybolurdu"
   },
   {
    "kok": "(5)",
    "siklar": [
     "notice",
     "was noticing",
     "have noticed",
     "had noticed"
    ],
    "dogru": 2,
    "neden": "\"In the last few decades\" → present perfect.",
    "tr": "have noticed = fark ettiler"
   },
   {
    "kok": "(6)",
    "siklar": [
     "for",
     "with",
     "in",
     "to"
    ],
    "dogru": 0,
    "neden": "reason for: -in nedeni.",
    "tr": "a reason for = bir şeyin nedeni"
   },
   {
    "kok": "(7)",
    "siklar": [
     "game",
     "job",
     "part",
     "place"
    ],
    "dogru": 2,
    "neden": "play a part / role in: rol oynamak.",
    "tr": "play a part = rol oynamak"
   },
   {
    "kok": "(8)",
    "siklar": [
     "lend",
     "earn",
     "rent",
     "owe"
    ],
    "dogru": 2,
    "neden": "rent from: kiralamak. lend = ödünç vermek (to).",
    "tr": "rent = kiralamak"
   },
   {
    "kok": "(9)",
    "siklar": [
     "make",
     "take",
     "get",
     "do"
    ],
    "dogru": 0,
    "neden": "make a difference: fark yaratmak.",
    "tr": "make a difference = fark yaratmak"
   },
   {
    "kok": "(10)",
    "siklar": [
     "on",
     "at",
     "in",
     "to"
    ],
    "dogru": 1,
    "neden": "at different times: farklı zamanlarda.",
    "tr": "at different times = farklı zamanlarda"
   }
  ]
 },
 {
  "id": "d2-b",
  "baslik": "Deneme 2 · Use of English · Part B, C, D",
  "metin": [],
  "dinle": [],
  "ceviri": [],
  "sorular": [
   {
    "kok": "There is only one bus left tonight, and it leaves in five minutes. We had better go now ____.",
    "siklar": [
     "because we caught it",
     "so that we caught it",
     "if we want to catch it",
     "unless we want to catch it"
    ],
    "dogru": 2,
    "neden": "\"Ona yetişmek istiyorsak şimdi çıksak iyi olur.\"",
    "tr": "Bu gece tek otobüs kaldı ve beş dakika sonra kalkıyor. Şimdi gitsek iyi olur ... → ona yetişmek istiyorsak."
   },
   {
    "kok": "No one told me ____.",
    "siklar": [
     "that the meeting had been cancelled",
     "that the meeting had been cancel",
     "that had the meeting been cancelled",
     "about the meeting was cancelled"
    ],
    "dogru": 0,
    "neden": "tell sb that + düz cümle düzeni, geçmişin geçmişi: had been cancelled.",
    "tr": "Kimse bana ... söylemedi. → toplantının iptal edildiğini"
   },
   {
    "kok": "Although he had studied medicine for six years, ____.",
    "siklar": [
     "he decided to become a musician",
     "but he decided to become a musician",
     "because he wanted to be a musician",
     "so he became a doctor"
    ],
    "dogru": 0,
    "neden": "Although cümleciğinden sonraki ana cümle \"but\" ile başlamaz.",
    "tr": "Altı yıl tıp okumuş olmasına rağmen ... → müzisyen olmaya karar verdi."
   },
   {
    "kok": "I'd rather you didn't smoke in here.",
    "siklar": [
     "I don't want you to smoke in here.",
     "You weren't smoking in here.",
     "You don't have to smoke in here.",
     "I prefer smoking in here."
    ],
    "dogru": 0,
    "neden": "would rather + kişi + past simple: başkasının ne yapmasını tercih ettiğini anlatır.",
    "tr": "Burada sigara içmemeni tercih ederim. → Burada sigara içmeni istemiyorum."
   },
   {
    "kok": "The concert had to be put off because the singer was ill.",
    "siklar": [
     "The singer performed although she was ill.",
     "The singer became ill after the concert.",
     "The concert was postponed as the singer was ill.",
     "The concert stopped when the singer became ill."
    ],
    "dogru": 2,
    "neden": "put off = postpone (ertelemek); as = because.",
    "tr": "Şarkıcı hasta olduğu için konser ertelenmek zorunda kaldı. → Şarkıcı hasta olduğundan konser ertelendi."
   },
   {
    "kok": "Unless it stops raining, we can't go hiking.",
    "siklar": [
     "We can go hiking even if it rains.",
     "We can go hiking only if it stops raining.",
     "We went hiking after it stopped raining.",
     "We can't go hiking if it stops raining."
    ],
    "dogru": 1,
    "neden": "unless = if not. \"Yağmur durmazsa gidemeyiz\" = \"ancak durursa gidebiliriz\".",
    "tr": "Yağmur durmazsa yürüyüşe gidemeyiz. → Yalnızca yağmur durursa yürüyüşe gidebiliriz."
   },
   {
    "kok": "A: Excuse me, this jacket I bought here yesterday has a hole in the sleeve.\nB: ____\nA: No, I'd prefer to get my money back, please.",
    "siklar": [
     "I'm so sorry. Would you like a new one instead?",
     "It looks very good on you.",
     "What size do you usually wear?",
     "Do you still have the receipt?"
    ],
    "dogru": 0,
    "neden": "\"No, I'd prefer...\" bir teklifin reddidir.",
    "tr": "A: Affedersiniz, dün buradan aldığım bu ceketin kolunda delik var. B: ... A: Hayır, paramı geri almayı tercih ederim, lütfen. → B: Çok özür dilerim. Yerine yenisini ister misiniz?"
   },
   {
    "kok": "A: I haven't seen you at the gym lately.\nB: ____\nA: I hope it gets better soon. When can you start again?",
    "siklar": [
     "I've been going in the mornings.",
     "I was there yesterday evening.",
     "I hurt my back a few weeks ago.",
     "I've found a cheaper gym."
    ],
    "dogru": 2,
    "neden": "\"I hope it gets better soon\" bir sağlık sorununa cevaptır.",
    "tr": "A: Son zamanlarda seni spor salonunda görmedim. B: ... A: Umarım yakında düzelir. Ne zaman yeniden başlayabilirsin? → B: Birkaç hafta önce sırtımı incittim."
   },
   {
    "kok": "A: Would you mind working this Saturday?\nB: ____\nA: Don't worry, I'll ask somebody else then.",
    "siklar": [
     "Not at all. What time should I come?",
     "No problem, I need the extra money.",
     "Of course not. I'm free all day.",
     "I'm afraid it's my daughter's birthday."
    ],
    "dogru": 3,
    "neden": "Başkasına soracağına göre B kabul etmedi. \"Would you mind\"a \"Not at all\", \"hiç sakıncası yok\" demektir, yani kabuldür.",
    "tr": "A: Bu cumartesi çalışmanın senin için bir sakıncası var mı? B: ... A: Merak etme, o zaman başkasına sorarım. → B: Korkarım o gün kızımın doğum günü."
   },
   {
    "kok": "A: What did you think of the service at the new restaurant?\nB: ____\nA: So did I, but the food was worth it.",
    "siklar": [
     "I don't think it was slow.",
     "I think it's closed on Mondays.",
     "I haven't been there yet.",
     "I thought we waited far too long."
    ],
    "dogru": 3,
    "neden": "\"So did I\" olumlu, past simple bir cümleye katılmaktır; \"but\" yorumun olumsuz olduğunu gösterir.",
    "tr": "A: Yeni restorandaki servisi nasıl buldun? B: ... A: Ben de öyle düşündüm ama yemek buna değerdi. → B: Bence çok fazla bekledik."
   }
  ]
 },
 {
  "id": "d2-r1",
  "baslik": "Deneme 2 · Reading · Text I: The Art of Putting Things Off",
  "metin": [
   "(1) Almost everyone delays unpleasant tasks from time to time. We clean the kitchen when we should be writing a report, or watch \"just one more\" video the night before an exam. This habit is called procrastination, and for a long time it was seen simply as laziness or poor time management. Today many psychologists see it differently.",
   "(2) According to these researchers, procrastination has more to do with emotions than with time. A difficult task makes us feel bored, anxious or unsure of ourselves. By avoiding the task, we avoid the feeling, at least for a while. The relief is real, but it does not last. The task is still there, there is now less time to do it, and we also feel guilty. As a result, starting becomes even harder than before.",
   "(3) This explains why the usual advice, such as buying a diary or making a strict timetable, often fails. A timetable tells us when to work, but it does nothing about the discomfort that made us run away in the first place.",
   "(4) What does help, then? One useful method is to make the first step ridiculously small: not \"write the essay\" but \"open the document and write one sentence\". Such a step is too small to be frightening, and once we have begun, continuing is surprisingly easy. Another is to remove temptations before they appear, for example by leaving the phone in a different room.",
   "(5) Perhaps the most unexpected finding concerns the way we talk to ourselves. In one study, students who forgave themselves for putting off their preparation for a first exam procrastinated less before the next one. Those who were hard on themselves did not improve as much. Being kind to ourselves, it seems, is not an excuse for doing nothing; it may be what allows us to start again."
  ],
  "dinle": [],
  "ceviri": [
   "(1) Hemen herkes hoş olmayan işleri zaman zaman erteler. Rapor yazmamız gerekirken mutfağı temizleriz ya da sınavdan önceki gece \"yalnız bir video daha\" izleriz. Bu alışkanlığa erteleme denir ve uzun süre yalnızca tembellik ya da kötü zaman yönetimi olarak görüldü. Bugün birçok psikolog buna farklı bakıyor.",
   "(2) Bu araştırmacılara göre erteleme zamandan çok duygularla ilgilidir. Zor bir iş bizi sıkar, kaygılandırır ya da kendimizden emin olmamamıza yol açar. İşten kaçınarak, en azından bir süreliğine, bu duygudan kaçınırız. Rahatlama gerçektir ama uzun sürmez. İş hâlâ oradadır, yapmak için artık daha az zaman vardır ve üstelik suçluluk duyarız. Sonuç olarak başlamak eskisinden de zor hâle gelir.",
   "(3) Bu, ajanda almak ya da sıkı bir program yapmak gibi alışılmış tavsiyelerin neden çoğu zaman işe yaramadığını açıklar. Program bize ne zaman çalışacağımızı söyler ama en başta kaçmamıza neden olan rahatsızlık için hiçbir şey yapmaz.",
   "(4) Peki ne işe yarar? Yararlı bir yöntem, ilk adımı gülünç derecede küçültmektir: \"makaleyi yaz\" değil, \"belgeyi aç ve bir cümle yaz\". Böyle bir adım korkutucu olamayacak kadar küçüktür ve bir kez başlayınca devam etmek şaşırtıcı derecede kolaydır. Bir diğeri, ayartıcı şeyleri ortaya çıkmadan kaldırmaktır, örneğin telefonu başka bir odada bırakmak.",
   "(5) Belki de en beklenmedik bulgu, kendimizle nasıl konuştuğumuzla ilgilidir. Bir araştırmada, ilk sınava hazırlanmayı erteledikleri için kendini affeden öğrenciler bir sonrakinden önce daha az erteledi. Kendine sert davrananlar o kadar gelişmedi. Görünüşe göre kendimize nazik olmak hiçbir şey yapmamanın bahanesi değil; yeniden başlamamızı sağlayan şey olabilir."
  ],
  "sorular": [
   {
    "kok": "What is the main idea of the text?",
    "siklar": [
     "Procrastination is mainly about avoiding bad feelings, and it can be reduced.",
     "People who procrastinate are lazier than other people.",
     "A good timetable is the best cure for procrastination.",
     "Students procrastinate more than people who work."
    ],
    "dogru": 0,
    "neden": "2. paragraf nedeni (duygular), 4. ve 5. paragraflar çözümü veriyor.",
    "tr": "Metnin ana fikri nedir? → Erteleme daha çok kötü duygulardan kaçmakla ilgilidir ve azaltılabilir."
   },
   {
    "kok": "In the past, procrastination was generally thought to be ____.",
    "siklar": [
     "a useful habit",
     "a sign of laziness or bad planning",
     "a serious illness",
     "an emotional problem"
    ],
    "dogru": 1,
    "neden": "\"seen simply as laziness or poor time management.\"",
    "tr": "Geçmişte erteleme genellikle ne sanılırdı? → Tembellik ya da kötü planlama belirtisi"
   },
   {
    "kok": "According to paragraph 2, when people avoid a difficult task, they ____.",
    "siklar": [
     "forget about the task completely",
     "usually finish it more quickly",
     "become better at managing their time",
     "feel better only for a short time"
    ],
    "dogru": 3,
    "neden": "\"The relief is real, but it does not last.\"",
    "tr": "2. paragrafa göre insanlar zor bir işten kaçınınca ne olur? → Yalnızca kısa süre daha iyi hissederler."
   },
   {
    "kok": "Why does the writer mention a timetable in paragraph 3?",
    "siklar": [
     "To prove that a diary is more useful",
     "To show that it does not deal with the real cause of the problem",
     "To explain how to prepare one correctly",
     "To recommend it to people who are often late"
    ],
    "dogru": 1,
    "neden": "\"it does nothing about the discomfort...\"",
    "tr": "Yazar 3. paragrafta neden programdan söz ediyor? → Sorunun asıl nedenini çözmediğini göstermek için"
   },
   {
    "kok": "The word \"Another\" in paragraph 4 refers to another ____.",
    "siklar": [
     "method",
     "document",
     "step",
     "essay"
    ],
    "dogru": 0,
    "neden": "\"One useful method is... Another (method) is...\"",
    "tr": "4. paragraftaki \"Another\" neyi gösterir? → Başka bir yöntemi"
   },
   {
    "kok": "The word \"temptations\" in paragraph 4 is closest in meaning to ____.",
    "siklar": [
     "things that attract us away from our work",
     "rewards that we get after working",
     "tasks that we are afraid of",
     "rules that we have to follow"
    ],
    "dogru": 0,
    "neden": "Örnek ipucu veriyor: telefonu başka odaya bırakmak.",
    "tr": "4. paragraftaki \"temptations\" kelimesine anlamca en yakın olan hangisidir? → Bizi işimizden uzaklaştıran çekici şeyler"
   },
   {
    "kok": "The study mentioned in paragraph 5 suggests that ____.",
    "siklar": [
     "being hard on yourself is the quickest way to improve",
     "students who are strict with themselves get the highest marks",
     "few students prepare for their first exam",
     "forgiving yourself can help you to delay less in the future"
    ],
    "dogru": 3,
    "neden": "\"students who forgave themselves... procrastinated less before the next one.\"",
    "tr": "5. paragrafta sözü edilen araştırma neyi düşündürür? → Kendini affetmek ileride daha az ertelemene yardım edebilir."
   }
  ]
 },
 {
  "id": "d2-r2",
  "baslik": "Deneme 2 · Reading · Text II: The Return of the Wolf",
  "metin": [
   "(1) At the beginning of the twentieth century, wolves were regarded as a danger in the United States. They killed farm animals, so the government paid hunters to remove them. By the end of the 1920s, there were no wolf packs left in Yellowstone, the country's oldest national park. Few people at the time thought that this was a loss.",
   "(2) The consequences appeared slowly. Elk, the large deer that wolves used to hunt, grew in number and ate the young trees along the rivers. Fewer trees meant fewer places for birds to nest, and beavers, which need trees to build their dams, almost vanished from parts of the park. Park rangers tried to control the elk themselves, but the results were never satisfactory.",
   "(3) In 1995, after years of argument, wolves were brought to Yellowstone from Canada. Local farmers were worried about their cattle, and some of them went to court to stop the project. In the end, they were unsuccessful, although an organisation agreed to pay for animals killed by wolves.",
   "(4) Since then, the number of elk has dropped, and in many places young trees have grown tall again. Birds and beavers have returned to some valleys. Newspapers and videos often present this as a simple story in which the wolf saved the park.",
   "(5) Scientists are more careful. They agree that wolves matter, but they point out that other things changed in the same period: bears became more common, the weather was drier and people hunted elk outside the park. Moreover, some damaged areas have still not recovered. Nature, they say, is not a machine in which one missing part can be put back and everything works as before."
  ],
  "dinle": [],
  "ceviri": [
   "(1) Yirminci yüzyılın başında kurtlar Amerika Birleşik Devletleri'nde tehlike olarak görülüyordu. Çiftlik hayvanlarını öldürüyorlardı, bu yüzden hükümet onları ortadan kaldırmaları için avcılara para ödedi. 1920'lerin sonunda, ülkenin en eski milli parkı Yellowstone'da hiç kurt sürüsü kalmamıştı. O dönemde bunun bir kayıp olduğunu düşünen pek yoktu.",
   "(2) Sonuçlar yavaş yavaş ortaya çıktı. Kurtların eskiden avladığı iri bir geyik türü olan elkler çoğaldı ve nehir kıyılarındaki genç ağaçları yedi. Daha az ağaç, kuşların yuva yapacağı daha az yer demekti; baraj yapmak için ağaca ihtiyaç duyan kunduzlar parkın bazı bölgelerinden neredeyse yok oldu. Park görevlileri geyikleri kendileri kontrol etmeye çalıştı ama sonuçlar hiçbir zaman tatmin edici olmadı.",
   "(3) 1995'te, yıllar süren tartışmaların ardından, Kanada'dan Yellowstone'a kurt getirildi. Yerel çiftçiler sığırları için endişeliydi ve bazıları projeyi durdurmak için mahkemeye gitti. Sonunda başarılı olamadılar, ama bir kuruluş kurtların öldürdüğü hayvanların parasını ödemeyi kabul etti.",
   "(4) O zamandan beri geyik sayısı düştü ve birçok yerde genç ağaçlar yeniden uzadı. Kuşlar ve kunduzlar bazı vadilere döndü. Gazeteler ve videolar bunu çoğu zaman kurdun parkı kurtardığı basit bir hikâye olarak sunar.",
   "(5) Bilim insanları daha temkinli. Kurtların önemli olduğunu kabul ediyorlar ama aynı dönemde başka şeylerin de değiştiğine dikkat çekiyorlar: ayılar çoğaldı, hava daha kuraktı ve insanlar parkın dışında geyik avladı. Üstelik zarar gören bazı alanlar hâlâ toparlanamadı. Onlara göre doğa, eksik bir parça yerine takılınca her şeyin eskisi gibi çalıştığı bir makine değildir."
  ],
  "sorular": [
   {
    "kok": "Wolf packs disappeared from Yellowstone because ____.",
    "siklar": [
     "they moved north to Canada",
     "hunters were paid to get rid of them",
     "the trees in the park were cut down",
     "elk ate all their food"
    ],
    "dogru": 1,
    "neden": "\"the government paid hunters to remove them.\"",
    "tr": "Kurt sürüleri Yellowstone'dan neden kayboldu? → Avcılara onları ortadan kaldırmaları için para ödendi."
   },
   {
    "kok": "Which of the following is NOT mentioned as a result of the growing number of elk?",
    "siklar": [
     "Birds had fewer places to nest.",
     "Farmers lost their land.",
     "Beavers became rare in some areas.",
     "There were fewer young trees by the rivers."
    ],
    "dogru": 1,
    "neden": "NOT sorusunda üç şıkkı metinde bul, kalan cevaptır.",
    "tr": "Hangisi geyik sayısının artmasının sonucu olarak SÖYLENMEMİŞTİR? → Çiftçiler topraklarını kaybetti."
   },
   {
    "kok": "The word \"vanished\" in paragraph 2 is closest in meaning to ____.",
    "siklar": [
     "increased",
     "disappeared",
     "arrived",
     "improved"
    ],
    "dogru": 1,
    "neden": "vanish = disappear: yok olmak. \"almost vanished\" = neredeyse yok oldu.",
    "tr": "2. paragraftaki \"vanished\" kelimesine anlamca en yakın olan hangisidir? → yok oldu"
   },
   {
    "kok": "The word \"they\" in \"In the end, they were unsuccessful\" (paragraph 3) refers to ____.",
    "siklar": [
     "the cattle",
     "the wolves from Canada",
     "the farmers who went to court",
     "the people who supported the project"
    ],
    "dogru": 2,
    "neden": "Bir önceki cümlenin öznesi: \"some of them went to court\".",
    "tr": "\"In the end, they were unsuccessful\" (3. paragraf) cümlesindeki \"they\" kimi gösterir? → Mahkemeye giden çiftçileri"
   },
   {
    "kok": "What do we learn about the project in 1995?",
    "siklar": [
     "It went ahead although some people were against it.",
     "It cost less than people had expected.",
     "All the local farmers supported it.",
     "It was cancelled before it began."
    ],
    "dogru": 0,
    "neden": "Çiftçiler durdurmaya çalıştı ama başaramadı.",
    "tr": "1995'teki proje hakkında ne öğreniyoruz? → Bazı insanlar karşı olsa da gerçekleşti."
   },
   {
    "kok": "What do scientists think of the popular story about the wolf?",
    "siklar": [
     "It is too simple.",
     "It is completely false.",
     "It has been fully proved.",
     "It is dangerous for wolves."
    ],
    "dogru": 0,
    "neden": "\"They agree that wolves matter, but...\" Yani tamamen yanlış değil, eksik.",
    "tr": "Bilim insanları kurtla ilgili yaygın hikâye hakkında ne düşünüyor? → Fazla basit."
   }
  ]
 },
 {
  "id": "d2-r3",
  "baslik": "Deneme 2 · Reading · Text III: Working Less, Doing the Same?",
  "metin": [
   "(1) For most of the last hundred years, the five-day working week has seemed as natural as the seasons. In fact, it is a fairly recent invention; before that, many factory workers had only Sunday off. Now some companies are asking whether it is time for the next step: a four-day week without a cut in pay.",
   "(2) In 2022, sixty-one companies in the United Kingdom took part in a six-month experiment. These companies had around 2,900 employees in total. On average, the employees worked fewer hours but received their full salary. In return, they promised to try to produce as much as before.",
   "(3) The organisers reported encouraging results. On average, income at the companies that shared their figures stayed about the same, while many workers said that they felt less stressed and found it easier to combine their jobs with family life. The number of people who left their jobs also fell. When the trial ended, most of the companies decided to go on with the shorter week.",
   "(4) How is it possible to do the same work in less time? The companies did not simply ask people to work faster. They looked for wasted time. Meetings were shortened or replaced by brief messages, and some offices introduced \"quiet hours\" in which nobody was allowed to interrupt a colleague.",
   "(5) However, the trial does not prove that the idea would work everywhere. The companies had volunteered, so they probably believed in the plan from the beginning. It is also easier to save time in an office than in a hospital or a school, where somebody has to be present every day. In such places, a four-day week would mean hiring more staff, and that costs money.",
   "(6) Even many supporters of the idea accept this. They do not claim that every workplace should close on Fridays. Their point is that we should stop measuring work by the number of hours people spend at their desks."
  ],
  "dinle": [],
  "ceviri": [
   "(1) Son yüz yılın büyük bölümünde beş günlük çalışma haftası mevsimler kadar doğal göründü. Aslında oldukça yeni bir icattır; ondan önce birçok fabrika işçisinin yalnızca pazar günü tatildi. Şimdi bazı şirketler bir sonraki adımın zamanının gelip gelmediğini soruyor: ücret kesintisi olmadan dört günlük hafta.",
   "(2) 2022'de Birleşik Krallık'ta altmış bir şirket altı aylık bir denemeye katıldı. Bu şirketlerin toplam yaklaşık 2.900 çalışanı vardı. Çalışanlar ortalama olarak daha az saat çalıştı ama maaşlarını tam aldı. Karşılığında eskisi kadar üretmeye çalışacaklarına söz verdiler.",
   "(3) Düzenleyenler umut verici sonuçlar bildirdi. Rakamlarını paylaşan şirketlerde gelir ortalama olarak yaklaşık aynı kaldı; birçok çalışan ise daha az stresli hissettiğini ve işiyle aile hayatını birleştirmeyi daha kolay bulduğunu söyledi. İşten ayrılanların sayısı da düştü. Deneme bitince şirketlerin çoğu daha kısa haftayla devam etmeye karar verdi.",
   "(4) Aynı işi daha kısa sürede yapmak nasıl mümkün olur? Şirketler insanlardan yalnızca daha hızlı çalışmalarını istemedi. Boşa giden zamanı aradılar. Toplantılar kısaltıldı ya da yerine kısa mesajlar geldi; bazı ofisler kimsenin bir iş arkadaşını bölmesine izin verilmeyen \"sessiz saatler\" başlattı.",
   "(5) Ancak deneme, fikrin her yerde işe yarayacağını kanıtlamaz. Şirketler gönüllüydü, yani muhtemelen plana en baştan inanıyorlardı. Ayrıca bir ofiste zaman kazanmak, her gün birinin bulunması gereken bir hastane ya da okuldan daha kolaydır. Böyle yerlerde dört günlük hafta daha çok personel almak demektir, bu da para ister.",
   "(6) Fikrin birçok destekçisi bile bunu kabul ediyor. Her iş yerinin cuma günleri kapanması gerektiğini iddia etmiyorlar. Demek istedikleri şu: işi, insanların masa başında geçirdiği saatle ölçmeyi bırakmalıyız."
  ],
  "sorular": [
   {
    "kok": "In paragraph 1, the writer suggests that the five-day week ____.",
    "siklar": [
     "was invented by factory workers",
     "is not as old as people may think",
     "is the most natural way of working",
     "will disappear in a few years"
    ],
    "dogru": 1,
    "neden": "\"In fact, it is a fairly recent invention.\"",
    "tr": "Yazar 1. paragrafta beş günlük çalışma haftası hakkında ne ima ediyor? → İnsanların sandığı kadar eski olmadığını."
   },
   {
    "kok": "During the experiment, employees generally ____.",
    "siklar": [
     "worked the same number of hours in four days",
     "decided how much they should earn",
     "accepted a lower salary",
     "worked fewer hours for the same pay"
    ],
    "dogru": 3,
    "neden": "\"worked fewer hours but received their full salary.\"",
    "tr": "Deneme sırasında çalışanlar genel olarak ne yaptı? → Aynı ücretle daha az saat çalıştı."
   },
   {
    "kok": "Which of the following is NOT reported as a result of the experiment?",
    "siklar": [
     "Many workers felt less stress.",
     "The companies earned much more money.",
     "Fewer people left their jobs.",
     "Family life became easier to organise."
    ],
    "dogru": 1,
    "neden": "Gelir \"stayed about the same\": yaklaşık aynı kaldı, çok artmadı.",
    "tr": "Hangisi denemenin sonucu olarak BİLDİRİLMEMİŞTİR? → Şirketler çok daha fazla para kazandı."
   },
   {
    "kok": "According to paragraph 4, the companies saved time mainly by ____.",
    "siklar": [
     "employing more people",
     "making people work faster",
     "letting people work from home",
     "reducing unnecessary activities"
    ],
    "dogru": 3,
    "neden": "\"They looked for wasted time.\"",
    "tr": "4. paragrafa göre şirketler zamanı esas olarak nasıl kazandı? → Gereksiz işleri azaltarak"
   },
   {
    "kok": "The word \"interrupt\" in paragraph 4 is closest in meaning to ____.",
    "siklar": [
     "criticise",
     "pay",
     "help",
     "disturb"
    ],
    "dogru": 3,
    "neden": "\"quiet hours\" ipucu: kimse kimseyi bölmüyor.",
    "tr": "4. paragraftaki \"interrupt\" kelimesine anlamca en yakın olan hangisidir? → rahatsız etmek, bölmek"
   },
   {
    "kok": "Why does the writer mention that the companies had volunteered?",
    "siklar": [
     "To explain why the experiment was so cheap",
     "To suggest that the results may not be true for all companies",
     "To show that the workers were not paid",
     "To praise the companies for their courage"
    ],
    "dogru": 1,
    "neden": "5. paragrafın ilk cümlesi ana fikri veriyor: her yerde işe yarayacağı kanıtlanmadı.",
    "tr": "Yazar şirketlerin gönüllü olduğundan neden söz ediyor? → Sonuçların her şirket için geçerli olmayabileceğini düşündürmek için"
   },
   {
    "kok": "What do supporters of the idea mainly believe?",
    "siklar": [
     "Employees should be paid by the hour.",
     "Every workplace should close on Fridays.",
     "Hospitals should be the first to change.",
     "Work should not be judged by hours alone."
    ],
    "dogru": 3,
    "neden": "Son cümle.",
    "tr": "Fikrin destekçileri esas olarak neye inanıyor? → İş yalnızca saatle değerlendirilmemeli."
   }
  ]
 },
 {
  "id": "d2-l1",
  "baslik": "Deneme 2 · Listening · Part A: Radyo söyleşisi",
  "metin": [],
  "dinle": [
   "Host: Welcome back to City Voices. My guest today is Laura Bennett, who gave up a career in law to bake bread. Laura, was baking always your dream?",
   "Laura: Not at all. As a child, I wanted to be a vet. I only started baking at university, because the bread in our student kitchen was awful.",
   "Host: So why did you leave your job as a lawyer?",
   "Laura: People think it was the stress, or the long hours. Actually, I could handle those. The problem was that I rarely saw the results of my work right away. A case could take four years. With bread, you know by lunchtime whether you have done a good job.",
   "Host: How did your family react?",
   "Laura: My mother was surprisingly calm. My father was upset and wouldn’t discuss it with me for weeks. He had paid for my education, you see. Now he comes to the bakery every Saturday and tells the customers that it was his idea!",
   "Host: What was the hardest part of the first year?",
   "Laura: Everyone warns you about getting up at three in the morning, but I got used to that quickly. What really surprised me was the paperwork. I thought I had left that behind. Luckily, my legal training helped, so I didn't have to pay anyone to do it.",
   "Host: And you deliver your bread by bicycle?",
   "Laura: Yes. It began as a way to save money, because I couldn't afford a van. Then customers started taking photos of the bike, and it became our best advertisement. I could buy a van now, but I won't.",
   "Host: What's next? More shops?",
   "Laura: Two people have offered me money to open new branches, but I said no. I'd like to offer evening classes instead, so that people can bake at home.",
   "Host: Won't you lose customers that way?",
   "Laura: My accountant says so! But I think people who understand bread buy better bread."
  ],
  "ceviri": [
   "Sunucu: City Voices'a yeniden hoş geldiniz. Bugünkü konuğum, ekmek yapmak için hukuk kariyerini bırakan Laura Bennett. Laura, fırıncılık hep hayalin miydi?",
   "Laura: Hiç de değil. Çocukken veteriner olmak istiyordum. Fırıncılığa ancak üniversitede başladım, çünkü öğrenci mutfağımızdaki ekmek berbattı.",
   "Sunucu: Peki avukatlığı neden bıraktın?",
   "Laura: İnsanlar stres ya da uzun çalışma saatleri yüzünden bıraktığımı sanıyor. Aslında bunlarla baş edebiliyordum. Sorun, işimin sonuçlarını hemen görebildiğim durumların çok az olmasıydı. Bir dava dört yıl sürebiliyordu. Ekmek yaparken ise iyi iş çıkarıp çıkarmadığını en geç öğle vakti anlarsın.",
   "Sunucu: Ailen nasıl tepki verdi?",
   "Laura: Annem şaşırtıcı derecede sakindi. Babam üzüldü ve haftalarca benimle bu konuyu konuşmak istemedi. Ne de olsa eğitim masraflarımı o karşılamıştı. Şimdi her cumartesi fırına gelip müşterilere bunun kendi fikri olduğunu söylüyor!",
   "Sunucu: İlk yılın en zor kısmı neydi?",
   "Laura: Herkes seni sabahın üçünde kalkmak konusunda uyarır ama ben buna çabuk alıştım. Beni asıl şaşırtan evrak işiydi. Onu geride bıraktığımı sanıyordum. Neyse ki hukuk eğitimim işe yaradı, böylece bunu yapması için kimseye para ödemek zorunda kalmadım.",
   "Sunucu: Ekmeklerini de bisikletle mi dağıtıyorsun?",
   "Laura: Evet. Masrafı azaltmak için başladı, çünkü kamyonet alacak param yoktu. Sonra müşteriler bisikletin fotoğrafını çekmeye başladı ve en iyi reklamımız oldu. Şimdi kamyonet alabilirim ama almayacağım.",
   "Sunucu: Sırada ne var? Yeni dükkânlar mı?",
   "Laura: İki kişi yeni şube açmam için para teklif etti ama hayır dedim. Onun yerine insanlar evde ekmek yapabilsin diye akşam kursları vermek isterim.",
   "Sunucu: Böyle müşteri kaybetmez misin?",
   "Laura: Muhasebecim öyle diyor! Ama bence ekmekten anlayan insanlar daha iyi ekmek alır."
  ],
  "sorular": [
   {
    "kok": "Laura started baking because ____.",
    "siklar": [
     "her mother taught her how to do it",
     "the bread where she lived as a student was bad",
     "it had been her dream since childhood"
    ],
    "dogru": 1,
    "neden": "Çeldirici: \"was baking always your dream?\" sorusuna \"Not at all\" diyor.",
    "tr": "Laura fırıncılığa neden başladı? → Öğrenciyken yaşadığı yerdeki ekmek kötüydü."
   },
   {
    "kok": "Laura left her job as a lawyer because ____.",
    "siklar": [
     "the working hours were too long",
     "the stress was making her ill",
     "she couldn't see the results of her work quickly"
    ],
    "dogru": 2,
    "neden": "\"Actually, I could handle those\" iki çeldiriciyi eler.",
    "tr": "Laura avukatlığı neden bıraktı? → İşinin sonucunu çabuk göremiyordu."
   },
   {
    "kok": "At first, Laura's father ____.",
    "siklar": [
     "was unhappy with her decision",
     "stayed very calm",
     "said it was his idea"
    ],
    "dogru": 0,
    "neden": "Sakin olan anne. \"his idea\" şimdi söylediği şey; soru \"At first\" diyor.",
    "tr": "Laura'nın babası ilk başta nasıldı? → Kararından memnun değildi."
   },
   {
    "kok": "What surprised Laura in the first year?",
    "siklar": [
     "Having to do paperwork again",
     "Getting up very early",
     "The cost of hiring an expert"
    ],
    "dogru": 0,
    "neden": "\"What really surprised me was the paperwork.\"",
    "tr": "Laura'yı ilk yıl ne şaşırttı? → Yeniden evrak işi yapmak zorunda kalmak"
   },
   {
    "kok": "Laura still uses a bicycle because ____.",
    "siklar": [
     "it is good publicity for the bakery",
     "she can't afford a van",
     "she doesn't like driving"
    ],
    "dogru": 0,
    "neden": "\"couldn't afford\" geçmişteydi; şimdi \"best advertisement\".",
    "tr": "Laura neden hâlâ bisiklet kullanıyor? → Fırın için iyi reklam oluyor."
   },
   {
    "kok": "What would Laura like to do next?",
    "siklar": [
     "Sell her bakery",
     "Teach people how to bake",
     "Open new branches"
    ],
    "dogru": 1,
    "neden": "\"offer evening classes instead.\"",
    "tr": "Laura bundan sonra ne yapmak istiyor? → İnsanlara ekmek yapmayı öğretmek"
   }
  ]
 },
 {
  "id": "d2-l2",
  "baslik": "Deneme 2 · Listening · Part B: Belgesel",
  "metin": [],
  "dinle": [
   "Narrator: On a frozen island between Norway and the North Pole, a narrow concrete entrance projects from the side of a mountain. Behind it, a tunnel leads more than one hundred metres into the rock. This is the Svalbard Global Seed Vault, and it protects something more valuable than gold: the seeds of the plants we eat.",
   "Narrator: There are many seed banks around the world. They store samples so that scientists can develop plants that survive disease or dry weather. But many of these banks are at risk. Some have been destroyed by war, others by floods or fire, and sometimes the reason is as simple as a broken freezer. Svalbard was built as a backup. If a seed bank loses its collection, it can ask for its own samples back.",
   "Narrator: Why here? The island is far from most conflicts, and the vault is well above sea level. Above all, the rock around the storage rooms stays frozen all year. The seeds are kept at minus eighteen degrees by electric cooling, but if the power failed, the rock would keep them cold for a long time.",
   "Narrator: The vault opened in 2008. Today it holds more than one million samples from almost every country. The seeds do not belong to Norway, however. Each box remains the property of the country or organisation that sent it, and no one else is allowed to open it.",
   "Narrator: Many people expected that the vault would not be needed for a very long time. In fact, the first request came in 2015. Scientists who had worked in Syria had been forced to leave their seed bank near the city of Aleppo because of the war. They took seeds out of Svalbard, planted them in Lebanon and Morocco, and later sent new seeds back.",
   "Narrator: The vault itself has had problems, too. In 2016, unusually warm weather caused water to run into the entrance tunnel. No seeds were damaged, but engineers rebuilt the tunnel to make it waterproof. It was a useful reminder: even one of the safest places on earth is not completely safe from a changing climate."
  ],
  "ceviri": [
   "Anlatıcı: Norveç ile Kuzey Kutbu arasındaki buzlu bir adada, bir dağın yamacında dışarı doğru uzanan dar, beton bir giriş var. Arkasında, yüz metreden uzun bir tünel kayanın içine uzanır. Burası Svalbard Küresel Tohum Deposu'dur ve altından daha değerli bir şeyi korur: yediğimiz bitkilerin tohumlarını.",
   "Anlatıcı: Dünyada birçok tohum bankası var. Bilim insanları hastalığa ya da kurak havaya dayanan bitkiler geliştirebilsin diye örnekler saklarlar. Ama bu bankaların birçoğu risk altında. Bazıları savaşta, bazıları sel ya da yangında yok oldu; kimi zaman neden, bozulan bir dondurucu kadar basit. Svalbard bir yedek olarak kuruldu. Bir tohum bankası koleksiyonunu kaybederse kendi örneklerini geri isteyebilir.",
   "Anlatıcı: Neden burası? Ada çoğu çatışmadan uzak ve depo deniz seviyesinin epey üstünde. Hepsinden önemlisi, depo odalarının çevresindeki kaya bütün yıl donmuş kalıyor. Tohumlar elektrikli soğutmayla eksi on sekiz derecede tutulur, ama elektrik kesilse kaya onları uzun süre soğuk tutar.",
   "Anlatıcı: Depo 2008'de açıldı. Bugün hemen her ülkeden bir milyondan fazla örnek barındırıyor. Ancak tohumlar Norveç'in değil. Her kutu, onu gönderen ülkenin ya da kuruluşun malı olarak kalır ve başka kimsenin açmasına izin verilmez.",
   "Anlatıcı: Birçok kişi depoya çok uzun süre ihtiyaç olmayacağını düşünüyordu. Aslında ilk talep 2015'te geldi. Suriye'de çalışmış bilim insanları, savaş yüzünden Halep yakınındaki tohum bankalarını terk etmek zorunda kalmıştı. Svalbard'dan tohum aldılar, Lübnan ve Fas'ta ektiler, sonra da yeni tohumları geri gönderdiler.",
   "Anlatıcı: Deponun kendisi de sorun yaşadı. 2016'da alışılmadık derecede sıcak hava, giriş tüneline su dolmasına yol açtı. Hiçbir tohum zarar görmedi ama mühendisler tüneli su geçirmez hâle getirmek için yeniden yaptı. Bu yararlı bir hatırlatmaydı: dünyanın en güvenli yerlerinden biri bile değişen iklimden tamamen korunmuş değil."
  ],
  "sorular": [
   {
    "kok": "The seed vault is located ____.",
    "siklar": [
     "inside a mountain",
     "in a Norwegian city",
     "under the sea"
    ],
    "dogru": 0,
    "neden": "\"a tunnel leads... into the rock.\"",
    "tr": "Tohum deposu nerede bulunur? → Bir dağın içinde"
   },
   {
    "kok": "According to the speaker, seeds are sometimes lost because ____.",
    "siklar": [
     "scientists sell them",
     "farmers plant too many of them",
     "equipment breaks down"
    ],
    "dogru": 2,
    "neden": "\"as simple as a broken freezer.\"",
    "tr": "Konuşmacıya göre tohumlar bazen neden kaybedilir? → Ekipman bozulur."
   },
   {
    "kok": "What is the main purpose of the vault in Svalbard?",
    "siklar": [
     "To keep copies for other seed banks",
     "To develop new kinds of plants",
     "To sell seeds to farmers"
    ],
    "dogru": 0,
    "neden": "\"Svalbard was built as a backup.\" Yeni bitki geliştirmek diğer bankaların işi.",
    "tr": "Svalbard'daki deponun ana amacı nedir? → Diğer tohum bankaları için kopya saklamak"
   },
   {
    "kok": "What is the most important reason for choosing this island?",
    "siklar": [
     "It is far from most wars.",
     "It is high above the sea.",
     "The rock around the seeds is always frozen."
    ],
    "dogru": 2,
    "neden": "Üçü de söyleniyor; \"Above all\" en önemlisini gösterir.",
    "tr": "Bu adanın seçilmesinin en önemli nedeni nedir? → Tohumların çevresindeki kaya sürekli donmuş hâlde kalır."
   },
   {
    "kok": "Who owns the seeds in the vault?",
    "siklar": [
     "The government of Norway",
     "An international company",
     "Those who sent them"
    ],
    "dogru": 2,
    "neden": "\"Each box remains the property of the country or organisation that sent it.\"",
    "tr": "Depodaki tohumlar kime ait? → Onları gönderenlere"
   },
   {
    "kok": "The first request for seeds in 2015 ____.",
    "siklar": [
     "was refused because of the war",
     "came earlier than many people had expected",
     "was made by scientists in Norway"
    ],
    "dogru": 1,
    "neden": "\"Many people expected... In fact...\" beklentinin tersini haber verir.",
    "tr": "2015'teki ilk tohum talebi nasıldı? → Birçok kişinin beklediğinden erken geldi."
   },
   {
    "kok": "What did the scientists who had worked in Syria do?",
    "siklar": [
     "They planted the seeds near Aleppo.",
     "They later returned new seeds to the vault.",
     "They kept all the seeds for themselves."
    ],
    "dogru": 1,
    "neden": "\"later sent new seeds back.\" Aleppo ayrıldıkları yer.",
    "tr": "Suriye'de çalışmış bilim insanları ne yaptı? → Sonradan depoya yeni tohum geri gönderdiler."
   },
   {
    "kok": "In 2016, warm weather ____.",
    "siklar": [
     "caused water to enter the tunnel",
     "damaged some of the seeds",
     "stopped the electric cooling"
    ],
    "dogru": 0,
    "neden": "\"No seeds were damaged.\"",
    "tr": "2016'da sıcak hava ... → tünele su girmesine yol açtı."
   }
  ]
 },
 {
  "id": "d2-l3",
  "baslik": "Deneme 2 · Listening · Part C: Dizi eleştirisi",
  "metin": [],
  "dinle": [
   "Reviewer: Good evening and welcome to Screen Time. Two new series started this week, and they couldn't be more different. Let's begin with The Last Ferry, a mystery set on a small Scottish island. On the night of a storm, a ferry arrives with nobody on board. It sounds like a typical ghost story, but it isn't. The writer, Helen Marsh, says that she got the idea from a newspaper report which she read on holiday, not from a dream, as some websites claim.",
   "Reviewer: The story moves slowly, and you will have to be patient during the first two episodes. After that, though, I simply couldn't stop watching. What makes it special is the sound: the wind, the waves, the long silences. Watch it with good headphones if you can. The only weak point is the ending, which explains too much. I would have preferred a bit of mystery.",
   "Reviewer: Next, Table for Nine, a comedy about a family who run a restaurant together. The star is Marco Bellini. You probably know him as the serious detective in City of Rain, so it's a surprise to find out how funny he can be. The jokes come quickly, and each episode is only twenty-five minutes long.",
   "Reviewer: Critics have complained that the story is not very original, and they're right: we've all seen angry chefs before. But the family feels real, probably because three of the actors are actually brothers and sisters. My children loved it, and so did my mother, which hardly ever happens.",
   "Reviewer: So, if you want something that the whole family can enjoy on a Sunday evening, choose Table for Nine. If you prefer to watch alone in the dark, take The Last Ferry."
  ],
  "ceviri": [
   "Eleştirmen: İyi akşamlar, Screen Time'a hoş geldiniz. Bu hafta iki yeni dizi başladı ve birbirlerinden daha farklı olamazlardı. The Last Ferry ile başlayalım; küçük bir İskoç adasında geçen bir gizem. Fırtınalı bir gecede, içinde kimse olmayan bir feribot gelir. Sıradan bir hayalet hikâyesi gibi duruyor ama değil. Yazar Helen Marsh, fikri bazı sitelerin iddia ettiği gibi bir rüyadan değil, tatilde okuduğu bir gazete haberinden aldığını söylüyor.",
   "Eleştirmen: Hikâye yavaş ilerliyor ve ilk iki bölümde sabırlı olmanız gerekecek. Ama ondan sonra izlemeyi bir türlü bırakamadım. Onu özel yapan şey sesi: rüzgâr, dalgalar, uzun sessizlikler. Mümkünse iyi bir kulaklıkla izleyin. Tek zayıf yanı sonu, çünkü fazla açıklıyor. Biraz gizem kalmasını tercih ederdim.",
   "Eleştirmen: Sırada Table for Nine var; birlikte restoran işleten bir aile hakkında bir komedi. Başrolde Marco Bellini var. Onu muhtemelen City of Rain'deki ciddi dedektif olarak tanıyorsunuz, bu yüzden ne kadar komik olabildiğini görmek şaşırtıcı. Espriler peş peşe geliyor ve her bölüm yalnızca yirmi beş dakika.",
   "Eleştirmen: Eleştirmenler hikâyenin pek özgün olmadığından yakındı ve haklılar: öfkeli aşçıları hepimiz daha önce gördük. Ama aile gerçek gibi, muhtemelen oyuncuların üçü gerçekten kardeş olduğu için. Çocuklarım bayıldı, annem de öyle; bu neredeyse hiç olmaz.",
   "Eleştirmen: Yani pazar akşamı bütün ailenin keyif alacağı bir şey istiyorsanız Table for Nine'ı seçin. Karanlıkta tek başına izlemeyi tercih ediyorsanız The Last Ferry'yi seçin."
  ],
  "sorular": [
   {
    "kok": "The idea for The Last Ferry came from ____.",
    "siklar": [
     "an old ghost story",
     "a dream",
     "a newspaper report"
    ],
    "dogru": 2,
    "neden": "\"not from a dream, as some websites claim.\"",
    "tr": "The Last Ferry'nin fikri nereden geldi? → Bir gazete haberinden"
   },
   {
    "kok": "The reviewer says that The Last Ferry ____.",
    "siklar": [
     "is too fast to follow",
     "is boring from beginning to end",
     "gets exciting after a slow start"
    ],
    "dogru": 2,
    "neden": "\"After that, though, I simply couldn't stop watching.\"",
    "tr": "Eleştirmen The Last Ferry hakkında ne diyor? → Yavaş başlıyor, sonra heyecanlı hâle geliyor."
   },
   {
    "kok": "What did the reviewer NOT like about The Last Ferry?",
    "siklar": [
     "The sound",
     "The actors",
     "The ending"
    ],
    "dogru": 2,
    "neden": "\"The only weak point is the ending.\"",
    "tr": "Eleştirmen The Last Ferry'nin nesini BEĞENMEDİ? → Sonunu"
   },
   {
    "kok": "Marco Bellini is well known for ____.",
    "siklar": [
     "a serious role",
     "his comedies",
     "a cooking programme"
    ],
    "dogru": 0,
    "neden": "\"the serious detective in City of Rain.\"",
    "tr": "Marco Bellini neyle tanınıyor? → Ciddi bir rolle"
   },
   {
    "kok": "The reviewer agrees with the critics that Table for Nine ____.",
    "siklar": [
     "is too long",
     "is not very original",
     "is not funny"
    ],
    "dogru": 1,
    "neden": "\"and they're right.\"",
    "tr": "Eleştirmen, Table for Nine hakkında diğer eleştirmenlerle hangi konuda aynı fikirde? → Pek özgün değil."
   },
   {
    "kok": "The reviewer recommends Table for Nine to ____.",
    "siklar": [
     "families who want to watch something together",
     "people who enjoy mysteries",
     "viewers who prefer to watch alone"
    ],
    "dogru": 0,
    "neden": "\"something that the whole family can enjoy.\"",
    "tr": "Eleştirmen Table for Nine'ı kime öneriyor? → Birlikte bir şey izlemek isteyen ailelere"
   }
  ]
 }
];
