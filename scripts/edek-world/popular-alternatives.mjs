// Guide that points to the comparison articles published on edek.kids.
const kid = 'https://edek.kids'
const games = ['edek-geo','edek-kart','edek-craft','restauracja','edek-parkour']
export const pl = {
  slug:'darmowe-gry-w-znanych-gatunkach', menu:'Odpowiedniki znanych gier',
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
    ['Co sprawdzić przed pierwszą rundą?', ['Czy gra otwiera się na urządzeniu, którego używa dziecko.', 'Ile osób zmieści się w pokoju razem z gospodarzem.', 'Czy sterowanie jest wygodne na telefonie, czy lepiej usiąść do klawiatury.', 'Czy gra jest publiczna, czy tylko dla zaproszonych.'],
     'Wszystkie poradniki o grach, zestawienia i porównania z innymi portalami są zebrane w jednym miejscu.',
     {href:kid+'/gry/poradniki/', text:'Wszystkie poradniki EDEK World'}]
  ]
}
export const en = {
  slug:pl.slug, path:'free-games-in-familiar-genres', menu:'Alternatives to popular games',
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
    ['What to check before the first round', ['Whether the game opens on the device the child uses.', 'How many people fit in a room including the host.', 'Whether the controls are comfortable on a phone or a keyboard is better.', 'Whether the game is public or invite only.'],
     'All game guides, roundups and comparisons with other game sites are collected in one place.',
     {href:kid+'/games/guides/', text:'All EDEK World guides'}]
  ]
}
