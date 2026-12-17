import { en as popularGuide, enApp as appGuides } from './popular-alternatives.mjs'
import { movieEN } from './watch.mjs'
import { en as extraGuides } from './family-guides.mjs'
export { site, brand, theme, featured } from './editorial.mjs'
export const heading = 'EDEK World'
export const sub = 'What shall we play together?'
export const series = 'Family game night'
export const section = 'Who takes the controls?'
export const intro = 'Run a Polish diner, move an enormous sofa or open a clinic for teddy bears. Every free, ad-free game comes with a family challenge and something to try away from the screen.'
export const hubText = 'EDEK World brings EDEK Kids games to children, teenagers, parents and friends. Sharing a computer? Choose one screen and check whether you play at the same time or take turns. On separate devices, look for a private room. The co-op filter highlights games where it pays to work together.'
export const blocks = g => [
  [g.heading, g.scene],
  ['Away from the screen', g.activity],
  ['A question after the game', g.question]
]
export const guides = [
  {
    slug:'gry-jak-roblox',path:'games-like-roblox',title:'“Can we play something like Roblox?” A family evening with Edek',
    lead:'Give everyone at the table one sentence to describe their ideal adventure. A creative builder, a keen jumper and a grandparent can each get a turn at choosing the game.',
    games:['tor-dla-chomika','edek-parkour','edek-lampiony','misie-u-lekarza'],
    body:[
      ['“I want to build something and see if it works”','In Hamster Run the customer is a hamster called Peanut. A parent can order an exciting track with a tunnel and a spectacular finish. Let a younger designer build it. When Peanut gets stuck, the customer gets to ask one question. Give the designer time to test a different corner.',
       'For a family that loves taking care of characters, open Teddy Clinic. After a visit a bear leaves a drawing for the album. Guess what a favourite toy from your own home would draw after a visit.'],
      ['“I want to show you my best jump”','Edek Parkour takes the family onto the rooftops of an enormous city. Ask a teenager to demonstrate the best place to jump from a ledge. An adult gets three tries before switching places. Who can explain the difficult bit so clearly that someone else learns the trick?',
       'For a quieter finish try Lantern Trail. Watch how the lights on the water fit the rhythm. Play a short gameplay clip on the screen you will use and ask the youngest family member whether the path and the goal are easy to see.'],
      ['“Can my friends come too?”','For a private session, create a room and send the code directly to the people you want to invite. Check the names together before starting. Edek Club is an open harbour where visitors can meet people outside the family.',
       'If you are looking for an alternative to Roblox because you want predictable costs, EDEK World games are free with no advertising or in-game purchases. Roblox has parental controls for spending, communication and content. Agree in advance who your child can talk to if they feel uncomfortable in a game.',{roblox:true}]
    ]
  },
  {
    slug:'na-jednym-ekranie',path:'two-player-games-one-screen',title:'Two-player games on one screen. Four ideas for a family game night',
    lead:'One keyboard, two chairs and a promise that everyone gets a turn. Decide whether you want a shared victory or a friendly contest with a family scoreboard.',
    games:['galaretkowe-edki','edek-band','cymbergaj-edka','minigolf'],
    body:[
      ['For siblings who love a good wobble','In Jelly Eds you hold a tray together. Spend your first attempt finding out what happens to dessert on a sharp turn. Let the player on the left give directions on the approach to the bridge. The other player takes charge on the far side. A first corner without a disagreement is already worth celebrating.'],
      ['For the musicians at the table','Open EDEK Band. Pick a short signal for finding the beat again before the song starts. When one musician misses a note, the other keeps the rhythm going. After the performance, name the band and make a cover for your first album.'],
      ['For rivals who always want a rematch','A game of Edek’s Air Hockey ends when someone reaches five goals. On your second round introduce an award for the best shot off the rail. At the end let the winner of that award show the family exactly how the shot worked.'],
      ['For a family sharing a mouse','Up to four people can take turns in Minigolf. Before each shot, a spectator points to where they think the ball will stop. The golfer gets the final say. Let the youngest player choose how hard to hit, even on a difficult hole.',
       'On a phone, start with the games marked “Take turns”. Games with two people playing simultaneously can require a keyboard. The game finder lets you choose between those arrangements.']
    ]
  },
  {
    slug:'gry-online',path:'online-multiplayer',title:'How to play online with cousins and grandparents',
    lead:'Grandma is in another town, the cousins are home from school and dinner is fifteen minutes away. Agree on a title, a private room code and one simple goal for your first game.',
    games:['bar-mleczny','restauracja','wielka-ucieczka','ostatni-na-tratwie'],
    body:[
      ['Lunch for two','Meet in Edek’s Polish Diner. Before the counter gets busy, ask a relative what they would order in a real Polish milk bar. When that dish appears, try to serve it together as smoothly as possible. After the game ask for a recipe from their childhood.'],
      ['Four players making waffles, five escaping a cat','Grandma’s Restaurant has private rooms for up to four people. Share the jobs of reading the orders and preparing the food. A player who knows the recipes can start by explaining one step at a time.',
       'For a fifth person, switch to The Great Escape. Check for the rest of the crew at every gate. After the last one, ask each player to name a moment when a tip from someone else helped more than a quick jump.'],
      ['What should you send the family?', 'Start with a link to the game and an agreed time. One person creates a private room from the online menu. Share the code with invited players through a channel your family already uses. Pick funny nicknames that leave out surnames, birthdays and school names.',
       'For a bigger reunion, try Last on the Raft. There is room for 20 people including the host. A family rule can give everyone who falls in a new job cheering for a player who is still on the raft. Let the youngest person pick a favourite first.']
    ]
  },
  movieEN,
  popularGuide,
  ...extraGuides,
  ...appGuides
]
