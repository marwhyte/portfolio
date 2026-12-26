export type Scene =
  | { kind: 'full'; img: string; text?: string }
  | { kind: 'row'; imgs: string[]; text?: string }
  | { kind: 'number'; value: string; unit?: string; text: string }
  | { kind: 'quote'; text: string; by?: string }
  | { kind: 'video'; src: string; text?: string }
  | { kind: 'day'; title: string; text: string }
  | { kind: 'elevation' };

export interface Trip {
  slug: string;
  /** Set large on the globe and the story cover, so keep it short */
  place: string;
  country: string;
  codes: string[];
  date: string;
  coords: [lat: number, lon: number];
  /** Extra pins for trips that covered several places */
  also?: [lat: number, lon: number][];
  accent: string;
  line: string;
  fact?: { value: string; label: string };
  cover: string;
  pile: string[];
  /** The post has a written version besides its photos */
  written?: boolean;
  scenes: Scene[];
}

const full = (img: string, text?: string): Scene => ({
  kind: 'full',
  img,
  text,
});
const row = (imgs: string[], text?: string): Scene => ({
  kind: 'row',
  imgs,
  text,
});
const num = (value: string, unit: string, text: string): Scene => ({
  kind: 'number',
  value,
  unit,
  text,
});
const quote = (text: string, by?: string): Scene => ({
  kind: 'quote',
  text,
  by,
});
const video = (src: string, text?: string): Scene => ({
  kind: 'video',
  src,
  text,
});
const day = (title: string, text: string): Scene => ({
  kind: 'day',
  title,
  text,
});

export const trips: Trip[] = [
  {
    slug: 'costa-rica',
    place: 'Tamarindo',
    country: 'Costa Rica',
    codes: ['CR'],
    date: '2022-08-27',
    coords: [10.3, -85.84],
    accent: '#5cc4d6',
    line: 'Two weeks with my older brother. Week one, meetings through thunderstorms. Week two, learning to dive.',
    fact: { value: '1', label: 'scuba certification' },
    cover: 'beach-1.png',
    pile: ['shark.png', 'plane.png', 'beach.png', 'pufferfish.png'],
    written: true,
    scenes: [
      full('beach.png', 'The beach for a short work break, or after work.'),
      row(
        ['monkey.png', 'vibes.png'],
        'Every morning the monkeys crossed from one side of town to the other. There are three in this tree.'
      ),
      video(
        'costa-rica/stingray.mov',
        'A giant stingray, on one of the first dives.'
      ),
      full('shark.png', 'Next to a bull shark. They are friends.'),
      row(['pufferfish.png', 'sharks.png', 'divesite.png']),
      full(
        'plane.png',
        'The airport was a small fence, some chairs by the runway and cows in the grass. Then this arrived.'
      ),
      row(['plane-view.png', 'plane-ocean.png']),
    ],
  },
  {
    slug: 'chile',
    place: 'Santiago',
    country: 'Chile',
    codes: ['CL'],
    date: '2023-03-18',
    coords: [-33.45, -70.67],
    accent: '#f0a04b',
    line: 'City views, the coast at Papudo, and time with my grandmother, Tati.',
    cover: 'beach-papudo.png',
    pile: [
      'mar-with-tati.png',
      'santiago-city-with-me.png',
      'pisco-sour.png',
      'ocean-waves.png',
    ],
    scenes: [
      row(
        ['mar-with-tati.png', 'santiago-view-with-tati.png'],
        'With Tati, by the sea and above the city.'
      ),
      full('ocean-waves.png'),
      row(
        [
          'santiago-view.png',
          'gondola-selfie.png',
          'santiago-bahai-temple.png',
        ],
        'Santiago from above, and the Bahá’í temple on its edge.'
      ),
      full('santa-rita-church.png', 'Santa Rita.'),
      row([
        'santa-rita-wine-tasting.png',
        'santa-rita-wines.png',
        'pisco-sour.png',
      ]),
    ],
  },
  {
    slug: 'colombia',
    place: 'Salento',
    country: 'Colombia',
    codes: ['CO'],
    date: '2023-03-25',
    coords: [4.64, -75.57],
    accent: '#8fcf6a',
    line: 'Horses, jeeps and palm trees taller than they have any right to be.',
    cover: 'rolling-hills-palm-tree.png',
    pile: [
      'on-horse-with-view.png',
      'jeeps-in-salento.png',
      'rolling-mountains-salento.png',
      'breakfast-in-salento.png',
    ],
    scenes: [
      full('on-horse-with-view.png'),
      row([
        'rolling-hills-palm-tree.png',
        'rolling-mountains-salento.png',
        'happy-on-horse.png',
      ]),
      full('jeeps-in-salento.png', 'Salento’s taxi rank.'),
      row(
        ['breakfast-in-salento.png', 'burger-in-salento.png', 'spider.png'],
        'Breakfast, lunch, and an uninvited guest.'
      ),
      full('bogota.png', 'Bogotá.'),
    ],
  },
  {
    slug: 'rio-de-janeiro',
    place: 'Rio',
    country: 'Brazil',
    codes: ['BR'],
    date: '2023-11-16',
    coords: [-22.91, -43.17],
    accent: '#f2c14e',
    line: 'Over a month of working remotely and spending every free second exploring the city.',
    fact: { value: '1', label: 'Messi, seen live' },
    cover: 'city-view.png',
    pile: [
      'favela-view.png',
      'redeemer.png',
      'football-game.png',
      'toucan.png',
    ],
    written: true,
    scenes: [
      full('city-view.png', 'The view from Christ the Redeemer.'),
      row(
        ['redeemer.png', 'redeemer-bottom.png'],
        'One of the new world wonders, from its feet and from the botanical garden.'
      ),
      row(
        ['toucan.png', 'monkey.png'],
        'We had a goal to see a toucan on this trip. It happened very early.'
      ),
      full(
        'favela-view.png',
        'A motorbike taxi up through Vidigal, because cars can’t fit, then a hike to this.'
      ),
      row(
        ['favela-hike.png', 'selfie.png', 'on-bike.png'],
        'With Robert, a friend from school in Heidelberg.'
      ),
      full(
        'football-game.png',
        'Brazil against Argentina, a World Cup qualifier. The first fight started before the game did.'
      ),
      full('beach.png'),
    ],
  },
  {
    slug: 'isla-grande',
    place: 'Isla Grande',
    country: 'Brazil',
    codes: ['BR'],
    date: '2023-11-23',
    coords: [-23.15, -44.23],
    accent: '#63c295',
    line: 'From the moment you step off the boat you know you are going to like it here.',
    cover: 'view.png',
    pile: [
      'first-view-island.png',
      'lopez-mendes.png',
      'monkey.png',
      'cat.png',
    ],
    written: true,
    scenes: [
      full('first-view-island.png', 'First view, stepping off the boat.'),
      row(
        ['hostel.png', 'jungle.png', 'monkey.png'],
        'The hostel was a little walk into the jungle. The jungle visited too.'
      ),
      full(
        'lopez-mendes.png',
        'Lopes Mendes. The first time I stepped on sand that felt like snow.'
      ),
      row(
        ['boat.png', 'lunch.png'],
        'A storm came in, so we took a taxi boat back.'
      ),
      row(['cat.png', 'view.png']),
    ],
  },
  {
    slug: 'playa-del-carmen',
    place: 'Playa del Carmen',
    country: 'Mexico',
    codes: ['MX'],
    date: '2024-02-07',
    coords: [20.63, -87.07],
    accent: '#ffb35c',
    line: 'Pyramids, cenotes and a beach outside the front door.',
    cover: 'sunset-beach.png',
    pile: [
      'jumping.png',
      'parrot.png',
      'cenotes-inside.png',
      'chichen-itza-far.png',
    ],
    scenes: [
      full('jumping.png', 'Chichén Itzá, all five off the ground.'),
      row(['chichen-itza-zoom.png', 'cenotes-inside.png', 'parrot.png']),
      full('beach-from-house.png', 'The beach from the house.'),
      row(['sunset-beach.png', 'sunset-pool.png', 'beach-statue.png']),
      row(['on-boat.png', 'tequila-tasting.png']),
    ],
  },
  {
    slug: 'tokyo-layover',
    place: 'Tokyo',
    country: 'Japan',
    codes: ['JP'],
    date: '2024-03-15',
    coords: [35.68, 139.76],
    accent: '#ff7a5c',
    line: 'A 12 hour layover. Plenty of time to leave the airport.',
    fact: { value: '12 h', label: 'between flights' },
    cover: 'senso-ji-alley.png',
    pile: [
      'senso-ji-temple.png',
      'shibuya-crossing.png',
      'tokyo-skytree.png',
      'asakusa-street.png',
    ],
    written: true,
    scenes: [
      num(
        '12',
        'hours',
        'from landing to the next flight. First stop, Shibuya.'
      ),
      full(
        'shibuya-crossing.png',
        'The light goes green and everyone hustles in every direction. I crossed several times.'
      ),
      row(['shibuya-road.png', 'shibuya-crossing-2.png', 'seaweed-snack.JPG']),
      full('senso-ji-alley.png', 'Asakusa at dusk.'),
      row(
        ['senso-ji-temple.png', 'senso-ji.png'],
        'Senso-ji, Tokyo’s oldest temple.'
      ),
      quote(
        'Seven other guests, one sushi chef, no photos. A tuna nigiri so fatty it melted.'
      ),
      row(
        ['tokyo-skytree.png', 'asakusa-street.png', 'random-street.png'],
        'Cherry blossom in front of the Skytree, then back to the airport.'
      ),
    ],
  },
  {
    slug: 'ho-chi-minh-city',
    place: 'Saigon',
    country: 'Vietnam',
    codes: ['VN'],
    date: '2024-03-16',
    coords: [10.78, 106.7],
    accent: '#ff5f7e',
    line: 'After 34 hours of travelling, 28°C at five in the morning and the first bánh mì of many.',
    fact: { value: '34 h', label: 'to get here' },
    cover: 'walking-street.png',
    pile: ['banh-mi.png', 'opera-wedding.png', 'dragon.png', 'post-office.png'],
    written: true,
    scenes: [
      num(
        '34',
        'hours',
        'of travelling. Then 28°C at 5 am, and the high 30s soon after.'
      ),
      row(
        ['banh-mi.png', 'post-office.png'],
        'First bánh mì, first coconut coffee.'
      ),
      full('walking-street.png'),
      full(
        'opera-wedding.png',
        'A wedding shoot with an antique car at the opera house.'
      ),
      num(
        '250',
        'km',
        'of tunnels under Củ Chi, dug for hiding, moving and fighting.'
      ),
      video('ho-chi-minh-city/tunnels.mov', 'Inside one of them.'),
      row(['tunnel.png', 'trap.png', 'tank.png']),
    ],
  },
  {
    slug: 'hue',
    place: 'Huế',
    country: 'Vietnam',
    codes: ['VN'],
    date: '2024-03-19',
    coords: [16.46, 107.59],
    accent: '#ff6b4a',
    line: 'A stranger called me over for coffee. A few hours later I was eating with his family.',
    fact: { value: '1', label: 'coffee that changed the trip' },
    cover: 'imperial-palace.png',
    pile: ['incense.png', 'dinner-at-home.png', 'on-moto.png', 'dragon.png'],
    written: true,
    scenes: [
      row(
        ['coffee.png', 'random-guy.png'],
        'Nhung called me from the street and invited me for a cà phê sữa. I was hesitant. It was the best decision of the trip.'
      ),
      full(
        'on-moto.png',
        'He was a guide with a flip phone and a book of handwritten reviews. We were off on his motorcycle in no time.'
      ),
      row(['bun-bo-hue.png', 'banh-duc.png']),
      full('imperial-palace.png', 'The Imperial Palace.'),
      row(
        ['royal-tombs.png', 'temple.png', 'tu-duc-mausoleum-gate.png'],
        'Mosaics in the royal tombs, and the gates around them.'
      ),
      full('incense.png'),
      full(
        'dinner-at-home.png',
        '“I would like to invite you to my home, meet my kids and have my wife cook for you.”'
      ),
      quote('You never know!', 'Nhung, several times a day'),
      full('dragon.png'),
    ],
  },
  {
    slug: 'hoi-an-danang',
    place: 'Hội An',
    country: 'Vietnam',
    codes: ['VN'],
    date: '2024-03-22',
    coords: [15.88, 108.33],
    accent: '#ffc05a',
    line: 'A day on the back of a motorcycle over the Hải Vân Pass, and a town that wakes up at night.',
    fact: { value: '1', label: 'tailored suit' },
    cover: 'photo-with-view.png',
    pile: [
      'with-tran.png',
      'lantern-festival.png',
      'lady-buddha.png',
      'waterfall.png',
    ],
    written: true,
    scenes: [
      row(
        ['with-tran.png', 'rice-fields.png'],
        'Nhung’s brother Tran drove. Rice fields first.'
      ),
      row(
        ['waterfall.png', 'tran-selfie.png'],
        'An hour in, a waterfall, all to myself.'
      ),
      full('hai-van-pass-green.png', 'The Hải Vân Pass.'),
      full('on-moto.png'),
      row(
        ['mi-quang.png', 'cau-lau-2.png', 'ca-ri-ga.png'],
        'Mì Quảng: herbs, turmeric broth, peanuts, chillies. One of my favourite dishes in Vietnam.'
      ),
      row(
        ['lady-buddha.png', 'monkey.png'],
        'The Lady Buddha of Da Nang, guarded by monkeys.'
      ),
      full('lantern-festival.png', 'Hội An, after dark.'),
      row(
        ['danang-beach.png', 'riding-bike.png', 'airbnb-view.png'],
        'Da Nang was my favourite city to work in. I could imagine living here.'
      ),
    ],
  },
  {
    slug: 'friend-in-hanoi',
    place: 'Hanoi',
    country: 'Vietnam',
    codes: ['VN'],
    date: '2024-03-27',
    coords: [21.03, 105.85],
    accent: '#ff9d3c',
    line: 'Meeting Jan, a friend from ten years ago, and sitting on the tracks until the train comes.',
    fact: { value: '5 yrs', label: 'since we last met' },
    cover: 'train-lights.png',
    pile: ['man-on-bike.png', 'train.png', 'jan-and-i.png', 'egg-coffee.png'],
    written: true,
    scenes: [
      row(
        ['jan-and-i.png', 'trolley.png'],
        'Jan and I met ten years ago and hadn’t seen each other in five.'
      ),
      full('man-on-bike.png', 'Photo by Jan, who is very good at this.'),
      row(
        ['bun-cha.png', 'egg-coffee.png', 'bun-xeo.JPG'],
        'Bún chả on arrival. Egg coffee, rich and close to caramel.'
      ),
      row(
        ['train-lights.png', 'train.png'],
        'Train street. You sit by the tracks with a drink, and then you move.'
      ),
      row(['cathedral.png', 'mossoleum.png', 'market.jpeg']),
    ],
  },
  {
    slug: 'ha-giang-loop',
    place: 'Hà Giang',
    country: 'Vietnam',
    codes: ['VN'],
    date: '2024-03-30',
    coords: [23.1, 105.2],
    accent: '#b7d36b',
    line: 'Four days by motorcycle along the Chinese border. One of the coolest things I have done.',
    fact: { value: '4 days', label: 'on the back of a motorbike' },
    cover: 'first-day-view.png',
    pile: ['rock-view.png', 'famous-road.png', 'boat.png', 'group.png'],
    written: true,
    scenes: [
      num(
        '8',
        'hours',
        'on a sleeper bus to get here, each in our own capsule.'
      ),
      full('sleeper-bus.png'),
      full('group.png', 'Four drivers, four passengers, four days.'),
      full('first-day-view.png', 'Day one. The views only got better.'),
      row(['waterfall.png', 'waterfall-photo.png']),
      row(
        ['karaoke.png', 'dancing.png'],
        '“Happy Water” is rice wine, and every shot comes with a chant. Then karaoke. I did Sinatra.'
      ),
      full('dinner.png'),
      video('ha-giang-loop/jump.mov', 'Day two.'),
      row(['cave.png', 'boat.png', 'cave-solo.JPG']),
      full('second-day-view.png'),
      row(
        ['famous-road.png', 'rock-view.png', 'marco-shades.JPG'],
        'Day three, the famous pass.'
      ),
      num(
        '1,297',
        'km',
        'of border with China, all of it fenced. A speaker started talking to us in Mandarin. I have a feeling it wasn’t welcoming us in.'
      ),
      row(['china.png', 'group-2.png']),
    ],
  },
  {
    slug: 'cat-ba-island',
    place: 'Cát Bà',
    country: 'Vietnam',
    codes: ['VN'],
    date: '2024-04-05',
    coords: [20.73, 107.05],
    accent: '#6fc7b0',
    line: 'Limestone, green water and nothing urgent. Life slows down when you step on an island.',
    cover: 'lan-ha-bay.png',
    pile: ['friends-1.png', 'beach.png', 'cave.png', 'motorbike.png'],
    written: true,
    scenes: [
      full('lan-ha-bay.png', 'Lan Hạ Bay.'),
      row(
        ['beach.png', 'monkey.png'],
        'Kayaks to the beach. Monkey Island, living up to its name.'
      ),
      row(
        ['fish.png', 'fish-near.png'],
        'A floating island that does marine research, and enormous fish.'
      ),
      row(['motorbike.png', 'cave.png', 'photo-me.png']),
      num('1.5', 'km', 'to the viewpoint. Short, steep and very humid.'),
      full('viewpoint.png'),
      full('friends-1.png', 'New friends from the boat.'),
      full('cat-ba-beach.png'),
    ],
  },
  {
    slug: 'songkran-bangkok',
    place: 'Bangkok',
    country: 'Thailand',
    codes: ['TH'],
    date: '2024-04-11',
    coords: [13.75, 100.5],
    accent: '#ff5fb0',
    line: 'Songkran: Thai new year, celebrated as a city-wide water fight.',
    fact: { value: '4 days', label: 'of water fights' },
    cover: 'songkran-2.png',
    pile: [
      'with-guns.png',
      'elephant.png',
      'rooftop-lights.png',
      'chinatown.png',
    ],
    written: true,
    scenes: [
      full('songkran-2.png', 'Silom Road. People, water and smiles for miles.'),
      row(['with-guns.png', 'songkran.png'], 'Our weapons.'),
      num(
        '25',
        '%',
        'of the water is ice cold. You never know how it will feel.'
      ),
      row(
        ['mango-sticky-rice.png', 'chinatown.png'],
        'Mango sticky rice from a street stand with a Michelin star. It deserves the hype.'
      ),
      full('grand-palace.png', 'The Grand Palace.'),
      row(['rooftop-lights.png', 'rooftop.png', 'pineapple.png']),
      full('night-view.png'),
      row(
        ['limphini-park.png', 'lizard.png'],
        'Lumphini Park and one of its residents.'
      ),
    ],
  },
  {
    slug: 'koh-tao',
    place: 'Koh Tao',
    country: 'Thailand',
    codes: ['TH'],
    date: '2024-04-16',
    coords: [10.09, 99.84],
    accent: '#4aa8ff',
    line: 'A tiny island, a lot of barracudas and a warship on the sea floor.',
    fact: { value: '1,382', label: 'people live here' },
    cover: 'scuba-fishes.png',
    pile: [
      'scuba-ship-wreck.png',
      'bay.png',
      'scuba-explore.png',
      'sunset-view.png',
    ],
    written: true,
    scenes: [
      num('1,382', 'people', 'live on Koh Tao. There are more fish.'),
      row(
        ['scuba-bcd.png', 'island.png'],
        'Two years since my last dive, so a refresher first.'
      ),
      full('scuba-fishes.png'),
      full('scuba-barracuda.png', 'Barracudas.'),
      full(
        'scuba-ship-wreck.png',
        'HTMS Sattakut, a warship sunk here in 2011.'
      ),
      row(
        ['scuba-explore.png', 'scuba-eel.png'],
        'Each time I dive I like it more than the last.'
      ),
      row(
        ['view.png', 'sunset-view.png', 'beach-palm.png'],
        'Back on land. I could have stayed much longer.'
      ),
      full('bay.png'),
    ],
  },
  {
    slug: 'chiang-mai',
    place: 'Chiang Mai',
    country: 'Thailand',
    codes: ['TH'],
    date: '2024-04-23',
    coords: [18.79, 98.98],
    accent: '#ff8f5c',
    line: 'Pool 🎱 and pool 🏊, with elephants in between.',
    fact: { value: '$43', label: 'a night, rooftop pool included' },
    cover: 'pool-and-sunset.png',
    pile: ['elephant-big.png', 'temple.png', 'muay-thai.png', 'khao-soi.png'],
    written: true,
    scenes: [
      full('pool-and-sunset.png'),
      num(
        '$43',
        '',
        'a night. It’s a lot easier to treat yourself in Southeast Asia.'
      ),
      full(
        'muay-thai.png',
        'Six fights. Locals run around taking small cash bets. I went 1-1.'
      ),
      video(
        'chiang-mai/elephant.mov',
        'The sanctuary, where we learned what keeps them healthy. Mostly water and bananas.'
      ),
      full(
        'elephant.png',
        'Standing next to them puts things into perspective.'
      ),
      row(
        ['khao-soi.png', 'in-car.png', 'stairs-to-temple.png'],
        'Khao soi, then a red songthaew up the mountain.'
      ),
      row(
        ['temple.png', 'pool.png'],
        'Wat Phra That Doi Suthep. Smoky season, so no view. The temple made up for it.'
      ),
    ],
  },
  {
    slug: 'eating-in-cusco',
    place: 'Cusco',
    country: 'Peru',
    codes: ['PE'],
    date: '2024-05-03',
    coords: [-13.53, -71.97],
    accent: '#ff7b54',
    line: 'Acclimatising at 3,400 m, one plate at a time. Then the highest I have ever been.',
    fact: { value: '5,200 m', label: 'my highest point on foot' },
    cover: 'red-valley.png',
    pile: [
      'rainbow-mountain.png',
      'ceviche.png',
      'friends.jpeg',
      'red-valley-me.png',
    ],
    written: true,
    scenes: [
      num(
        '3,400',
        'm',
        'above sea level. A couple of days to acclimatise is a great excuse to eat.'
      ),
      video(
        'eating-in-cusco/parade.mov',
        'The Sunday parade in Plaza de Armas.'
      ),
      full('ceviche.png', 'Ceviche, my favourite dish in the world.'),
      row(
        ['sopa-tres-quinuas.png', 'lomo-saltado.png', 'avocado-toast.png'],
        'Soup with three kinds of quinoa. Peru grows over 3,000.'
      ),
      row(
        ['pisco-sours.jpeg', 'friends.jpeg'],
        'Testing pisco sours, thoroughly.'
      ),
      num(
        '5,200',
        'm',
        'at Vinicunca, Rainbow Mountain. A one-hour hike and no easy feat.'
      ),
      row(['rainbow-mountain.png', 'alpacas.png']),
      full(
        'red-valley.png',
        'My guide and I went an extra stretch to the Red Valley. By far more beautiful.'
      ),
      full('red-valley-me.png'),
    ],
  },
  {
    slug: 'salkantay-trek',
    place: 'Salkantay',
    country: 'Peru',
    codes: ['PE'],
    date: '2024-05-07',
    coords: [-13.33, -72.54],
    accent: '#5fd0c5',
    line: 'Five days on foot through the Andes to Machu Picchu. Hakuchu!',
    fact: { value: '86 km', label: 'on foot in five days' },
    cover: 'humantay-lake.png',
    pile: [
      'machu-picchu.png',
      'me-humantay.png',
      'horses-carry.png',
      'mountain-domes.png',
    ],
    written: true,
    scenes: [
      quote(
        'Hakuchu!',
        '“Let’s go” in Quechua, the language the Incas spoke here'
      ),
      { kind: 'elevation' },
      day('Day 1', '12 km to camp, then the test.'),
      full(
        'beginning-hike.png',
        'The altitude is no joke. Just a bit of movement gets your heart pumping.'
      ),
      row(
        ['lunch-with-view.png', 'hike-up-humantay.png'],
        'Lunch with a view. Then Eder, our guide, gave us 1 h 30 to prove we were ready for the rest.'
      ),
      num(
        '50',
        'min',
        'to the top of a very sharp 1.6 km. Conner, Logan and I were the first ones up.'
      ),
      full('humantay-lake.png', 'Humantay Lake.'),
      row(['humantay-group.png', 'me-humantay.png']),
      row(['mountain-domes.png', 'inside-dome.png'], 'Home for the night.'),
      day('Day 2', '26 km. The hardest one.'),
      row(
        ['horses-carry.png', 'me-altitude.png'],
        'Up at 5 am. A special thanks to the horses.'
      ),
      full(
        'seven-snakes.png',
        'The 7 Snakes, also known as the Gringo Killer.'
      ),
      num(
        '4,600',
        'm',
        'at the Salkantay pass, the top of the trek. The chefs were already there with sandwiches and coca tea.'
      ),
      row(
        ['group-salkantay-mountain.png', 'me-salkantay-mountain.png'],
        'We each buried three coca leaves, sacred to the Incas, for whatever we wanted to improve.'
      ),
      full(
        'rain-forest.png',
        'The same day, a few hours later. Tropical rainforest, pouring.'
      ),
      quote('Pisco showers, then pisco sours.', 'Eder’s promise'),
      day('Day 3', 'The relaxing one.'),
      full(
        'making-coffee.png',
        'Coffee from the beginning: picked, peeled, dried, toasted, and ground with a rock.'
      ),
      row(
        ['thermal-baths.png', 'creative-dinner.png', 'cuy-dressed-up.png'],
        'Thermal baths for sore legs. Dinner with animals made of vegetables.'
      ),
      full('starry-sky.png', 'Then we happened to look up.'),
      day('Day 4', 'A long climb towards Aguas Calientes.'),
      full('mountain-view.png'),
      row(
        ['machu-picchu-far.png', 'llama-eating-hand.png', 'sunset.png'],
        'Machu Picchu is somewhere in the first one. It needs zoom.'
      ),
      day('Day 5', 'What it all led to.'),
      quote(
        'You could barely see anything. But Eder promised us it would clear out, and he was right.'
      ),
      full('machu-picchu.png', 'Machu Picchu.'),
      row(
        ['me-machu-picchu.png', 'train-to-cusco.png'],
        'Luckily there is a train back.'
      ),
    ],
  },
  {
    slug: 'death-road',
    place: 'Death Road',
    country: 'Bolivia',
    codes: ['BO'],
    date: '2024-05-22',
    coords: [-16.3, -67.8],
    accent: '#e3d34a',
    line: '64 km downhill by bike on what used to be a two-way road.',
    fact: { value: '64 km', label: 'of downhill' },
    cover: 'bus-on-cliff.png',
    pile: [
      'holding-bike.png',
      'view-on-rock.png',
      'death-road.png',
      'selfie-with-view.png',
    ],
    written: true,
    scenes: [
      num('4,700', 'm', 'at the start line, an hour outside La Paz.'),
      row(['bus-with-bikes.png', 'group-start.png']),
      full('view-on-rock.png', 'The first stretch winds down behind me.'),
      row(
        ['biking-on-road.png', 'selfie-with-view.png'],
        'Smooth tarmac. You can really zoom.'
      ),
      full('death-road.png', 'Then the tarmac ends.'),
      full(
        'bus-on-cliff.png',
        'That is our bus. This used to be two-way traffic.'
      ),
      row(['holding-bike.png', 'biking-waterfall.png', 'biking-on-cliff.png']),
      num('64', 'km', 'downhill. Everyone made it, and there was beer.'),
      full('copacabana.png', 'Copacabana and Lake Titicaca.'),
      row(['isla-de-sol.png', 'sunset.png']),
    ],
  },
  {
    slug: 'uyuni',
    place: 'Uyuni',
    country: 'Bolivia',
    codes: ['BO'],
    date: '2024-05-28',
    coords: [-20.25, -67.6],
    accent: '#6fb4ff',
    line: 'The biggest salt flat in the world. Three days across it with Elvis at the wheel.',
    fact: { value: '−3°C', label: 'air, before the hot spring' },
    cover: 'group-on-flats.png',
    pile: [
      'holding-hands.png',
      'flamingo.png',
      'running-shadows.png',
      'on-train.png',
    ],
    written: true,
    scenes: [
      day('Day 1', 'Trains, salt and depth perception.'),
      full('on-train.png', 'The train graveyard.'),
      video(
        'uyuni/pringles.mov',
        'There is no better way to introduce the group.'
      ),
      row(
        ['holding-hands.png', 'stepping-on-italians.png'],
        'Father of two Italians. Later, less patient with them.'
      ),
      full('blowing-wind.png'),
      row(
        ['with-cactus.png', 'swiss-flag.png'],
        'Isla Incahuasi, an island of giant cacti in the middle of the salt.'
      ),
      full('running-shadows.png'),
      full(
        'sunset-salt-flats.png',
        'Wine, and the sun going down over the flats.'
      ),
      day('Day 2', 'Lagoons, and whoever lives in them.'),
      full(
        'flamingoes.png',
        'Laguna Hedionda, the stinky lagoon. Flamingos as far as you can see.'
      ),
      row(
        ['flamingo.png', 'viscacha.png'],
        'The viscacha: a mix between a rabbit and a mouse.'
      ),
      full(
        'vicuña.png',
        'Vicuñas have never been domesticated, so getting this close is special.'
      ),
      row(
        ['laguna-colorada.png', 'arbol-de-piedra.png'],
        'Laguna Colorada, and the tree of rock.'
      ),
      day('Day 3', 'Up at 5 am for an active volcano.'),
      row(
        ['geiser-de-sol.png', 'geiser-de-sol-crater.png'],
        'Geysers at 4,800 m. Best seen in the dark, and a little scary to stand next to.'
      ),
      num(
        '−3',
        '°C',
        'when we ran into the hot springs. When I got out, my hair froze.'
      ),
      full('termales-de-polques.png'),
      full('salvador-dali-desert.png', 'The Salvador Dalí Desert.'),
      row(
        ['elvis-and-car.png', 'jumping-in-desert.png'],
        'Elvis said on day one we would be a family. He was right.'
      ),
    ],
  },
  {
    slug: 'san-pedro-de-atacama',
    place: 'Atacama',
    country: 'Chile',
    codes: ['CL'],
    date: '2024-05-31',
    coords: [-22.91, -68.2],
    accent: '#ff9a76',
    line: 'The driest desert, the clearest sky, and my grandmother for company.',
    fact: { value: '80+', label: 'active geysers' },
    cover: 'licancabur.png',
    pile: [
      'stargazing-with-tati.png',
      'lagunas-escondidas.png',
      'in-robes.png',
      'fox.png',
    ],
    written: true,
    scenes: [
      full('me-with-tati.png', 'Tati flew in to join me.'),
      full('lagunas-escondidas.png', 'The hidden lagoons, only found in 2009.'),
      row(
        ['floating-in-lagunas-escondidas.png', 'in-robes.png'],
        'So salty you float. Also very cold.'
      ),
      row(
        ['termas-me.png', 'termas.png'],
        'Puritama: eight hot pools, heated by the Andes.'
      ),
      full('valle-de-la-luna-salt.png', 'Valle de la Luna.'),
      row(['sand-dunes.png', 'sand-dunes-luna.png']),
      full('sunset.png', 'Sunset, when the whole Andes range turned purple.'),
      full('stargazing-with-tati.png', 'Some of the best skies in the world.'),
      num('4,320', 'm', 'up, one of the highest geyser fields in the world.'),
      video('san-pedro-de-atacama/geysers.mov', 'El Tatio.'),
      full('geysers-del-tatio.png'),
      full('fox.png', 'The goodbye committee.'),
    ],
  },
  {
    slug: 'iguazu',
    place: 'Iguazú',
    country: 'Argentina & Brazil',
    codes: ['AR', 'BR'],
    date: '2024-08-27',
    coords: [-25.69, -54.44],
    accent: '#7fd18b',
    line: 'Two days, two countries, one very loud river.',
    fact: { value: '2', label: 'countries, one waterfall' },
    cover: 'devils-throat.png',
    pile: [
      'tropical-falls.png',
      'me-with-falls.png',
      'plush-crested-jay.png',
      'misty-falls.png',
    ],
    written: true,
    scenes: [
      day('Argentina', 'Up close, with much more to explore.'),
      row(
        ['train.png', 'misty-falls.png'],
        'A little train to the Devil’s Throat.'
      ),
      video('iguazu/falls.mov', 'Then this.'),
      full('upper-circuit.png', 'The upper circuit takes you over the falls.'),
      row(['vulture.png', 'plush-crested-jay.png'], 'The regulars.'),
      row(['coati.png', 'turtle.png', 'me-with-falls.png']),
      full('tropical-falls.png'),
      day('Brazil', 'Less to walk. The better view.'),
      full('devils-throat.png'),
      row(['close-to-falls.png', 'selfie-devils-throat.png']),
    ],
  },
  {
    slug: 'guatemala',
    place: 'Guatemala',
    country: 'Guatemala',
    codes: ['GT'],
    date: '2024-11-20',
    coords: [14.56, -90.73],
    accent: '#ff6a3d',
    line: 'Hiking up one volcano with friends to watch another one erupt.',
    cover: 'boys-sunrise.png',
    pile: ['volcano.png', 'lava.png', 'lake-house.png', 'volcano-selfie.png'],
    scenes: [
      row(['hike.png', 'hiking.png'], 'Up.'),
      full('volcano.png'),
      full('lava.png', 'The same mountain at night.'),
      video('guatemala/sunrise.mov', 'Sunrise.'),
      full('boys-sunrise.png'),
      video('guatemala/lake.MOV'),
      full('lake-house.png'),
      row(['local-food.png', 'asado.png', 'tortillas.png']),
      row(['tuktuk.png', 'boys.png']),
    ],
  },
  {
    slug: 'colombia-2',
    place: 'Cartagena',
    country: 'Colombia',
    codes: ['CO'],
    date: '2024-11-27',
    coords: [10.42, -75.55],
    also: [[6.24, -75.57]],
    accent: '#3fcfd5',
    line: 'Cities and islands. Medellín from a paraglider, the Caribbean from a catamaran.',
    cover: 'island-coast.png',
    pile: [
      'paragliding.png',
      'comuna13.png',
      'cartagena-square.png',
      'catamaran.png',
    ],
    scenes: [
      full('paragliding.png', 'Off the side of a mountain.'),
      full('comuna13.png', 'Comuna 13, Medellín.'),
      full('cartagena-square.png', 'Cartagena.'),
      row(['tunnels.png', 'castle.png'], 'The fortress, and under it.'),
      full('island-coast.png'),
      row(['catamaran.png', 'palm-tree.png', 'island.png']),
      row(['ceviche.png', 'seafood.png', 'fish.png'], 'All of it, please.'),
      full('sunset-beach.png'),
    ],
  },
  {
    slug: 'europe',
    place: 'Europe',
    country: 'Spain, UK, Netherlands, Belgium',
    codes: ['ES', 'GB', 'NL', 'BE'],
    date: '2025-01-15',
    coords: [51.05, 3.72],
    also: [
      [37.18, -3.6],
      [37.39, -5.99],
      [51.51, -0.12],
      [52.37, 4.9],
    ],
    accent: '#ffa94d',
    line: 'Orange trees in the south, grey skies in the north, and good coats.',
    fact: { value: '4', label: 'countries in one winter' },
    cover: 'sevilla-palace.png',
    pile: [
      'oranges-alhambra.png',
      'london-bridge.png',
      'details.png',
      'ghent-castle.png',
    ],
    scenes: [
      full('oranges-alhambra.png', 'Oranges at the Alhambra.'),
      row(['details.png', 'details-more.png', 'oranges.png']),
      full('sevilla-palace.png', 'Seville.'),
      row(['sevilla.png', 'sevilla-oranges.png']),
      full('london-bridge.png', 'London.'),
      row(['guard.png', 'palace.png', 'with-friend.png']),
      full('ghent-castle.png', 'Ghent.'),
      row(['amsterdam-mexico.png', 'ghent-view.png']),
    ],
  },
  {
    slug: 'thailand',
    place: 'Thailand, again',
    country: 'Thailand',
    codes: ['TH'],
    date: '2025-12-05',
    coords: [13.75, 100.5],
    also: [[18.79, 98.98]],
    accent: '#ff7d5a',
    line: 'Back for the sunsets, the mountains and the elephants.',
    cover: 'IMG_8650.png',
    pile: ['IMG_8406.png', 'IMG_7990.png', 'IMG_8762.png', 'IMG_8584.png'],
    scenes: [
      full('IMG_8406.png', 'Bangkok, end of the day.'),
      row(['IMG_7899.png', 'IMG_8330.png', 'IMG_8382.png']),
      full('IMG_8031.png'),
      row(['IMG_7990.png', 'IMG_8584.png', 'IMG_8571.png'], 'Locals.'),
      full('IMG_8650.png', 'Above the clouds.'),
      row(['IMG_8762.png', 'IMG_8566.png']),
      full('IMG_8682.png'),
    ],
  },
  {
    slug: 'china',
    place: 'Shanghai',
    country: 'China',
    codes: ['CN'],
    date: '2025-12-20',
    coords: [31.23, 121.47],
    also: [[30.25, 120.16]],
    accent: '#ff4d5e',
    line: 'Neon in Shanghai, and boats on the lake in Hangzhou.',
    cover: 'IMG_8979.png',
    pile: ['IMG_8958.png', 'IMG_8863.png', 'IMG_8949.png', 'IMG_8828.png'],
    scenes: [
      full('IMG_8979.png', 'Shanghai across the river.'),
      row(['IMG_8949.png', 'IMG_8958.png']),
      full('IMG_8981.png'),
      row(['IMG_8828.png', 'IMG_8944.png'], 'Hotpot and dumplings.'),
      row(['IMG_8863.png', 'IMG_8897.png', 'IMG_8906.png'], 'Hangzhou.'),
      full('IMG_8882.png', 'Lunch on the water.'),
      full('f9241c31-a888-4450-a5e6-9335a362843c.png', 'High-speed rail.'),
    ],
  },
  {
    slug: 'california',
    place: 'California',
    country: 'United States',
    codes: ['US'],
    date: '2025-12-28',
    coords: [37.77, -122.42],
    accent: '#ff8a3d',
    line: 'San Francisco at Christmas, palm trees on fire.',
    cover: 'IMG_9073.png',
    pile: [
      'IMG_9107.png',
      'IMG_9085.png',
      'IMG_9175.png',
      'FullSizeRender.png',
    ],
    scenes: [
      full('IMG_9073.png', 'The Golden Gate.'),
      row(
        ['IMG_9085.png', 'IMG_9107.png', 'IMG_9106.png'],
        'California does this most evenings.'
      ),
      full('IMG_9105.png'),
      row(['IMG_9060.png', 'IMG_9175.png']),
      row(
        ['FullSizeRender.png', 'IMG_2130.png', 'IMG_2127.png'],
        'Holiday company.'
      ),
    ],
  },
  {
    slug: 'barcelona',
    place: 'Barcelona',
    country: 'Spain',
    codes: ['ES'],
    date: '2026-04-26',
    coords: [41.39, 2.17],
    accent: '#f5b94a',
    line: 'The Sagrada Família, then out of the city to Sitges and Montserrat.',
    cover: 'montserrat.jpg',
    pile: [
      'sagrada-familia.jpg',
      'pigeon-on-a-cannon.jpg',
      'sitges-bell-tower.jpg',
      'villa-pool.jpg',
    ],
    scenes: [
      full('sagrada-familia.jpg', 'The Sagrada Família, crane included.'),
      row(['sitges-bell-tower.jpg', 'sitges-palms.jpg'], 'Sitges.'),
      full('pigeon-on-a-cannon.jpg', 'Pigeon on a cannon.'),
      full('villa-pool.jpg', 'Pool, palms, ping pong.'),
      full('montserrat.jpg', 'Looking down from Montserrat.'),
    ],
  },
  {
    slug: 'portugal',
    place: 'Lisbon',
    country: 'Portugal',
    codes: ['PT'],
    date: '2026-11-06',
    coords: [38.72, -9.14],
    accent: '#ffb638',
    line: 'Sailing the Tagus, riding tram 28 and climbing down a well in Sintra.',
    cover: 'tagus-sunset.jpg',
    pile: [
      'tram-28.jpg',
      'initiation-well.jpg',
      'sailing-the-tagus.jpg',
      'belem-tower.jpg',
    ],
    scenes: [
      full('sailing-the-tagus.jpg', 'Everyone on the Tagus.'),
      row(['tagus-sunset.jpg', 'belem-tower.jpg']),
      row(
        ['tram-28.jpg', 'lisbon-rooftops.jpg', 'sao-jorge-castle.jpg'],
        'Lisbon, on tram 28 and above it.'
      ),
      row(['time-out-market.jpg', 'super-bock.jpg', 'mariachis.jpg']),
      full('regaleira-palace.jpg', 'Quinta da Regaleira, Sintra.'),
      row(
        ['initiation-well.jpg', 'regaleira-tower.jpg', 'moorish-castle.jpg'],
        'The initiation well: a tower, but downwards.'
      ),
    ],
  },
  {
    slug: 'khao-sok-railay',
    place: 'Khao Sok & Railay',
    country: 'Thailand',
    codes: ['TH'],
    date: '2026-12-02',
    coords: [8.97, 98.82],
    also: [[8.01, 98.84]],
    accent: '#ffa53d',
    line: 'Raft houses, river tubes and bird spotting with Robert. We found a hornbill.',
    fact: { value: '1', label: 'hornbill, spotted' },
    cover: 'sunset-rays.jpg',
    pile: [
      'raft-houses.jpg',
      'hornbill.jpg',
      'monkey-in-a-hammock.jpg',
      'holding-up-the-rock.jpg',
    ],
    scenes: [
      day('Khao Sok', 'Limestone, a green lake and a slow river.'),
      full('cheow-lan-lake.jpg', 'Out on the lake.'),
      row(
        ['raft-houses.jpg', 'limestone-over-the-lake.jpg'],
        'Raft houses at sunrise, and the cliffs behind them.'
      ),
      full('floating-down-the-river.jpg', 'Floating down the river.'),
      day('Railay', 'Beaches, birds and one very relaxed monkey.'),
      full('railay-sunset.jpg', 'First sunset.'),
      row(
        ['monkey-in-a-hammock.jpg', 'holding-up-the-rock.jpg'],
        'The hammock was taken, so we held up a rock.'
      ),
      full(
        'spot-the-hornbill.jpg',
        'Bird spotting with Robert. There is a hornbill in this one.'
      ),
      full('hornbill.jpg', 'There.'),
      full('sunset-rays.jpg', 'Same day, a few hours later.'),
      row(
        ['sugar-glider.jpg', 'swimming-at-railay.jpg'],
        'A sugar glider, then one more swim.'
      ),
      day('Back in the city', 'Hotpot, Chang and mirrors.'),
      row(['dinner-and-chang.jpg', 'hotpot.jpg']),
      row(['mirror-after-dark.jpg', 'rooftop-mirror.jpg']),
      full('city-park-at-dusk.jpg'),
    ],
  },
];

export const tripBySlug = (slug: string) =>
  trips.find((trip) => trip.slug === slug);
