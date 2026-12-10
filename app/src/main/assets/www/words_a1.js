// Формат строки: türkçe | o'zbekcha | izoh (необязательно)
const BOOK = {
'A1.1': `
ad | ism, ot, nom | isim
ağaç | daraxt
alkol | alkogol
Almanya | Germaniya
anneler günü | onalar kuni
araba | mashina (avtomobil)
arkadaş | o'rtoq, do'st (oshna)
avukat | advokat
Avusturya | Avstriya
az | oz, kam
baba | ota
bahçe | bog'
balık | baliq
banka | bank
bardak | stakan
bay | janob
bayan | xonim
bayram | bayram
bebek | chaqaloq
bey | yigit, janob
bilet | bilet, chipta
bilgisayar | kompyuter
bulaşık | yuvilmagan idish-tovoq
büro | ofis, byuro
büyük | katta
cami | masjid
cetvel | chizg'ich
ceviz | yong'oq
çamaşır | yuvilmagan kir kiyimlar
çanta | sumka
çarşı | bozor
çay | choy
çiçek | gul
Çin | Xitoy
çocuk | bola
çok | ko'p
defter | daftar
deniz | dengiz
ders | dars
doğum günü | tug'ilgan kun
doktor | shifokor
dolap | shkaf
düğün | to'y
eczane | dorixona
ekmek | non
elbise | ko'ylak (ayollar ko'ylagi)
elma | olma
erkek | erkak (o'g'il bola)
ev | uy
fare | kalamush
fındık | yong'oq turi (fundiq)
fırça | cho'tka
film | film
Fransa | Fransiya
futbolcu | futbolchi
garson | ofitsiant
göz | ko'z
gül | atirgul
güzel | chiroyli
hâl | hol-ahvol
halı | gilam
hanım | xonim
hastalık | kasallik
havuç | sabzi
hayal | xayol
hemşire | hamshira | erkaklarga nisbatan ham ishlatiladi
hiç | hech, umuman
ıspanak | ismaloq
ızgara | qo'ra, mangal
ideal | ideal, mukammal
inek | sigir
İngiltere | Angliya
insan | inson
İspanya | Ispaniya
iş | ish, yumush
İtalya | Italiya
Japonya | Yaponiya
jeton | metro jetoni (tanga)
jilet | britva
kadın | ayol, xotin
kafe | kafe
kahve | qahva
kalabalık | gavjum, tiqilinch
kalem | qalam / ruchka
kurşun kalem | qalam (grifelli)
kalp | yurak, qalb
kapı | eshik
kedi | mushuk
kız | qiz
kira | ijara
kişi | kishi
kitap | kitob
koltuk | kreslo
Kore | Koreya
köpek | it
köy | qishloq
kuş | qush
kutu | quti
kütüphane | kutubxona
lale | lola
limon | limon
lokanta | restoran
lütfen | iltimos
mağaza | magazin, do'kon
makas | qaychi
masa | stol
merdiven | zina / narvon
meşgul | band
metro | metro
millet | millat
misal | misol, namuna
mühendis | muhandis (injener)
nar | anor
Nijerya | Nigeriya
numara | raqam
oda | xona
orman | o'rmon
otel | mehmonxona
otobüs | avtobus
öğrenci | talaba, o'quvchi
öğretmen | o'qituvchi
ördek | o'rdak
paket | paket
para | pul
pardösü | palto
park | park
patates | kartoshka
pencere | deraza
petrol | neft
piyano | pianino
polis | politsiya
portakal | apelsin
postacı | pochtachi
radyo | radio
resim | rasm
rol | rol | aktyorlar uchun ishlatiladi
roman | roman (asar)
Rusya | Rossiya
saat | soat
saç | soch
salon | zal, salon
sandalye | stul
sembol | ramz, belgi
seyahat | sayohat
sıra | navbat, qator
silgi | o'chirg'ich
sokak | ko'cha
soru | savol
sorun | muammo
sözlük | lug'at
Suriye | Suriya
şarkıcı | qo'shiqchi
şemsiye | soyabon (zontik)
şişe | shisha
tahta | doska, taxta
tavuk | tovuq
telefon | telefon
temiz | toza
top | koptok
turist | turist
Türkiye | Turkiya
uçak | samolyot
uçurtma | varrak
üzüm | uzum
vagon | vagon
vazo | vaza
yabancı | begona, chet ellik
yemek | ovqat, taom
yeni yıl | yangi yil
yıldız | yulduz
yüzük | uzuk
zeytin | zaytun
zürafa | jirafa
affedersiniz | kechirasiz
afiyet olsun | yoqimli ishtaha, osh bo'lsin
bol şanslar | omad tilayman
çok yaşa | sog' bo'l, ko'p yasha | aksirganda aytiladi
geçmiş olsun | ortda qolsin / tuzalib ket
görüşürüz | ko'rishguncha | görüşmek üzere
güle güle | xayr, yaxshi bor | ketayotgan odamga aytiladi
günaydın | xayrli tong
hoş bulduk | xush ko'rdik
hoş geldin | xush kelibsiz
hoşça kal | yaxshi qol | ketayotgan odam aytadi
merhaba | salom
özür dilerim | kechiring, uzr so'rayman
rica ederim | arzimaydi
tamam | bo'ldi, xo'p, ok
tebrikler | tabriklar / tabriklayman
üzgünüm | xafaman
etmek | ... etmoq
gelmek | kelmoq
görüşmek | ko'rishmoq
olmak | bo'lmoq
`,
'A1.2': `
aç | och! (ochmoq)
açık | ochiq
adres | manzil (adres)
akşam | oqshom, kechqurun
alışveriş | savdo-sotiq
alışveriş merkezi | savdo markazi
alt | tag, ost
anahtar | kalit
artı | qo'shuv ishorati (+)
ay | oy
banka | bank
başarılı | muvaffaqiyatli
bekâr | bo'ydoq, turmush qurmagan
bina | bino
birçok | bir qancha
boş | bo'sh
bölü | bo'lish ishorati (:)
bugün | bugun
burada | bu yerda
bütün | butun
cesur | jasur
ciddi | jiddiy
çalışkan | mehnatkash
çarpı | ko'paytirish ishorati (×)
çirkin | xunuk
çöp kutusu | axlat qutisi
çünkü | chunki
dağınık | tartibsiz
dar | tor
dergi | jurnal
dikkatli | diqqatli
dikkatsiz | diqqatsiz, beparvo
doğum tarihi | tug'ilgan kun/oy/yil
dolu | to'la
domates | pomidor
dosya | hujjat, fayl
durak | bekat
duvar | devor
düzenli | tartibli
eczacı | dorixonachi
eğlenceli | zavqli
eksi | ayiruv ishorati (−)
evli | turmush qurgan, oilali
fakir | faqir, kambag'al
fark | farq
fırın | pech, duxovka / novvoyxona
gazete | gazeta
genç | yosh
genellikle | odatda
geniş | keng
güçlü | kuchli
güçsüz | kuchsiz
gün | kun
gündüz | kunduz
hafta sonu | hafta oxiri (shanba-yakshanba)
hasta | kasal
hastane | kasalxona
her | har
her zaman | har vaqt
hızlı | tez
içecek | ichimlik (suv, choy, ayron...)
istasyon | stansiya | tren istasyonu — poyezd bekati
iyi | yaxshi
kaç | necha, qancha, nechta
kaçıncı | nechanchi
kantin | oshxona (kantin)
kapalı | yopiq
kasap | qassob
kasiyer | kassir
kat | qavat
kırmızı | qizil
kıskanç | qizg'anchiq, rashkchi
kibar | xushmuomala
kilo | kilogramm
kitaplık | kitob javoni
kolay | oson
komik | kulgili
konuşkan | sergap
koridor | zal, koridor
kötü | yomon
kuaför | sartarosh (salonchi)
kuyumcu | zargar
lamba | lampa, chiroq
mahalle | mahalla
manav | meva-sabzavot do'koni (sotuvchisi)
market | do'kon
mutfak | oshxona
mutlu | xursand, baxtli
mutsuz | xafa, baxtsiz
nerede | qayerda
nesne | jonsiz narsa / predmet
niçin | nima uchun
ocak | o'choq | yanvar oyi ma'nosida ham keladi
ofis | ofis
orada | u yerda
öğleden sonra | tushdan keyin
önemli | muhim, ahamiyatli
önemsiz | muhim emas, ahamiyatsiz
pahalı | qimmat
pastane | qandolatxona (tort va shirinliklar do'koni)
pembe | pushti
postane | pochtaxona
projektör | proyektor
psikolog | psixolog
resepsiyonist | qabulxonachi
sabah | ertalab
sakin | sokin
sayı | raqam, sanoq
sehpa | jurnal / kofe stolchasi
sekreter | kotiba
semt | turar joy dahasi, guzar
sessiz | ovozsiz, kamgap
sıcak | issiq
sıfat | sifat
sinirli | asabiy
sosyal | ijtimoiy (sotsial)
soyadı | familiya
şehir | shahar
şimdi | hozir
şişman | semiz
tabak | tarelka, tovoq
tarih | tarix
tatil | ta'til, dam olish
tehlikeli | tahlikali, xavfli
tembel | ishyoqmas, dangasa
tezgâhtar | sotuvchi (do'kondor)
tuzlu | tuzli
ucuz | arzon
uzak | uzoq
üst | ust
var | bor
yakın | yaqin
yastık | yostiq
yaş | yosh | yaşın kaç? — yoshing nechida?
yaşlı | qari
yavaş | sekin, asta
yazı tahtası | doska
yer | yer
yıl | yil
yiyecek | taomlar / yeguliklar
yoğun | zich / band
yok | yo'q
yorgun | charchagan, horg'in
zamir | olmosh
zayıf | ozg'in, oriq
zengin | boy
aramak | qidirmoq / telefon qilmoq
`,
'A1.3': `
açık büfe | ochiq bufet
anne | ona
aynı | bir xil
bale | balet
bavul | chamadon
beraber | birgalikda
biletçi | chiptachi
bilgisayar oyunu | kompyuter o'yini
borç | qarz
boş zaman | bo'sh vaqt
büfe | bufet
cevap | javob
dans | raqs
değişik | farqli
dışarı | tashqari
dizi | serial
ekonomi | iqtisodiyot
erken | erta, vaqtli | erken dönmüşsün — erta qaytibsan
eski | eski
eş | turmush o'rtoq (juft) | ayol va erkak ikkalasiga ham ishlatiladi
ev hanımı | uy bekasi
fabrika | fabrika
farklı | farqli
fikir | fikr
film | film
futbol | futbol
futbol maçı | futbol o'yini
geç | kech | geç oldu — kech bo'ldi
gezi | sayr, sayohat
gitar | gitara
gösteri | tomosha, shou
hafta içi | hafta ichi (dushanba-juma)
hava | havo
hayat | hayot
hazır | tayyor
hediye | sovg'a
heyecanlı | hayajonli
hiçbir zaman | hech qachon
hukuk | huquq
içeri | ichkari
iş yeri | ish joyi
iş adamı | biznesmen
işçi | ishchi
kampus | o'quv binolari / korpus
kanepe | divan
kebap | kabob
kızgın | jahldor, jahli chiqqan
konser | konsert
kulüp | klub
litre | litr
maç | o'yin (futbol o'yini) | bugün maç var — bugun o'yin bor
memur | mamur / ofitser
mp3 çalar | mp3 pleyer
müsait | bo'sh, vaqti bor
müşteri | mijoz
nefes | nafas
normal | normal, me'yorida
opera | opera
öğlen | tush vaqti (abed)
öğrenci işleri | talaba ishlari (kadrlar) bo'limi
pijama | pijama (tungi kiyim)
restoran | restoran
sabahları | ertalablari
sağlıklı | sog'lom
sefer | safar
sergi | ko'rgazma
site | sayt
şarkı | qo'shiq
şiir | she'r
terlik | uy tapochkasi
tiyatro | teatr
tur | sayohat, turizm
tür | xil, nav
uygun | uyg'un, muvofiq, mos
vapur | paraxod
yalan | yolg'on
yanlış | xato
yemekhane | ovqatlanish joyi
yeni | yangi
yolcu | yo'lovchi
yorum | izoh / kommentariya
yurt | yotoqxona
zaman | vaqt / payt
bol bol | ko'p-ko'p
inşallah | xudo xohlasa (inshaalloh)
açmak | ochmoq
anlamak | tushunmoq, anglamoq
bakmak | qaramoq
banyo yapmak | dush qabul qilmoq
başlamak | boshlamoq
bayılmak | hushidan ketmoq / juda yoqtirmoq
beslenmek | oziqlanmoq / ovqatlanmoq
bilmek | bilmoq
binmek | minmoq (transportga chiqmoq)
biriktirmek | biriktirmoq, to'plamoq
bitmek | bitmoq, tugamoq
buluşmak | uchrashmoq
çalışmak | ishlamoq
çıkmak | chiqmoq
demek | demoq, gapirmoq
dinlemek | tinglamoq
dinlenmek | dam olmoq
dolaşmak | aylanib yurmoq
dönmek | qaytib kelmoq, qaytmoq
durmak | turmoq
duş almak | dush olmoq
fotoğraf çekmek | rasmga olmoq
geçmek | o'tmoq
gezmek | kezmoq / aylanmoq
girmek | kirmoq
gitmek | ketmoq
hazırlamak | tayyorlamoq
hazırlanmak | tayyorlanmoq
hoşlanmak | zavqlanmoq
internete girmek | internetga kirmoq
izlemek | tomosha qilmoq
kahvaltı etmek | nonushta qilmoq
kalkmak | turmoq
kalmak | qolmoq
kapatmak | yopmoq
kontrol etmek | tekshirmoq, nazorat qilmoq
konuşmak | gaplashmoq
korkmak | qo'rqmoq
koşmak | yugurmoq
koymak | qo'ymoq
kullanmak | foydalanmoq, qo'llamoq
nefret etmek | nafratlanmoq
okumak | o'qimoq
oturmak | o'tirmoq
oynamak | o'ynamoq
öğrenmek | o'rganmoq
özlemek | sog'inmoq
para çekmek | pul yechib olmoq | karttan para çektim — kartadan pul yechib oldim
pişirmek | pishirmoq
sanmak | ... deb hisoblamoq
sevmek | sevmoq
sıkılmak | siqilmoq, zerikmoq
sohbet etmek | suhbat qilmoq
sormak | so'ramoq
söylemek | aytmoq, demoq
spor yapmak | sport bilan shug'ullanmoq
stres atmak | stressni ketkazmoq
tanımak | tanimoq
tanışmak | tanishmoq
tekrar etmek | takror qilmoq, takrorlamoq
temizlemek | tozalamoq
tırmanmak | tirmashmoq
uyumak | uxlamoq
uzanmak | oyoq uzatib yotmoq
varmak | yetib bormoq
vermek | bermoq
yapmak | qilmoq
yardım etmek | yordam qilmoq
yardım istemek | yordam so'ramoq
yaşamak | yashamoq
yatmak | yotmoq
yazmak | yozmoq
yemek | yemoq
yorulmak | charchamoq
yürümek | yurmoq
yüzmek | suzmoq
`,
'A1.4': `
abla | opa
ağabey | aka
ağız | og'iz
aile | oila
amca | amaki
anadil | ona tili
anahtar | kalit
anaokulu | bolalar bog'chasi (maktabgacha ta'lim)
anneanne | buvi (ona tarafdan)
babaanne | buvi (ota tarafdan)
boyun | bo'yin
burun | burun
dayı | tog'a
dede | bobo
diş | tish
erkek kardeş | uka
hala | amma
havuz | hovuz, basseyn
ilkokul | boshlang'ich maktab
karı | xotin
kız kardeş | singil
koca | er
kol | qo'l
lise | litsey
manto | palto (ayollar)
mektup | xat, maktub
omuz | yelka
ortaokul | o'rta maktab
satranç | shaxmat
şirket | shirkat, kompaniya
teneffüs | tanaffus
teyze | xola
üniversite | universitet
ütü | dazmol
yabancı dil | chet tili
yaramaz | sho'x, quloqsiz
zevkli | zavqli, maroqli
almak | olmoq
dans etmek | raqsga tushmoq
çalmak | chalmoq, o'g'irlamoq, (eshikni) taqillatmoq
hissetmek | his qilmoq
yazmak | yozmoq
göndermek | jo'natmoq, yubormoq
oynamak | o'ynamoq
öğretmek | o'rgatmoq
telefon etmek | telefon qilmoq
`,
'A1.5': `
ağustos | avgust
ajanda | kundalik / eslatma daftar
akıl | aql
anma | eslash, xotirlash
aralık | dekabr
ateş | olov
balayı | asal oyi
biricik | yagona, birdona
birlikte | birgalikda
birliktelik | birga bo'lish, birdamlik
boya | bo'yoq
buçuk | yarim
cimri | ziqna, xasis
cuma | juma
cumartesi | shanba
çarşamba | chorshanba
çeşitli | turli xil
çeyrek | chorak
çorba | sho'rva
coşku | jo'shqinlik
dakika | daqiqa
dilek | tilak
dini | diniy
dişçi | tish shifokori
dolunay | to'lin oy
düğüm | tugun (arqon tuguni)
egemenlik | hukmronlik, suverenitet
ekim | oktabr
evlilik | oilalilik, nikoh
eylül | sentabr
galeri | galereya
gelecek | kelajak
gençlik | yoshlik
geveze | laqma, vaysaqi
harf | harf
hazırlık | tayyorgarlik
haziran | iyun
hece | bo'g'in
heyecan | hayajon
ilkbahar | bahor
kasım | noyabr
kaza | avariya
kış | qish
kurum | tashkilot
kutlama | nishonlash
kültür | madaniyat
marş | madhiya, marsh
mart | mart
mavi | moviy, ko'k
mayıs | may
mevsim | fasl, mavsum
mezuniyet | bitiruv, bitiruv oqshomi
milli | milliy
mola | tanaffus
mor | binafsha rang
nice | necha (yaxshi) | nice yıllara — ko'p yillarga
nikah | nikoh
nisan | aprel
odun | o'tin
ömür | umr
palto | palto
pazar | yakshanba (bozor)
pazartesi | dushanba
perşembe | payshanba
program | dastur, programma
randevu | uchrashuv (kelishilgan) / navbat
resmi | rasmiy
rezervasyon | bron (joy bron qilish)
salı | seshanba
saniye | soniya (sekund)
sarı | sariq
saygıdeğer | muhtaram, hurmatga sazovor
sevgili | sevgili, sevgan inson
sonbahar | kuz
sürpriz | syurpriz, kutilmagan narsa
şubat | fevral
temmuz | iyul
toplantı | yig'ilish, majlis
ulusal | milliy
vakit | vaqt
yaz | yoz
yeşil | yashil
yılbaşı | yangi yil
yıldönümü | yil to'lishi (yubiley)
zafer | g'alaba
zorluk | qiyinchilik
yaşlanmak | qarimoq
yenmek | yengmoq
yıkamak | yuvmoq
ziyaret etmek | ziyorat qilmoq
asmak | osmoq
atlamak | sakramoq
atmak | otmoq
beklemek | kutmoq
benzemek | o'xshamoq
devam etmek | davom etmoq
dilemek | tilamoq
doğmak | tug'ilmoq
evlenmek | turmush qurmoq
gecikmek | kechikmoq
heyecanlanmak | hayajonlanmoq
kapanmak | yopilmoq
karşılamak | qarshilamoq, kutib olmoq
katılmak | qo'shilmoq / qatnashmoq
korumak | qo'riqlamoq, himoya qilmoq
kutlamak | nishonlamoq, tabriklamoq
kutlu olmak | qutlug' bo'lmoq, baxtli bo'lmoq
öpmek | o'pmoq
satın almak | sotib olmoq
sürmek | haydamoq / davom etmoq
toplamak | to'plamoq, yig'moq
vedalaşmak | vidolashmoq
yakmak | yoqmoq, o't qo'ymoq
`,
'A1.6': `
akıllı | aqlli
akraba | qarindosh
alan | soha, maydon
alt | ost, tag
arka | orqa
aşağı | past, pastki joy, quyi
boyun | bo'yin
cadde | katta ko'cha (trassa)
cesur | jasur
çene | jag', iyak
çevre | atrof
çiftçi | dehqon / fermer
dış | tashqari, tashqi
düğün | to'y
emekli | nafaqaxo'r
enişte | pochcha
göl | ko'l
grip | gripp
güler yüzlü | kular yuzli, ochiq chehrali
halsiz | holsiz
iç | ich, ichi
iskele | kemalar to'xtash joyi / port
kalabalık | gavjum
karşı | qarshi / nisbatan
kibar | xushmuomala
köprü | ko'prik
köşe | burchak
kulak | quloq
kuzen | amakivachcha / xolavachcha
kütüphane | kutubxona
lezzetli | lazzatli, mazali
mahalle | mahalla
manzara | manzara, ko'rinish
marka | marka, brend
meydan | maydon
nehir | daryo
orta | o'rta
ön | old, old qism
parmak | barmoq
patlıcan | baqlajon
plan | reja, plan
rapor | hisobot
reçete | retsept (shifokor yozgan)
renk | rang
sağ | o'ng
salıncak | arg'imchoq
sol | chap
sözlük | lug'at
şeker | shakar, qand
şikâyet | arz, shikoyat
tahmin | taxmin
tarihi | tarixiy
ten | tana (teri)
terzi | tikuvchi
teyze | xola
üst | ust, ust taraf
vücut | vujud, tana
yenge | yanga
yukarı | yuqori
ağrımak | og'rimoq
anlaşmak | kelishmoq
bayılmak | hushidan ketmoq
beğenmek | yoqtirmoq
danışmak | maslahatlashmoq, fikr almashmoq
değiştirmek | o'zgartirmoq
dinlemek | tinglamoq
gezmek | kezmoq
görüşmek | ko'rishmoq
hissetmek | his qilmoq
ilgilenmek | qiziqmoq, e'tibor qaratmoq
kalkmak | turmoq
kaşınmak | qashinmoq
katılmak | qo'shilmoq
kızarmak | qizarmoq
sallanmak | tebranmoq
tanımak | tanimoq
tansiyon ölçtürmek | qon bosimini o'lchatmoq
tartılmak | tortilmoq, vaznini o'lchamoq
tedavi olmak | davolanmoq
öksürmek | yo'talmoq
ziyarete gelmek | ziyoratga kelmoq, yo'qlamoq
`
};
