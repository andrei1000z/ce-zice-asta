// Cuvintele de ghicit, câte unul pe rând:   cuvânt|alt răspuns acceptat: indicii pentru cine explică
// Indiciile apar ca butoane doar la cel care vorbește. Cele prea asemănătoare cu secretul se scot singure.
const lists = {
usor: `
pisică|mâță|motan|pisic: șoarece lapte blană moale coadă zgârie doarme mustăți prinde
câine|cățel|cățeluș: prieten latră coadă os păzește aleargă miroase blană plimbă
umbrelă: ploaie ține mână ud cap deschide nor toamnă
școală: învață elevi clasă profesor carte dimineața note pauză bancă
pat: doarme noaptea moale pernă cameră obosit lemn odihnă
soare: cer galben lumină vara rotund foc dimineața plajă arde
zăpadă|nea|omăt: iarna alb cade frig sanie minge topește munte
mașină|automobil: roți drum repede conduce motor benzină uși volan
telefon|mobil|celular|smartphone: vorbește ecran mână mesaj poze sună buzunar apasă baterie
înghețată: dulce vara linge cornet topește frig lapte ciocolată
pâine|franzelă: mănâncă taie cuptor făină masă unt zilnic brutar
minge: rotund joc aruncă picior sare lovește mână poartă
carte: citește pagini hârtie poveste scrie cuvinte bibliotecă învață
ploaie: cade nor ud cer umbrelă toamnă picături baltă
tort: dulce lumânări aniversare cremă felie taie sărbătoare ciocolată
pește: înoată râu solzi prinde undiță mănâncă coadă baltă
avion: zboară cer aripi departe repede bilet țară pilot nor
copac|pom|arbore: frunze lemn verde crește pădure înalt pământ crengi
floare: frumos miroase culori petale grădină primăvară femeie cadou crește
lună: noaptea cer rotund alb lumină stele departe pământ
cheie: ușă deschide închide metal buzunar mașină învârte pierde
ceas: oră mână rotund timp perete minute târziu trezește arată
pantof|papuc|adidas: picior talpă șiret încalță pereche stradă mers piele
frigider: bucătărie ușă lapte alb electric deschide gheață păstrează
bunică|mamaie|buni: femeie bătrân familie mamă plăcinte iubește nepot sat
medic|doctor|doctoriță: bolnav spital halat alb ajută durere rețetă pastile
lapte: alb vacă bea pahar dimineața bebeluș cereale băutură
ou|ouă: găină rotund alb coajă sparge galben tigaie dimineața
scaun: lemn patru picioare masă spate odihnă așază mobilă
fereastră|geam: sticlă perete deschide lumină transparent aer curăță privește
ușă: deschide închide intră cheie perete bate lemn cameră
plajă: nisip soare vara înoată costum vacanță valuri prosop
munte: înalt urcă piatră zăpadă vârf pădure schi departe
bicicletă|biclă: roți două pedale picioare stradă repede echilibru cască
tren: șine lung vagoane gară bilet departe repede călătorie
ghiozdan|rucsac: spate școală cărți duce greu elev buzunare caiete
creion: scrie hârtie desen lemn culori ascuțit radieră mână
săpun: spală mâini curat baie spumă miros alunecă murdar
oglindă: față sticlă perete arată baie machiaj privește același
măr|mere: fruct rotund roșu verde copac dulce mușcă sănătos
banană: fruct galben lung maimuță coajă dulce curbat mănâncă
cartof: pământ legumă prăjit galben coajă gătit rotund piure
brânză|cașcaval: lapte alb galben oaie sare găuri șoarece felie
supă|ciorbă: lingură farfurie fierbinte legume oală prânz bolnav lichid
vacă: lapte iarbă fermă coarne alb negru carne coadă
cal: aleargă repede picioare iarbă coadă coamă fermă urcă trage
iepure|iepuraș: urechi lung sare morcov alb coadă repede pădure
urs: miere pădure blană periculos doarme iarna maro peșteră
albină: miere zboară floare galben negru înțeapă stup insectă
fluture: zboară culori aripi floare frumos omidă vara insectă
broască: verde sare lac insecte ploaie limbă noroi sărută
șarpe: lung periculos venin târăște limbă picioare piele mușcă
elefant: greu trompă urechi gri nas lung Africa șoarece
maimuță: banană copac seamănă coadă râde junglă sare deșteaptă
leu: rege junglă coamă pisică periculos galben vânează rage
pinguin: gheață alb negru pasăre înoată frig zboară polul
rechin: dinți periculos înoată frică ocean mușcă sânge pește
căciulă|fes: cap iarna frig lână urechi îmbracă moale
mănuși|mănușă: degete iarna frig pereche îmbracă lână box
ochelari: ochi nas sticlă citește față soare porți lentile
barbă: bărbat față păr rade lung bunic crește aspru
nas: față miroase respiră mijloc răcit două găuri parfum
ureche: aude cap sunet cercei muzică două ascultă
dinte|dinți|măsea: gură alb mușcă spală durere mestecă cade perie
inimă: piept bate iubire roșu sânge trăiește simte corp
bebeluș|bebe: plânge lapte mamă doarme scutec născut brațe cărucior
profesor|profesoară|profă|prof|învățător|învățătoare: școală elevi tablă note clasă explică vorbește lecție
bucătar|bucătăreasă|chef: gătește restaurant cuțit gustos alb pălărie oală
pompier: foc roșu stinge salvează scară cască furtun mașină
polițist|poliție|polițai|polițistă: hoț mașină lege uniformă prinde amendă oprește albastru
rege|împărat: coroană castel conduce țară bogat regină tron palat
vrăjitoare|vrăjitor: magie mătură poveste urât pisică negru zboară nas
fantomă|stafie: alb frică noaptea vechi mort perete zboară sperie
robot: metal electric calculator vorbește mașină viitor baterie muncește
balon: aer zboară rotund culori petrecere umflă sparge sfoară
sanie|săniuță: iarna zăpadă alunecă deal repede lemn trage Crăciun
brad: Crăciun verde copac cadouri globuri luminițe pădure stea
foarfecă|foarfece|foarfeci: taie hârtie păr ascuțit două mână metal degete
lingură: mănâncă supă gură metal furculiță masă mână rotund
cuțit: taie ascuțit bucătărie periculos metal pâine carne mână
pahar: bea sticlă suc mână sparge masă gol plin
televizor|tv|tele|teve: ecran film perete telecomandă privește știri canapea desene
lampă|veioză: lumină noaptea bec masă electric aprinde citește întuneric
scară|scări: urcă coboară trepte bloc picioare înalt etaj
pod: râu trece mașini mal lung construit traversează deasupra
castel: rege vechi piatră turn prințesă zid uriaș cavaler
vapor|corabie|navă: plutește marinar port călătorie valuri ocean pânze căpitan
insulă: singur palmier vacanță nisip pământ ocean jur barcă
nor: cer ploaie alb gri moale soare pufos
curcubeu: culori ploaie soare cer șapte frumos arc
vânt: aer suflă frunze simte repede toamnă bate zmeu
stea: cer noaptea strălucește departe lumină dorință cinci
ciocolată: dulce maro mănâncă lapte cadou topește cacao tabletă
pizza: rotund brânză felie cuptor Italia sos comandă triunghi
cafea: dimineața negru bea ceașcă trezește fierbinte amar adulți
ceai: fierbinte bea ceașcă plante bolnav pliculeț iarna lămâie
duș: baie spală curat fierbinte dimineața șampon curge corp
pernă: pat cap moale doarme pene bătaie noaptea
pijama|pijamale: doarme noaptea îmbracă haine moale pat seara
parc: copaci bancă iarbă plimbă joacă oraș verde alee
leagăn: parc înainte înapoi picioare împinge joacă aer
tobogan: parc alunecă urcă repede joacă scări coboară
girafă: gât lung înalt galben pete Africa frunze
zebră: dungi alb negru seamănă stradă trece Africa
tigru: dungi portocaliu pisică periculos junglă vânează dinți
lup: pădure urlă lună periculos câine gri oaie dinți
vulpe: roșcat coadă pădure găină poveste deșteaptă fură blană
găină: ouă pasăre curte pene fermă zboară cocoș
rață: lac înoată pasăre galben cioc curte zboară
oaie: lână alb lapte cioban moale fermă lup
porc: roz murdar noroi carne coadă fermă gras șuncă
capră: lapte coarne munte iarbă barbă sare trei
delfin: înoată sare deștept prieten gri joacă ocean spectacol
melc: încet spate ploaie lipicios coarne spirală grădină
furnică: muncește pământ negru insectă duce multe harnică
papagal: pasăre vorbește culori repetă verde colivie zboară pirat
crocodil: dinți verde periculos râu gură coadă piele
struguri|strugure: fruct vin boabe rotund verde negru toamnă dulce
pepene: fruct vara verde roșu sâmburi rotund greu felie
lămâie: galben acru ceai fruct suc rotund coajă
portocală: fruct rotund suc iarna coajă dulce vitamine
căpșună|căpșuni: roșu fruct dulce frișcă vara grădină gem
morcov: portocaliu iepure legumă pământ ochi lung zăpadă nas
ceapă: plânge taie legumă straturi miros bucătărie alb
roșie|roșii|tomată: legumă rotund salată grădină suc vara sos
sandviș|sandwich|sendviș|sandvici: pâine brânză șuncă școală mănâncă două felii pachet
paste|spaghete|macaroane: Italia sos lung fierbe furculiță brânză subțire
clătită|clătite: dulceață subțire rotund tigaie ciocolată mănâncă rulează
popcorn|floricele: film porumb sare alb pocnește mănâncă bol
tricou: haină vara îmbracă corp mâneci bumbac scurt
pantaloni|blugi: haină picioare îmbracă buzunare curea lung
rochie: femeie haină lung frumos nuntă petrecere îmbracă
șosete|șosetă|ciorapi|ciorap: picioare pereche pantofi îmbracă miros moale
pălărie: cap soare vara îmbracă rotund elegant magician
geacă|jachetă: iarna frig îmbracă fermoar haină buzunare gros
canapea: moale televizor sufragerie doarme mobilă lung odihnă
covor: podea moale picioare cameră curăță zboară praf
dulap|șifonier: haine uși cameră lemn mobilă deschide ascunde
autobuz: oraș bilet stație mașină lung șofer urcă
motocicletă|motor|motoretă: două roți repede cască zgomot drum periculos
elicopter: zboară elice cer zgomot pilot salvează învârte
tractor: fermă roți câmp pământ sat greu trage
chitară: muzică corzi mâini cântă lemn trupă sunet
tobă|tobe: muzică bate zgomot bețe ritm rotund tare
pian: muzică alb negru degete clape cântă greu
fotbal: minge picior gol echipă teren aleargă poartă jucători
piscină|bazin: înoată vara sare albastru costum hotel adânc
dinozaur: vechi dispărut uriaș dinți film muzeu ouă milioane
balaur|dragon|zmeu: poveste foc zboară capete cavaler periculos aripi`,
mediu: `
sarmale|sarma: varză carne Crăciun orez oală rulează tradițional smântână
cozonac: Crăciun dulce nucă aluat cuptor felie bunica sărbătoare
mămăligă: galben porumb brânză tradițional farfurie smântână fierbe
mărțișor: martie primăvară alb roșu fir femeie cadou noroc
colindător|colindători|colinde|colindă: Crăciun cântă ușă bani iarna covrigi seara
microbuz|maxi-taxi: oraș șofer sat bilet înghesuit drum scaune pasageri
autostradă: mașini repede drum lung viteză benzi oraș
semafor: roșu verde galben mașini oprește stradă așteaptă lumină
benzinărie|pompă|peco: mașină plătește drum plin cafea motor combustibil
piață|târg: legume cumpără fructe vinde bani tarabă sat
farmacie: medicamente bolnav rețetă cruce verde cumpără pastile
bibliotecă: cărți liniște citește rafturi împrumută școală
muzeu: vechi privește tablouri bilet istorie liniște vizitează
cinema|cinematograf: film ecran întuneric popcorn bilet scaune
aeroport: avion bagaj bilet călătorie pleacă zboară așteaptă
pașaport: țară graniță poză călătorie act avion ștampilă
valiză|geamantan|troler|bagaj: haine călătorie roți vacanță greu avion duce
hartă: drum țări caută comoară hârtie arată unde
busolă: nord ac direcție arată pierdut pădure rotund
cort: doarme pădure munte vacanță natură foc stele
far: lumină vapoare noaptea înalt turn mașină ocean
submarin: adânc metal vapor marinar ocean ascuns scufundă
rachetă|navetă: spațiu foc zboară lună astronaut departe tenis
planetă: rotund spațiu pământ stele departe învârte Marte
vulcan: munte foc lavă fierbinte fum periculos explodează
cutremur: pământ mișcă cade tremură frică grade periculos
fulger|trăsnet: cer furtună lumină electric ploaie zgomot repede
peșteră|grotă|cavernă: munte întuneric lilieci piatră ascunde urs adânc
cascadă: cade râu munte piatră frumos zgomot curge
deltă: Dunăre păsări barcă pești natură stuf Tulcea
barză: pasăre cuib picioare lung bebeluș alb broaște primăvară
arici: ace rotund pădure mere înțeapă noaptea ghem
cârtiță: pământ groapă grădină sapă întuneric oarbă tunel
cameleon: culori schimbă ochi limbă ascunde șopârlă
caracatiță: opt brațe cerneală înoată ascunde ocean
păianjen: opt picioare plasă frică insecte tavan prinde
liliac: noaptea zboară peșteră sânge floare vampir cap
licurici: noaptea lumină zboară insectă vara strălucește
detectiv: caută urme crimă hoț lupă descoperă mister
arbitru: fluier meci cartonaș fotbal reguli galben roșu decide
frizer|coafor|frizeriță|coafeză|frizerie: păr taie foarfecă scaun oglindă scurt spală
dentist|stomatolog|dentistă: dinți durere gură scaun frică măsea repară
astronaut|cosmonaut: spațiu lună rachetă costum plutește stele zboară
cioban|păstor: oi câine munte brânză bâtă lână singur
magician|scamator|iluzionist: iepure pălărie trucuri dispare cărți spectacol baghetă
pirat: vapor comoară ochi picior lemn papagal hoț ocean
vecin|vecină: lângă bloc ușă zgomot locuiește aproape bormașină
nuntă: mireasă inel dans petrecere alb biserică iubire doi
botez: bebeluș biserică nași preot petrecere nume lumânare
vacanță|concediu: vara plajă călătorie școală liber odihnă distracție
examen|test: învață notă emoții școală întrebări hârtie greu
recreație|pauză: școală clopoțel elevi joacă zece minute curte
interviu: întrebări serviciu răspunde emoții vorbește televizor costum
salariu|leafă: bani lună muncește serviciu primește bancă puțin
chirie: bani lună apartament plătește proprietar locuiește
factură: plătește bani hârtie curent lună telefon scump
reducere|reduceri|ofertă|promoție: ieftin magazin bani cumpără preț procent
lift|ascensor: urcă coboară bloc butoane etaj apasă ușă înghesuit
balcon: bloc flori aer etaj rufe apartament privește
grădină: flori legume plantează verde curte pământ udă
seră|solar: plante roșii sticlă crește legume iarna
fântână: adânc sat găleată piatră dorință bea parc
șemineu: foc iarna lemn cărămidă fum coș familie
aspirator: curăță praf zgomot covor electric trage podea
cuptor: fierbinte prăjituri bucătărie coace pâine ușă
lanternă: lumină întuneric mână baterie noaptea pădure
baterie|baterii|acumulator: telefon încarcă energie gol telecomandă electric plin
căști: urechi muzică ascultă fir telefon sunet liniște
parolă: secret calculator litere intră cont uită cifre
selfie|selfi: poză telefon singur față mână zâmbet oglindă
șah: joc rege regină alb negru tablă gândește mută
karaoke: cântă microfon muzică prieteni versuri ecran fals
orchestră: muzică mulți viori dirijor scenă instrumente concert
penalty|penalti: fotbal gol minge portar picior arbitru singur
patinaj|patine: gheață alunecă iarna picioare dans cade
schi|schiuri: zăpadă munte iarna alunecă repede bețe coboară
parașută: avion sare cer cade încet curaj deschide
sperietoare: câmp păsări paie haine frică porumb fals
labirint: pierdut ieșire caută drumuri ziduri învârte
comoară: aur pirat ascuns hartă bogat îngropat cutie
mască: față ascunde carnaval spital acoperă ochi petrecere
tatuaj: piele desen ac permanent cerneală durere braț
parfum: miros sticlă femeie frumos scump gât cadou
ruj: buze roșu femeie machiaj sărut geantă
mustață: bărbat păr nas față buze rade
sforăit|sforăie: doarme noaptea zgomot nas gură tare trezește
sughiț: gât sunet repetă respiră sperie oprește
strănut: nas răcit praf zgomot batistă sănătate
coșmar: vis noaptea frică doarme trezește monstru urât
rețetă: gătește ingrediente medic pași scrie prăjitură bunica
murături|murătură: castraveți iarna borcan oțet acru varză sare
plăcintă: mere cuptor brânză dulce aluat bunica dovleac
papanași|papanaș: brânză dulceață smântână desert prăjit rotund restaurant
grătar: carne foc fum mici prieteni vara curte
picnic: iarbă pătură pădure prieteni coș furnici soare
toamnă: frunze cade anotimp școală ploaie galben septembrie
revelion|anul nou: artificii petrecere decembrie șampanie noaptea numără prieteni
ambulanță|salvare: bolnav spital mașină repede sirenă accident medic
închisoare|pușcărie: hoț gratii polițist ani celulă pedeapsă încuiat
circ: clovn cort râde acrobat spectacol elefant bilet
clovn: râde circ nas roșu trist machiaj pantofi
pictură|tablou: culori perete pensulă artist desen muzeu ramă
statuie: piatră nemișcat parc porumbei erou metal celebru
cimitir: mort morminte flori liniște cruce trist lumânări
vampir: sânge noaptea dinți usturoi castel mușcă liliac
zână: magie aripi poveste dorință baghetă zboară măseluță
înger: aripi alb cer păzește zboară lumină
drac|diavol: roșu coarne iad foc coadă furcă
Crăciun: brad cadouri iarna decembrie moș colinde familie zăpadă
Paște|Paști: ouă iepure primăvară biserică cozonac miel roșu
seringă|injecție: ac medic durere vaccin braț spital frică
telecomandă: televizor butoane apasă schimbă canapea mână baterii
priză: electric perete curent încărcător găuri periculos bagă
microfon: cântă voce tare scenă vorbește sunet mână
ascuțitoare: creion școală ghiozdan învârte vârf lamă
calculator|computer|pc|laptop: ecran tastatură jocuri internet lucrează birou apasă
tastatură: litere scrie degete calculator apasă butoane
imprimantă: hârtie cerneală calculator birou scoate scrie pagini
internet|net|wifi: calculator telefon caută cablu informații lume parolă
umbră: soare negru urmează pământ copac întuneric formă
ecou: munte strigă repetă voce peșteră sunet înapoi
ceață: alb dimineața mașini gros nor ascunde toamnă
avalanșă: zăpadă munte cade periculos iarna repede îngropat
uragan|tornadă: vânt distruge învârte furtună puternic America
junglă: copaci verde maimuțe tigru ploaie sălbatic pierdut
port: vapoare Constanța marfă marinari ancoră oraș
metrou: pământ tren oraș repede stație București tunel
taxi|taximetru: mașină galben șofer plătește oraș duce bani
trotuar: stradă pietoni picioare lângă mașini margine
casier|casieră: magazin bani plătește rest cumpără bon coadă
chelner|ospătar|chelneriță|ospătăriță: restaurant tavă bacșiș masă comandă aduce
fermier|țăran: vaci pământ sat câmp tractor recoltă muncește
soldat|militar: război armă uniformă țară luptă curaj ordin
judecător: lege tribunal decide avocat vinovat ciocan negru
jurnalist|reporter|ziarist: știri scrie televizor întrebări microfon adevăr
actor|actriță: film joacă scenă celebru teatru rol preface
cântăreț|cântăreață: muzică voce scenă microfon concert celebru
antrenor: echipă sport strigă jucători fluier învață meci
gemeni|geamăn|gemene: doi frați seamănă același născuți împreună
vopsea: culoare perete pensulă păr alb miros schimbă
gogoașă|gogoși: dulce rotund prăjit gaură gem zahăr ciocolată
covrig: rotund sare susan gaură stradă pâine ieftin
ketchup: roșu sos cartofi roșii burger sticlă dulce
gunoi: aruncă miros coș murdar sac mașină curat
semințe|sămânță: mănâncă scuipă coajă floare stadion bancă sare
chibrit: foc lemn aprinde cutie cap arde băț
lumânare: foc lumină ceară tort biserică topește întuneric
cadou|dar: primește surpriză Crăciun cutie fundă bucurie oferă
medalie: aur gât câștigă sport campion primul rotund
trofeu|cupă: câștigă campion metal echipă ridică premiu aur
steag|drapel: țară culori roșu galben albastru vânt catarg
coroană: rege cap aur regină flori diamante
sabie: luptă metal lung cavaler taie ascuțit pirat
scut: luptă apără cavaler metal braț sabie
cowboy: pălărie pistol vaci America film călărește
ninja: negru luptă japonez sare ascuns mască tăcut
prințesă: rochie castel rege frumoasă poveste prinț coroană
seif|trezor: bani bancă cifru metal secret hoț încuiat
aragaz: gătește foc bucătărie oală flacără aprinde
chiuvetă: vase spală bucătărie baie robinet mâini
robinet: curge deschide închide baie picură învârte
perdea: geam acoperă lumină material dormitor alb trage
acvariu: pești sticlă înoată plante privește colorat
cușcă: închis gratii papagal iepure câine metal
zoo|grădină zoologică: cuști vizitează leu bilet elefant privește familie`,
greu: `
dor: lipsește departe iubit plecat simte trist inimă
invidie|gelozie: altul simte prieten verde ciudă lucruri
nostalgie: trecut amintiri simte trist vechi copilărie
rușine: roșu față ascunde greșeală simte privesc
răbdare: așteaptă calm timp nervi coadă încet
curaj: frică erou luptă leu puternic sare
plictiseală: nimic timp încet somn căscat singur
încredere: prieten secret sigur sprijin minte mână doi
trădare: prieten spate minte secret cuțit dușman ascuns
noroc: trifoi câștigă patru întâmplare zaruri bilet
ghinion: pisică neagră treisprezece oglindă spartă cade
superstiție: pisică neagră crede treisprezece oglindă bunica
secret: șoptește nimeni ascunde știe prieten gură
minciună: adevăr nas lung fals inventează prinde
bârfă: vorbește altul spate vecine secret ureche
compromis: doi mijloc înțelege jumătate ceartă acord
scuză: întârzie greșeală iartă motiv inventează profesor
promisiune: deget ține cuvânt viitor jur respectă
ironie: contrar glumă râde deștept invers zâmbet
sarcasm: contrar glumă răutăcios râde ton invers
libertate: pasăre închisoare statuie America aripi alege
democrație: vot țară alege putere toți egal
birocrație: hârtii coadă ștampile birou așteaptă stat acte
șpagă|mită: bani ascuns plic polițist medic ilegal dă
inflație: prețuri crește bani scump magazin valoare
împrumut|credit|datorie: bani bancă înapoi dobândă prieten semnează primește
moștenire: mort bunic bani familie testament primește
faliment: bani firmă pierde închide datorii zero
reclamă|publicitate: televizor cumpără produs scurt enervant film
influencer|influenceriță: telefon urmăritori poze bani celebru internet
algoritm: calculator pași matematică rezolvă ordine cod
gravitație: cade măr pământ trage greu spațiu
eclipsă: soare lună acoperă întuneric rar cer
oxigen|aer: respiră plante plămâni invizibil viață piept
evoluție: maimuță milioane schimbă timp Darwin încet
fosilă: dinozaur piatră vechi os pământ muzeu
microscop: bacterii laborator ochi lentilă știință mărește
magnet: metal lipește frigider trage poli fier
electricitate|curent: lumină fir priză bec fulger periculos
infinit: opt sfârșit numere cer niciodată mereu
zero: nimic număr rotund unu gol notă
jumătate: doi împarte cincizeci egal taie pizza
simetrie: oglindă același fluture două linie mijloc
coincidență: întâmplare același timp noroc surpriză doi
viitor: mâine timp ghicește roboți după necunoscut
copilărie: joacă trecut bunici amintiri jucării ani
adolescență: ani coșuri liceu părinți schimbă nervos
pensie: bătrân bani lună muncă odihnă bunici
aniversare|zi de naștere|ziua de naștere: tort cadouri lumânări petrecere cântă invitați vârstă
arheolog: sapă vechi pământ oase comoară muzeu trecut
arhitect: desenează construiește planuri clădiri linii case
traducător|interpret: limbi cuvinte engleză schimbă vorbește carte străin
avocat: lege tribunal apără vinovat vorbește costum
martor: crimă tribunal adevăr nuntă ochi vorbește
psiholog: vorbește probleme canapea ascultă minte emoții
spion: secret ascuns țară urmărește ochelari film
dictator: putere conduce frică țară singur război
revoluție: stradă strigă schimbă popor decembrie luptă
frontieră|graniță|vamă: țară pașaport trece linie mașini polițist
exil: plecat țară forțat departe alungat dor
legendă|mit: poveste vechi erou adevăr popor hartă
proverb|zicală: înțelept scurt bătrâni vechi sfat cuvinte
metaforă: poezie compară ascuns sens cuvinte română
rimă: poezie cuvinte sună sfârșit cântec același
autobiografie: carte viață scrie eu trecut celebru
cenzură: interzis taie cuvinte ascunde televizor adevăr
regizor: film conduce actori scaun cameră acțiune
improvizație: teatru scenă repede inventează glume pregătit
spoiler: film sfârșit strică serial prieten vorbește
aplauze: mâini spectacol zgomot public bate sfârșit
talent: născut cântă special concurs artist ușor
obicei|tradiție: repetă zilnic mereu sat vechi bunici
dietă|regim: mănâncă puțin salată medic sănătos kilograme
alergie: strănută polen roșu praf piele medic
reflex: repede corp genunchi ciocan automat gândește
echilibru: picior cade sârmă circ bicicletă drept
ambuteiaj|trafic|blocaj: mașini oprit drum claxon așteaptă oraș nervi
ședință: serviciu vorbește masă mulți plictisitor șef
soacră: soț mamă nuntă familie femeie critică
zestre: nuntă fată bani vechi părinți covoare
ultimatum: amenință alege timp cere final trebuie
armistițiu|pace: război oprește luptă semnează soldați gata
vot|alegeri: ștampilă președinte țară hârtie duminică decide
monopol: joc singur bani firmă case tot
loterie|loto: numere noroc bilet câștigă bani milioane
garanție: strică magazin ani repară bon doi
abonament: lună plătește sală telefon autobuz card
amânare: mâine târziu lene teme altădată după
egoism: eu singur doar împarte prieten altul
modestie: laudă tăcut simplu puțin bogat celebru
optimist: pahar plin viitor zâmbet crede vesel
insomnie: noaptea doarme pat ochi oi trezit
conștiință: voce cap vină bine gândește adevăr
destin|soartă: scris viitor stele ales întâmplă viață
iluzie: ochi păcălește real magician pare deșert
amintire: trecut poze cap uită vechi suflet
speranță: crede viitor ultima moare visează lumină
mândrie: piept cap leu câștigă părinți medalie
lene: canapea pat nimic doarme muncă obosit
iertare: greșeală uită ceartă împacă prieten îmbrățișează
respect: bătrâni ascultă politețe frumos șef salută
onoare: cavaler cuvânt samurai ține mândru luptă
generozitate: dă împarte ajută cadouri suflet bogat
curiozitate: întreabă pisică știe caută ascuns nou
surpriză: cadou petrecere ou ascuns ochi neașteptat
aventură: călătorie pericol pădure hartă curaj film
mister: necunoscut detectiv caută ascuns noaptea dispare
haos: ordine cameră zgomot toți aleargă mizerie
lider|șef: conduce echipă primul grup vorbește birou
concurs|competiție: câștigă juriu primul participă scenă medalie
recompensă|premiu: primește bani câine bomboană muncă găsește
pedeapsă: părinți telefon cameră interzis greșeală colț
regulă: trebuie joc respectă interzis școală scris
lege: interzis polițist țară judecător parlament trebuie
reciclare: plastic gunoi hârtie verde sticlă planetă
energie: baterie soare forță obosit aleargă cafea
viteză: repede mașină radar kilometri aleargă drum
temperatură: termometru grade febră frig vreme vara
presiune: apasă aer gaz sânge roată puternic
atom: nevăzut bombă știință totul centru particule
telepatie: gânduri minte citește doi vorbește tăcut
hipnoză: ochi pendul doarme controlează învârte cap
karma: înapoi întoarce bine univers plătește fapte
ritm: muzică dans tobă bate inimă pași
tăcere|liniște: zgomot vorbește gură nimic noaptea bibliotecă
foame: burtă mănâncă gol frigider prânz stomac
sete: bea gât uscat vara deșert gură
emoții|emoție: inimă examen simte tremură scenă lacrimi
prietenie: doi împreună ajută râde secrete iubire
dragoste|iubire|amor: inimă sărut doi roșu nuntă februarie
vis: doarme noaptea film cap nori trezește
timiditate: roșu vorbește ascunde față încet singur
panică: frică strigă aleargă inimă repede foc
stres: examen serviciu cap nervi timp obosit
evadare: închisoare fuge tunel noaptea polițist ascuns
filozofie|filosofie: gândește viață întrebări Grecia înțelept barbă
matematică|mate: numere școală calcule plus greu probleme
istorie: trecut școală regi războaie vechi date
gramatică: limba română corect greșeală școală verb
accent: vorbește străin regiune moldovean voce altfel
semnătură: nume hârtie pix act scrie contract
contract: semnează hârtie acord firmă pagini lege
impozit|taxă|taxe: stat bani plătește an obligatoriu salariu
buget: bani plan lună familie ajunge împarte
progres: înainte bine crește pas învață viitor
experiență: ani învață trecut serviciu știe bătrân
geniu: deștept idei bec creier inventează știință
rival: împotriva bate echipă dușman luptă contra
complice: hoț ajută împreună secret crimă doi
erou: salvează curajos film pelerină statuie luptă
sacrificiu: renunță altul ajută dă greu iubire`
};
export const WORDS = Object.fromEntries(Object.entries(lists).map(([level, text]) => [level, text.trim().split("\n").map(row => {
  const [names, clues] = row.split(": ");
  return { a: names.split("|"), c: clues.split(" ") };
})]));

// Baza: mereu aceeași și în aceeași ordine, ca să o găsești repede
export const CORE = [
  "nu da și cu fără în pe sub la de pentru când ca foarte mult",
  "om copil animal lucru loc casă apă mâncare",
  "este are face vrea pune ia stă merge vede zice folosește",
  "mare mic bun rău cald rece sus jos afară"
].map(row => row.split(" "));

// De aici se completează și se dau cuvinte în plus la cerere
export const DECK = ("femeie bărbat familie prieten mână picior cap ochi gură drum cer pământ foc lemn metal hârtie bani muzică joc zgomot lumină miros "
  + "lung scurt rotund moale tare greu ușor gol plin frumos urât vechi nou dulce alb negru roșu verde galben albastru repede încet periculos scump "
  + "aude simte fuge zboară cade doarme mănâncă bea râde plânge dă taie deschide închide caută ține crește arde învață urcă aruncă "
  + "noaptea dimineața iarna vara înainte după mereu împreună singur aproape departe").split(" ");
