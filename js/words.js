// Cuvintele de ghicit, separate prin virgulă.
// La „medic|doctor”, primul e cel afișat, iar restul sunt acceptate când le scrie cineva.
const lists = {
  usor: `
    pisică|mâță|motan|pisic, câine|cățel|cățeluș, umbrelă, școală, pat, soare, zăpadă|nea|omăt, mașină|automobil,
    telefon|mobil|celular|smartphone, înghețată, pâine|franzelă, minge, carte, ploaie, tort, pește, avion,
    copac|pom|arbore, floare, lună, cheie, ceas, pantof|papuc|adidas, frigider, bunică|mamaie|buni,
    medic|doctor|doctoriță, lapte, ou|ouă, scaun, fereastră|geam, ușă, plajă, munte, bicicletă|biclă, tren,
    ghiozdan|rucsac, creion, săpun, oglindă, măr|mere, banană, cartof, brânză|cașcaval, supă|ciorbă, vacă, cal,
    iepure|iepuraș, urs, albină, fluture, broască, șarpe, elefant, maimuță, leu, pinguin, rechin, căciulă|fes,
    mănuși|mănușă, ochelari, barbă, nas, ureche, dinte|dinți|măsea, inimă, bebeluș|bebe,
    profesor|profesoară|profă|prof|învățător|învățătoare, bucătar|bucătăreasă|chef, pompier,
    polițist|poliție|polițai|polițistă, rege|împărat, vrăjitoare|vrăjitor, fantomă|stafie, robot, balon,
    sanie|săniuță, brad, foarfecă|foarfece|foarfeci, lingură, cuțit, pahar, televizor|tv|tele|teve, lampă|veioză,
    scară|scări, pod, castel, vapor|corabie|navă, insulă, nor, curcubeu, vânt, stea, ciocolată, pizza, cafea, ceai,
    duș, pernă, pijama|pijamale, parc, leagăn, tobogan, girafă, zebră, tigru, lup, vulpe, găină, rață, oaie, porc,
    capră, delfin, melc, furnică, papagal, crocodil, struguri|strugure, pepene, lămâie, portocală, căpșună|căpșuni,
    morcov, ceapă, roșie|roșii|tomată, sandviș|sandwich|sendviș|sandvici, paste|spaghete|macaroane,
    clătită|clătite, popcorn|floricele, tricou, pantaloni|blugi, rochie, șosete|șosetă|ciorapi|ciorap, pălărie,
    geacă|jachetă, canapea, covor, dulap|șifonier, autobuz, motocicletă|motor|motoretă, elicopter, tractor,
    chitară, tobă|tobe, pian, fotbal, piscină|bazin, dinozaur, balaur|dragon|zmeu`,
  mediu: `
    sarmale|sarma, cozonac, mămăligă, mărțișor, colindător|colindători|colinde|colindă,
    microbuz|maxi-taxi, autostradă, semafor, benzinărie|pompă|peco, piață|târg, farmacie,
    bibliotecă, muzeu, cinema|cinematograf, aeroport, pașaport, valiză|geamantan|troler|bagaj, hartă, busolă, cort,
    far, submarin, rachetă|navetă, planetă, vulcan, cutremur, fulger|trăsnet, peșteră|grotă|cavernă, cascadă, deltă,
    barză, arici, cârtiță, cameleon, caracatiță, păianjen, liliac, licurici, detectiv, arbitru,
    frizer|coafor|frizeriță|coafeză|frizerie, dentist|stomatolog|dentistă, astronaut|cosmonaut, cioban|păstor,
    magician|scamator|iluzionist, pirat, vecin|vecină, nuntă, botez, vacanță|concediu, examen|test, recreație|pauză,
    interviu, salariu|leafă, chirie, factură, reducere|reduceri|ofertă|promoție, lift|ascensor, balcon, grădină,
    seră|solar, fântână, șemineu, aspirator, cuptor, lanternă, baterie|baterii|acumulator, căști, parolă,
    selfie|selfi, șah, karaoke, orchestră, penalty|penalti, patinaj|patine, schi|schiuri, parașută, sperietoare,
    labirint, comoară, mască, tatuaj, parfum, ruj, mustață, sforăit|sforăie, sughiț, strănut, coșmar, rețetă,
    murături|murătură, plăcintă, papanași|papanaș, grătar, picnic, toamnă, revelion|anul nou, ambulanță|salvare,
    închisoare|pușcărie, circ, clovn, pictură|tablou, statuie, cimitir, vampir, zână, înger, drac|diavol, Crăciun,
    Paște|Paști, seringă|injecție, telecomandă, priză, microfon, ascuțitoare, calculator|computer|pc|laptop,
    tastatură, imprimantă, internet|net|wifi, umbră, ecou, ceață, avalanșă, uragan|tornadă, junglă, port, metrou,
    taxi|taximetru, trotuar, casier|casieră, chelner|ospătar|chelneriță|ospătăriță, fermier|țăran, soldat|militar,
    judecător, jurnalist|reporter|ziarist, actor|actriță, cântăreț|cântăreață, antrenor, gemeni|geamăn|gemene,
    vopsea, gogoașă|gogoși, covrig, ketchup, gunoi, semințe|sămânță, chibrit, lumânare, cadou|dar, medalie,
    trofeu|cupă, steag|drapel, coroană, sabie, scut, cowboy, ninja, prințesă, seif|trezor, aragaz, chiuvetă,
    robinet, perdea, acvariu, cușcă, zoo|grădină zoologică`,
  greu: `
    dor, invidie|gelozie, nostalgie, rușine, răbdare, curaj, plictiseală, încredere, trădare, noroc, ghinion,
    superstiție, secret, minciună, bârfă, compromis, scuză, promisiune, ironie, sarcasm, libertate, democrație,
    birocrație, șpagă|mită, inflație, împrumut|credit|datorie, moștenire, faliment, reclamă|publicitate,
    influencer|influenceriță, algoritm, gravitație, eclipsă, oxigen|aer, evoluție, fosilă, microscop, magnet,
    electricitate|curent, infinit, zero, jumătate, simetrie, coincidență, viitor, copilărie, adolescență, pensie,
    aniversare|zi de naștere|ziua de naștere, arheolog, arhitect, traducător|interpret, avocat, martor, psiholog,
    spion, dictator, revoluție, frontieră|graniță|vamă, exil, legendă|mit, proverb|zicală, metaforă, rimă,
    autobiografie, cenzură, regizor, improvizație, spoiler, aplauze, talent, obicei|tradiție, dietă|regim, alergie,
    reflex, echilibru, ambuteiaj|trafic|blocaj, ședință, soacră, zestre, ultimatum, armistițiu|pace, vot|alegeri,
    monopol, loterie|loto, garanție, abonament, amânare, egoism, modestie, optimist, insomnie, conștiință,
    destin|soartă, iluzie, amintire, speranță, mândrie, lene, iertare, respect, onoare, generozitate, curiozitate,
    surpriză, aventură, mister, haos, lider|șef, concurs|competiție, recompensă|premiu, pedeapsă, regulă, lege,
    reciclare, energie, viteză, temperatură, presiune, atom, telepatie, hipnoză, karma, ritm, tăcere|liniște, foame,
    sete, emoții|emoție, prietenie, dragoste|iubire|amor, vis, timiditate, panică, stres, evadare,
    filozofie|filosofie, matematică|mate, istorie, gramatică, accent, semnătură, contract, impozit|taxă|taxe, buget,
    progres, experiență, geniu, rival, complice, erou, sacrificiu`
};
export const WORDS = Object.fromEntries(Object.entries(lists).map(([level, text]) =>
  [level, text.split(",").map(w => w.trim().split("|")).filter(w => w[0])]));

// Cuvintele permise celui care vorbește: baza e mereu aceeași, restul se trag la fiecare tură.
export const BASE = ["om", "lucru", "loc", "are", "face", "nu", "da", "și", "ca", "foarte"];
export const DECK = [
  [5, "animal, copil, femeie, bărbat, prieten, familie, mână, picior, cap, ochi, gură, burtă, casă, drum, cer, pământ, apă, foc, lemn, metal, hârtie, mâncare, bani, muzică, joc, cutie, roată, haină, zgomot, lumină, miros, poveste, număr, perete, groapă"],
  [5, "mare, mic, lung, scurt, rotund, moale, tare, cald, rece, ud, greu, ușor, gol, plin, frumos, urât, vechi, nou, dulce, acru, alb, negru, roșu, verde, galben, albastru, rapid, lent, periculos, scump, bolnav, vesel, trist, murdar, curat"],
  [6, "vrea, vede, aude, simte, zice, merge, stă, fuge, zboară, cade, doarme, mănâncă, bea, râde, plânge, dă, ia, pune, taie, deschide, închide, caută, ține, împinge, crește, dispare, arde, învață, așteaptă, urcă, coboară, aruncă, strânge, sperie"],
  [4, "sus, jos, înăuntru, afară, aproape, departe, noaptea, dimineața, iarna, vara, acum, înainte, după, mereu, niciodată, împreună, singur, repede, iar, peste, sub, lângă"]
].map(([n, words]) => [n, words.split(", ")]);
