// Guide that points to the comparison articles published on edek.kids,
// plus supporting guides about the EDEK World app (iPhone and Android, one download link).
const kid = 'https://edek.kids'
// One download link for iPhone and Android; z=wp marks visits from warchocki.pl.
export const app = kid+'/app?z=wp'
const browserPL = kid+'/gry/'
const browserEN = kid+'/gry/?lang=en'
// Facts about the app come only from the store listing (EDEK WORLD 1.2.0, Wpis-PL.md, Wpis-EN.md).
export const appInfo = {
  '@type':'MobileApplication', name:'EDEK World', operatingSystem:'iOS, Android',
  applicationCategory:'GameApplication', isAccessibleForFree:true, inLanguage:['pl','en'],
  sameAs:['https://apps.apple.com/app/id6846899077','https://play.google.com/store/apps/details?id=com.merarobotics.edekworld']
}
const games = ['edek-geo','edek-kart','edek-craft','restauracja','edek-parkour']
export const pl = {
  slug:'darmowe-gry-w-znanych-gatunkach', menu:'Odpowiedniki znanych gier', updated:'2026-12-17',
  title:'Edward poleca: darmowe gry w gatunkach, które dzieci już znają',
  lead:'Edek to Edward Warchocki w wersji dla dzieci. W jego EDEK World są gry z gatunków, o które dzieci proszą najczęściej: zgadywanie miejsc, gokarty, budowanie z bloków, wspólna kuchnia i tor przeszkód. Otwierają się w przeglądarce, bez konta, reklam i zakupów.',
  games,
  body:[
    ['Najpierw pytanie do dziecka', 'Poproś dziecko, żeby opowiedziało, co lubi w grze, o której mówi cała klasa. Zgadywanie? Wyścig z bratem? Budowanie po swojemu? Odpowiedź podpowie gatunek, a gatunek podpowie grę na dzisiejszy wieczór.',
     'Gry EDEK World nie są powiązane z wydawcami znanych tytułów. To samodzielne gry w podobnych gatunkach. Na edek.kids każda ma osobny artykuł, który uczciwie pokazuje, co jest podobne, a co działa inaczej.',
     {href:kid+'/gry/poradniki/darmowe-odpowiedniki-popularnych-gier/', text:'Pełna tabela odpowiedników na edek.kids'}],
    ['Pięć gatunków na początek', 'Edek Geo to zgadywanie miejsca na mapie. Edek Kart to wyścig gokartów, w którym dwie osoby pojadą na jednym ekranie. W Edek Craft buduje się z bloków. Restauracja Babci wymaga podziału ról w kuchni, a Edek Parkour sprawdza skoki na torze przeszkód.',
     {href:kid+'/gry/poradniki/gra-jak-geoguessr-za-darmo-edek-geo/', text:'Edek Geo: zgadywanie miejsc'},
     {href:kid+'/gry/poradniki/gra-jak-mario-kart-za-darmo-edek-kart/', text:'Edek Kart: wyścig gokartów'},
     {href:kid+'/gry/poradniki/gra-jak-minecraft-za-darmo-edek-craft/', text:'Edek Craft: budowanie z bloków'},
     {href:kid+'/gry/poradniki/gra-jak-overcooked-za-darmo-restauracja/', text:'Restauracja Babci: wspólna kuchnia'},
     {href:kid+'/gry/poradniki/gra-jak-obby-z-robloxa-za-darmo-edek-parkour/', text:'Edek Parkour: tor przeszkód'}],
    ['Razem na kanapie albo w prywatnym pokoju', 'Część gier działa na jednym ekranie, część w prywatnym pokoju z kodem. Liczba miejsc obejmuje gospodarza, więc przed zaproszeniem znajomych sprawdź ją w opisie gry. Kod pokoju przekazuj tylko osobom, które znacie.',
     {href:kid+'/gry/poradniki/couch-co-op-w-przegladarce/', text:'Couch co-op w przeglądarce'},
     {href:kid+'/gry/poradniki/darmowe-gry-podobne-do-robloxa-bez-konta/', text:'Darmowe gry podobne do Robloxa bez konta'}],
    ['Gry Edka także w telefonie', 'Edek ma też własną aplikację: EDEK World na iPhone\'a i Androida. Jest w niej między innymi Edek Geo. Gry działają bez internetu, a aplikacja nie ma reklam, zakupów ani konta, więc przyda się w podróży.',
     {href:app, text:'Pobierz EDEK World na iPhone\'a i Androida'}],
    ['Co sprawdzić przed pierwszą rundą?', ['Czy gra otwiera się na urządzeniu, którego używa dziecko.', 'Ile osób zmieści się w pokoju razem z gospodarzem.', 'Czy sterowanie jest wygodne na telefonie, czy lepiej usiąść do klawiatury.', 'Czy gra jest publiczna, czy tylko dla zaproszonych.'],
     'Wszystkie poradniki o grach, zestawienia i porównania z innymi portalami są zebrane w jednym miejscu.',
     {href:kid+'/gry/poradniki/', text:'Wszystkie poradniki EDEK World'}]
  ]
}
export const en = {
  slug:pl.slug, path:'free-games-in-familiar-genres', menu:'Alternatives to popular games', updated:pl.updated,
  title:'Edward recommends: free games in genres kids already know',
  lead:'Edek is the version for kids of Edward Warchocki. His EDEK World has games in the genres children ask for most: guessing places, kart racing, block building, a shared kitchen and an obstacle course. They open in a browser with no account, ads or purchases.',
  games,
  body:[
    ['First, a question for the child', 'Ask the child what they like about the game the whole class talks about. Guessing? Racing a brother? Building their own way? The answer points to a genre, and the genre points to a game for tonight.',
     'EDEK World games are not affiliated with the publishers of the well-known titles. They are independent games in similar genres. On edek.kids each one has its own article that shows fairly what is similar and what works differently.',
     {href:kid+'/games/guides/free-alternatives-to-popular-games/', text:'Full table of alternatives on edek.kids'}],
    ['Five genres to begin with', 'Edek Geo is about guessing a place on the map. Edek Kart is a kart race that two people can play on one screen. Edek Craft is block building. Grandma\'s Restaurant needs players to split kitchen roles, and Edek Parkour tests jumps on an obstacle course.',
     {href:kid+'/games/guides/free-geoguessr-alternative-edek-geo-2-0/', text:'Edek Geo: guess the place'},
     {href:kid+'/games/guides/free-mario-kart-alternative-edek-kart/', text:'Edek Kart: kart racing'},
     {href:kid+'/games/guides/free-minecraft-alternative-edek-craft/', text:'Edek Craft: block building'},
     {href:kid+'/games/guides/free-overcooked-alternative-grandmas-restaurant/', text:'Grandma\'s Restaurant: a shared kitchen'},
     {href:kid+'/games/guides/free-roblox-obby-alternative-edek-parkour/', text:'Edek Parkour: obstacle course'}],
    ['Together on the sofa or in a private room', 'Some games work on one screen, others in a private room with a code. The number of seats includes the host, so check it in the game description before inviting friends. Share the room code only with people you know.',
     {href:kid+'/games/guides/couch-co-op-browser-games/', text:'Couch co-op browser games'},
     {href:kid+'/games/guides/free-games-like-roblox-with-no-account/', text:'Free games like Roblox with no account'}],
    ['Edek’s games on a phone too', 'Edek also has his own app: EDEK World for iPhone and Android, with Edek Geo among its games. The games work offline and the app has no ads, purchases or accounts, so it is handy on trips.',
     {href:app, text:'Get EDEK World for iPhone and Android'}],
    ['What to check before the first round', ['Whether the game opens on the device the child uses.', 'How many people fit in a room including the host.', 'Whether the controls are comfortable on a phone or a keyboard is better.', 'Whether the game is public or invite only.'],
     'All game guides, roundups and comparisons with other game sites are collected in one place.',
     {href:kid+'/games/guides/', text:'All EDEK World guides'}]
  ]
}

// Supporting guides for parents' searches about the app (family voice of warchocki.pl).
const trip = ['turbo-deska','farma-edka','bar-mleczny','quiz-edka']
const safe = ['edek-geo','noc-w-muzeum','turbo-wozek','dino-wyprawa']
export const plApp = [
  {
    slug:'darmowa-aplikacja-z-grami-dla-dzieci-bez-reklam', menu:'Aplikacja Edka', updated:'2026-12-17', app:true,
    cta:{href:app, text:'Pobierz EDEK World na iPhone\'a i Androida'},
    title:'Darmowa aplikacja z grami dla dzieci bez reklam. EDEK World na wyjazd i do domu',
    lead:'Edek to Edward Warchocki w wersji dla dzieci. Jego gry są też w aplikacji EDEK World na iPhone\'a i Androida: za darmo, bez reklam, zakupów i konta. Działają nawet tam, gdzie nie ma internetu.',
    games:trip,
    body:[
      ['W drodze, w poczekalni, u babci', 'Aplikacja działa bez sieci, więc przyda się w samochodzie, w samolocie i u babci na wsi. Postępy i monety zostają w telefonie, a gra nie prosi o logowanie.',
       'Przed wyjazdem otwórzcie razem jedną grę i sprawdźcie, czy wszystko działa. Wtedy w drodze nie będzie niespodzianek.'],
      ['W co zagrać najpierw?', 'Przy jednym telefonie sprawdzi się Turbo Deska, bo dwie osoby ścigają się na jednym ekranie. Na spokojniejszy wieczór wybierzcie Farmę Edka albo bar mleczny z pierogami. Kto lubi zagadki, niech spróbuje Wielkiego quizu Edka albo Edek Geo z panoramami 360°.',
       'Po grze zapytajcie dziecko, na co wyda zebrane monety: na nowy kolor dla Edka czy na coś do swojego pokoju?'],
      ['Bez reklam i zakupów, od początku do końca', 'Wszystkie gry są darmowe od pierwszego do ostatniego poziomu. Nie ma reklam, zakupów, czatu ani linków wyprowadzających z aplikacji. Wynik można udostępnić dopiero wtedy, gdy dorosły rozwiąże zadanie. Z każdą aktualizacją dochodzą nowe gry.'],
      ['A może w przeglądarce?', 'Gry EDEK World otworzycie też na komputerze, bez instalacji. W przeglądarce są również prywatne pokoje online, w których zagracie na przykład z kuzynami z innego miasta.',
       {href:browserPL, text:'Gry EDEK World w przeglądarce'},
       {href:app, text:'Pobierz aplikację EDEK World'}]
    ]
  },
  {
    slug:'bezpieczne-gry-dla-dzieci-na-telefon', menu:'Bezpieczny telefon', updated:'2026-12-17', app:true,
    cta:{href:app, text:'Pobierz EDEK World na iPhone\'a i Androida'},
    title:'Bezpieczne gry dla dzieci na telefon (iPhone i Android). Rodzinna lista kontrolna',
    lead:'Edek to Edward Warchocki w wersji dla dzieci, a EDEK World to darmowa aplikacja z jego grami. Zanim podacie dziecku telefon z nową grą, przejdźcie razem przez krótką listę. Pokazujemy, jak wypada na niej EDEK World.',
    games:safe,
    body:[
      ['Lista na pięć minut', ['Zainstalujcie grę razem i obejrzyjcie pierwsze ekrany.', 'Sprawdźcie, czy pojawia się reklama albo przycisk zakupu.', 'Poszukajcie czatu i miejsc, w których obcy mogą pisać do dziecka.', 'Przeczytajcie w sklepie informacje o prywatności i klasyfikację wiekową.', 'Ustalcie, kiedy jest czas na granie.']],
      ['Co pokazuje EDEK World', 'Aplikacja nie ma reklam, zakupów, konta, logowania ani czatu. Nie zbiera danych, a postępy zostają w telefonie. Nie prosi o aparat, mikrofon, zdjęcia ani lokalizację. Linki nie wyprowadzają z aplikacji, a wynik można udostępnić dopiero po zadaniu dla dorosłego.'],
      ['Wiek', 'W Google Play aplikacja ma klasyfikację PEGI 3. W App Store jest w kategorii Kids, w przedziale 9-11 lat. Z młodszymi dziećmi usiądźcie razem do pierwszych gier i podpowiadajcie, gdy coś okaże się za trudne.'],
      ['Jeden link dla iPhone\'a i Androida', 'EDEK World znajdziecie w App Store i w Google Play pod jednym linkiem. Gry są po polsku i po angielsku i działają bez internetu.',
       {href:app, text:'Pobierz EDEK World na iPhone\'a i Androida'},
       'Wolicie najpierw spróbować bez instalacji? Gry z Edkiem działają też w przeglądarce.',
       {href:browserPL, text:'Zagrajcie w przeglądarce na edek.kids'}]
    ]
  }
]
export const enApp = [
  {
    slug:plApp[0].slug, path:'free-kids-games-app-without-ads', menu:'Edek’s app', updated:plApp[0].updated, app:true,
    cta:{href:app, text:'Get EDEK World for iPhone and Android'},
    title:'Free kids games app without ads. EDEK World for trips and home',
    lead:'Edek is the kids\' version of Edward Warchocki. His games are also in the EDEK World app for iPhone and Android: free, with no ads, purchases or accounts. They even work where there is no internet.',
    games:trip,
    body:[
      ['On the road, in a waiting room, at grandma’s', 'The app works offline, so it is handy in the car, on a plane or at grandma’s in the countryside. Progress and coins stay on the phone, and the game never asks you to sign in.',
       'Before a trip, open one game together and check that everything works. Then there are no surprises on the road.'],
      ['What to play first?', 'With one phone, try Turbo Board: two players race on one screen. For a calmer evening, pick Edek’s Farm or the Polish diner with pierogi. Puzzle fans can try Edek’s Big Quiz or Edek Geo with 360° panoramas.',
       'After the game, ask the child how they will spend their coins: a new colour for Edek or something for their room?'],
      ['No ads or purchases, start to finish', 'Every game is free from the first level to the last. There are no ads, purchases, chat or links leading out of the app. A score card can be shared only after an adult solves a question. New games arrive with every update. Some of Edek’s voice lines stay in Polish in the English version.'],
      ['Or in a browser?', 'EDEK World games also open on a computer with nothing to install. The browser version also has private online rooms, so you can play with cousins in another town.',
       {href:browserEN, text:'EDEK World games in the browser'},
       {href:app, text:'Get the EDEK World app'}]
    ]
  },
  {
    slug:plApp[1].slug, path:'safe-games-for-kids-on-iphone-and-android', menu:'Safe phone games', updated:plApp[1].updated, app:true,
    cta:{href:app, text:'Get EDEK World for iPhone and Android'},
    title:'Safe games for kids on iPhone and Android. A family checklist',
    lead:'Edek is the kids\' version of Edward Warchocki, and EDEK World is the free app with his games. Before you hand a child a phone with a new game, go through a short list together. Here is how EDEK World does on it.',
    games:safe,
    body:[
      ['A five-minute list', ['Install the game together and look through the first screens.', 'Check for ads or purchase buttons along the way.', 'Look for chat and any place where strangers can message the child.', 'Read the privacy details and the age rating in the store.', 'Agree on when it is time to play.']],
      ['What EDEK World shows', 'The app has no ads, purchases, account, sign-in or chat. It collects no data, and progress stays on the phone. It never asks for the camera, microphone, photos or location. No links lead out of the app, and a score card can be shared only after an adult solves a question.'],
      ['Age', 'On Google Play the app is rated PEGI 3. On the App Store it is in the Kids category for ages 9-11. With younger children, sit together for the first games and help when something feels too hard.'],
      ['One link for iPhone and Android', 'You will find EDEK World on the App Store and Google Play behind one link. The games are in English and Polish and work offline.',
       {href:app, text:'Get EDEK World for iPhone and Android'},
       'Want to try it without installing first? Games with Edek also run in a browser.',
       {href:browserEN, text:'Play in the browser on edek.kids'}]
    ]
  }
]
