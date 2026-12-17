import { pl as popularGuide, plApp as appGuides } from './popular-alternatives.mjs'
import { moviePL } from './watch.mjs'
import { pl as extraGuides } from './family-guides.mjs'
export const site = 'https://warchocki.pl'
export const brand = 'Edward Warchocki'
export const theme = 'family'
export const heading = 'EDEK World'
export const sub = 'W co dziś zagramy razem?'
export const series = 'Rodzinne granie'
export const section = 'Kto trzyma stery?'
export const intro = 'Ugotujcie obiad w barze mlecznym, przenieście kanapę albo otwórzcie klinikę dla misiów. Do każdej darmowej gry bez reklam mamy pomysł na wspólną zabawę, także po odłożeniu telefonu.'
export const featured = 'galaretkowe-edki'
export const hubText = 'EDEK World to gry EDEK Kids dla dzieci, nastolatków, rodziców i znajomych. Macie jeden komputer? Wybierzcie wspólny ekran i sprawdźcie, czy gracie naraz, czy na zmianę. Na osobnych urządzeniach możecie spotkać się w prywatnym pokoju. Filtr współpracy podpowiada, gdzie warto połączyć siły.'
export const blocks = g => [
  [g.heading, g.scene],
  ['Po odłożeniu telefonu', g.activity],
  ['Pytanie po grze', g.question]
]

export const guides = [
  {
    slug:'gry-jak-roblox', title:'„Zagramy w coś jak Roblox?” Pomysły na rodzinny wieczór z Edkiem',
    lead:'Zanim otworzycie pierwszą grę, dajcie każdemu przy stole jedno zdanie na opis wymarzonej przygody. Z tych odpowiedzi łatwo ułożyć wspólny wieczór.',
    games:['tor-dla-chomika','edek-parkour','edek-lampiony','misie-u-lekarza'],
    body:[
      ['„Chcę coś zbudować i sprawdzić, czy zadziała”','Tor dla chomika ma bohatera o imieniu Fistaszek. Rodzic może udawać klienta, który zamawia przejazd z tunelem i widowiskowym finiszem. Młodsza osoba buduje. Gdy chomik utknie, klient ma prawo zadać jedno pytanie o konstrukcję. Oddajcie poprawkę w ręce projektanta. Niekiedy wystarczy inny zakręt.',
       'Jeśli w domu wszyscy wolą opiekować się bohaterami, otwórzcie rodzinny gabinet w grze Misie u lekarza. Po przyjęciu pacjenta do albumu trafia rysunek. Spróbujcie zgadnąć, co pluszak narysowałby po waszej własnej wizycie.'],
      ['„Chcę pokazać wam mój najlepszy skok”','EDEK Parkour pozwala obejrzeć miasto z wysokości dachów. Poproście nastolatka, żeby wybrał jedną krawędź i pokazał wam moment wybicia. Dorosły ma trzy próby, po czym zamieniacie się rolami. Kto potrafi wytłumaczyć trudny fragment tak, żeby druga osoba sama go pokonała?',
       'Na spokojniejszy finał wybierzcie Szlak lampionów. Obserwujcie, jak światła na wodzie łączą się z rytmem. Przy wyborze gier dla rodziny warto obejrzeć fragment rozgrywki na tym ekranie, na którym będziecie grać. Zapytajcie najmłodszą osobę, czy widzi drogę i rozpoznaje cel.'],
      ['„A czy mogą przyjść znajomi?”','W EDEK World można wybrać prywatny pokój i wysłać kod rodzinie. Na oddzielnych urządzeniach sprawdźcie przed startem, kto dołączył. Otwarty Klub Edka działa inaczej. Tam spotkacie również osoby, których nie znacie.',
       'Jeżeli rozważacie alternatywę dla Roblox ze względu na wydatki, gry EDEK World są bezpłatne, bez reklam i zakupów w grze. W Roblox rodzic może ustawiać limity i zarządzać komunikacją dziecka. W obu przypadkach warto umówić się, do kogo dziecko podejdzie, jeśli poczuje się nieswojo.',{roblox:true}]
    ]
  },
  {
    slug:'na-jednym-ekranie',title:'Gry dla dwojga na jednym ekranie. Cztery pomysły na wspólny stół',
    lead:'Jedna klawiatura, dwa krzesła i obietnica, że każdy dostanie swoją kolej. Wybierzcie, czy dzisiaj wygrywacie razem, czy prowadzicie domową tabelę wyników.',
    games:['galaretkowe-edki','edek-band','cymbergaj-edka','minigolf'],
    body:[
      ['Dla rodzeństwa, które lubi się śmiać','W Galaretkowych Edkach oboje trzymacie tacę. Pierwszą próbę poświęćcie na sprawdzenie, co robi deser po gwałtownym skręcie. Potem osoba po lewej wydaje polecenia w drodze na most, a druga przejmuje dowodzenie po drugiej stronie. Sukcesem może być już pierwszy zakręt pokonany bez sprzeczki.'],
      ['Dla tych, którzy słyszą rytm w stukaniu klawiszy','Włączcie EDEK Band. Zanim zacznie się piosenka, ustalcie krótki znak na powrót do wspólnego rytmu. Gdy jedna osoba się pomyli, druga utrzymuje tempo. Po występie wymyślcie nazwę zespołu i narysujcie okładkę jego pierwszej płyty.'],
      ['Dla miłośników rewanżu','W Cymbergaju Edka mecz kończy się po zdobyciu pięciu goli przez jedną ze stron. W drugiej partii umówcie się na osobną nagrodę za najlepsze odbicie od bandy. W ten sposób nawet przegrany ma szansę pokazać ruch wieczoru.'],
      ['Dla rodziny, która ma do dyspozycji jedną mysz','W Minigolfie można grać po kolei nawet w czwórkę. Przed uderzeniem obserwator pokazuje palcem, gdzie jego zdaniem zatrzyma się piłeczka. Gracz ma ostatnie słowo. Pozwólcie najmłodszej osobie samodzielnie zdecydować o sile uderzenia.',
       'Gdy macie tylko telefon, sprawdźcie wariant na zmianę. Gry dla dwóch osób sterujących jednocześnie mogą wymagać klawiatury. Wyszukiwarka rozdziela te dwa sposoby gry.']
    ]
  },
  {
    slug:'gry-online',title:'Rodzinne spotkanie online. Jak zagrać z kuzynami i dziadkami?',
    lead:'Babcia w innym mieście, kuzyni po szkole i piętnaście minut do kolacji. Wspólny start ułatwią dokładny tytuł, prywatny kod i prosty cel pierwszej rundy.',
    games:['bar-mleczny','restauracja','wielka-ucieczka','ostatni-na-tratwie'],
    body:[
      ['Dwie osoby i obiad do wydania','Umówcie się na Bar mleczny Edka. Zanim zacznie się zamieszanie przy ladzie, niech jedna osoba powie, jakie danie wybrałaby naprawdę. Gdy w grze pojawi się właśnie ta potrawa, spróbujcie wydać ją wyjątkowo sprawnie. Po spotkaniu można zapytać babcię o jej własny przepis.'],
      ['Cztery osoby przy gofrach, pięć w pokoju z kotem','Restauracja Babci pomieści w prywatnym pokoju do czterech osób. Podzielcie się obserwowaniem zamówień i przygotowaniem dań. Osoba, która zna przepisy najlepiej, może najpierw podpowiadać młodszym.',
       'Dla piątej osoby wybierzcie Wielką ucieczkę. Pamiętajcie, żeby przy kolejnej bramie obejrzeć się za resztą drużyny. Niech każdy po grze wskaże moment, w którym cudza podpowiedź okazała się ważniejsza niż szybki skok.'],
      ['Co wysłać rodzinie przed spotkaniem?', 'Wystarczy link do wybranej gry i ustalona godzina. Jedna osoba tworzy prywatny pokój w menu online. Kod prześlijcie tylko zaproszonym przez znany rodzinie kanał. Wspólnie ustalcie zabawne pseudonimy bez nazwisk, dat urodzenia i nazwy szkoły.',
       'Do większego spotkania przyda się gra Ostatni na tratwie. Zmieści się w niej nawet 20 osób z gospodarzem włącznie. Przyjmijcie własną zasadę, że po wypadnięciu z tratwy można kibicować komuś, kto jeszcze na niej stoi. W rewanżu pierwszy wybór kibica ma najmłodszy gracz.']
    ]
  },
  moviePL,
  popularGuide,
  ...extraGuides,
  ...appGuides
]
