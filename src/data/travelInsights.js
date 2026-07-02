const countryInsights = {
  japan: {
    title: 'Japan Travel Analytics',
    note: 'Illustrative yearly international visitor trend. Use it as a planning signal, not an official forecast.',
    yearlyVisitors: [
      { year: '2019', visitors: 31.9 },
      { year: '2020', visitors: 4.1 },
      { year: '2021', visitors: 0.25 },
      { year: '2022', visitors: 3.8 },
      { year: '2023', visitors: 25.1 },
      { year: '2024', visitors: 36.9 }
    ],
    topCityPair: 'Tokyo + Kyoto',
    attractions: [
      { name: 'Tokyo Skytree', city: 'Tokyo', description: 'Observation decks, city views, shopping, and easy access to modern Tokyo.' },
      { name: 'Fushimi Inari Taisha', city: 'Kyoto', description: 'The iconic torii gate trails and one of the most photographed sites in Japan.' },
      { name: 'Mount Fuji & Hakone', city: 'Shizuoka / Kanagawa', description: 'Classic nature day-trip combo with views, lakes, hot springs, and mountain air.' },
      { name: 'Osaka Castle', city: 'Osaka', description: 'A historic landmark with park scenery, museum exhibits, and city-center access.' },
      { name: 'Arashiyama Bamboo Grove', city: 'Kyoto', description: 'A peaceful, atmospheric walking route with temples and river views nearby.' }
    ],
    travelTips: [
      'Spring and autumn are the most popular seasons for sightseeing.',
      'Use rail passes and IC cards for easy intercity and urban travel.',
      'Book major attractions early during peak cherry blossom and holiday periods.'
    ]
  },
  france: {
    title: 'France Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 90.0 },
      { year: '2020', visitors: 22.0 },
      { year: '2021', visitors: 48.0 },
      { year: '2022', visitors: 79.4 },
      { year: '2023', visitors: 89.1 },
      { year: '2024', visitors: 92.5 }
    ],
    topCityPair: 'Paris + Nice',
    attractions: [
      { name: 'Eiffel Tower', city: 'Paris', description: 'The classic skyline landmark for first-time visitors and sunset photos.' },
      { name: 'Louvre Museum', city: 'Paris', description: 'World-famous art collections, architecture, and an easy central stop.' },
      { name: 'Palace of Versailles', city: 'Versailles', description: 'Grand rooms, formal gardens, and an iconic day trip from Paris.' },
      { name: 'Mont-Saint-Michel', city: 'Normandy', description: 'A dramatic island commune with tidal scenery and historic streets.' },
      { name: 'French Riviera', city: 'Nice / Cannes', description: 'Coastal scenery, beach promenades, and relaxed Mediterranean pacing.' }
    ],
    travelTips: [
      'Book museum and attraction slots in advance for Paris peak season.',
      'Use regional trains for easy access between major cities.',
      'For a balanced itinerary, pair Paris with one coastal or countryside stop.'
    ]
  },
  italy: {
    title: 'Italy Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 64.5 },
      { year: '2020', visitors: 25.0 },
      { year: '2021', visitors: 42.1 },
      { year: '2022', visitors: 58.0 },
      { year: '2023', visitors: 61.2 },
      { year: '2024', visitors: 66.8 }
    ],
    topCityPair: 'Rome + Florence',
    attractions: [
      { name: 'Colosseum', city: 'Rome', description: 'Historic amphitheater and one of the most recognizable landmarks in the world.' },
      { name: 'Vatican Museums', city: 'Vatican City', description: 'Art, history, and major cultural collections in a compact visit.' },
      { name: 'Florence Duomo', city: 'Florence', description: 'Renaissance architecture and classic city-center sightseeing.' },
      { name: 'Venice Canals', city: 'Venice', description: 'Boat rides, bridges, and a unique city layout built for slow exploration.' },
      { name: 'Amalfi Coast', city: 'Campania', description: 'Coastal drives, cliff towns, and dramatic Mediterranean views.' }
    ],
    travelTips: [
      'Train travel is often the easiest way to connect major cities.',
      'Plan for walking and keep itineraries compact in historic centers.',
      'Spring and early autumn usually balance crowds and weather best.'
    ]
  },
  unitedstates: {
    title: 'United States Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 79.4 },
      { year: '2020', visitors: 19.3 },
      { year: '2021', visitors: 22.1 },
      { year: '2022', visitors: 50.0 },
      { year: '2023', visitors: 66.5 },
      { year: '2024', visitors: 72.8 }
    ],
    topCityPair: 'New York + Washington D.C.',
    attractions: [
      { name: 'Times Square', city: 'New York', description: 'Bright city energy, theater access, and a classic first-day stop.' },
      { name: 'Grand Canyon', city: 'Arizona', description: 'One of the most memorable natural landmarks for road trips and tours.' },
      { name: 'Statue of Liberty', city: 'New York', description: 'A landmark ferry experience with skyline and harbor views.' },
      { name: 'Yellowstone National Park', city: 'Wyoming / Montana / Idaho', description: 'Geothermal scenery, wildlife, and wide-open natural landscapes.' },
      { name: 'National Mall', city: 'Washington D.C.', description: 'Monuments, museums, and an easy walkable sightseeing core.' }
    ],
    travelTips: [
      'Domestic distances are large, so plan by region rather than by the whole country.',
      'Book national park stays early in the high season.',
      'City pairs work well when you want one urban stop and one nature stop.'
    ]
  },
  unitedkingdom: {
    title: 'United Kingdom Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 40.9 },
      { year: '2020', visitors: 11.0 },
      { year: '2021', visitors: 15.3 },
      { year: '2022', visitors: 31.0 },
      { year: '2023', visitors: 38.6 },
      { year: '2024', visitors: 41.5 }
    ],
    topCityPair: 'London + Edinburgh',
    attractions: [
      { name: 'British Museum', city: 'London', description: 'A major free museum stop with global collections and easy transit access.' },
      { name: 'Tower of London', city: 'London', description: 'Historic fortification, crown jewels, and a classic Thames-side visit.' },
      { name: 'Edinburgh Castle', city: 'Edinburgh', description: 'Hilltop views, history, and a strong city-center anchor point.' },
      { name: 'Stonehenge', city: 'Wiltshire', description: 'A famous heritage landmark often paired with a countryside day trip.' },
      { name: 'Lake District', city: 'Cumbria', description: 'Scenic lakes, walking routes, and a relaxed nature break from the cities.' }
    ],
    travelTips: [
      'Rail works well for city-to-city travel, but book ahead for better fares.',
      'London pairs naturally with one or two regional stops.',
      'Weather changes quickly, so keep flexible layers in your day bag.'
    ]
  },
  singapore: {
    title: 'Singapore Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 19.1 },
      { year: '2020', visitors: 2.7 },
      { year: '2021', visitors: 0.5 },
      { year: '2022', visitors: 6.3 },
      { year: '2023', visitors: 13.6 },
      { year: '2024', visitors: 15.4 }
    ],
    topCityPair: 'Marina Bay + Sentosa',
    attractions: [
      { name: 'Gardens by the Bay', city: 'Singapore', description: 'A signature skyline-garden experience with evening light shows.' },
      { name: 'Marina Bay Sands', city: 'Singapore', description: 'Observation deck views, shopping, and a high-end city landmark.' },
      { name: 'Sentosa Island', city: 'Singapore', description: 'Beaches, attractions, and a family-friendly day trip option.' },
      { name: 'Chinatown', city: 'Singapore', description: 'Food, culture, and compact streets that are easy to explore on foot.' },
      { name: 'Singapore Botanic Gardens', city: 'Singapore', description: 'A calm green break and a UNESCO-listed urban garden.' }
    ],
    travelTips: [
      'The city is compact, so use public transit and walkable zones to save time.',
      'Evening visits are especially good for skyline and garden lighting.',
      'Budget for attractions, but keep transport costs low with the MRT.'
    ]
  },
  unitedarabemirates: {
    title: 'UAE Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 21.0 },
      { year: '2020', visitors: 8.0 },
      { year: '2021', visitors: 11.8 },
      { year: '2022', visitors: 18.2 },
      { year: '2023', visitors: 23.7 },
      { year: '2024', visitors: 25.9 }
    ],
    topCityPair: 'Dubai + Abu Dhabi',
    attractions: [
      { name: 'Burj Khalifa', city: 'Dubai', description: 'Skyline views, city-center access, and the most famous observation deck in the UAE.' },
      { name: 'Dubai Marina', city: 'Dubai', description: 'Waterfront dining, tower views, and evening walks along the promenade.' },
      { name: 'Sheikh Zayed Grand Mosque', city: 'Abu Dhabi', description: 'A major architectural and cultural stop with a highly photogenic setting.' },
      { name: 'Louvre Abu Dhabi', city: 'Abu Dhabi', description: 'Museums and modern architecture in a quieter city experience.' },
      { name: 'Desert Safari', city: 'Dubai / Abu Dhabi', description: 'An easy add-on for dunes, evening activities, and desert scenery.' }
    ],
    travelTips: [
      'Plan outdoor sightseeing for mornings and evenings during hot months.',
      'Dubai and Abu Dhabi combine well in one trip.',
      'Book major observation decks and mosque visits ahead of time when possible.'
    ]
  },
  canada: {
    title: 'Canada Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 22.1 },
      { year: '2020', visitors: 4.2 },
      { year: '2021', visitors: 7.5 },
      { year: '2022', visitors: 15.3 },
      { year: '2023', visitors: 19.8 },
      { year: '2024', visitors: 21.6 }
    ],
    topCityPair: 'Toronto + Vancouver',
    attractions: [
      { name: 'Niagara Falls', city: 'Ontario', description: 'A world-famous natural stop for boat tours and viewing points.' },
      { name: 'CN Tower', city: 'Toronto', description: 'Skyline views, city access, and an easy first-day landmark.' },
      { name: 'Stanley Park', city: 'Vancouver', description: 'Seawall walks, greenery, and an easy city break by the water.' },
      { name: 'Old Quebec', city: 'Quebec City', description: 'Historic streets, French-Canadian atmosphere, and compact sightseeing.' },
      { name: 'Banff National Park', city: 'Alberta', description: 'Lakes, mountains, and some of the most iconic outdoor scenery in Canada.' }
    ],
    travelTips: [
      'Distances are large, so focus on one or two regions per trip.',
      'Summer and early autumn are the easiest seasons for cross-country sightseeing.',
      'City + national park combinations work well for first visits.'
    ]
  },
  australia: {
    title: 'Australia Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 9.5 },
      { year: '2020', visitors: 1.8 },
      { year: '2021', visitors: 0.7 },
      { year: '2022', visitors: 5.0 },
      { year: '2023', visitors: 7.2 },
      { year: '2024', visitors: 8.1 }
    ],
    topCityPair: 'Sydney + Melbourne',
    attractions: [
      { name: 'Sydney Opera House', city: 'Sydney', description: 'An iconic harbor landmark and one of the best-known city sights.' },
      { name: 'Great Barrier Reef', city: 'Queensland', description: 'A bucket-list marine destination for snorkeling and boat tours.' },
      { name: 'Bondi Beach', city: 'Sydney', description: 'Easy coastal scenery, walking paths, and a classic beach stop.' },
      { name: 'Great Ocean Road', city: 'Victoria', description: 'Coastal driving, lookouts, and dramatic seaside scenery.' },
      { name: 'Royal Botanic Garden', city: 'Melbourne', description: 'A calm urban green space with easy access from the city center.' }
    ],
    travelTips: [
      'Plan by state or region because the country is very large.',
      'Coastal city pairs are a strong first itinerary choice.',
      'Reserve reef and road-trip activities in advance during peak season.'
    ]
  },
  germany: {
    title: 'Germany Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 39.6 },
      { year: '2020', visitors: 12.4 },
      { year: '2021', visitors: 15.9 },
      { year: '2022', visitors: 31.4 },
      { year: '2023', visitors: 37.8 },
      { year: '2024', visitors: 40.2 }
    ],
    topCityPair: 'Berlin + Munich',
    attractions: [
      { name: 'Brandenburg Gate', city: 'Berlin', description: 'A classic capital-city landmark with easy transit access.' },
      { name: 'Museum Island', city: 'Berlin', description: 'Museums, riverside walks, and a compact culture-heavy district.' },
      { name: 'Neuschwanstein Castle', city: 'Bavaria', description: 'A famous fairy-tale castle and a popular excursion from Munich.' },
      { name: 'Cologne Cathedral', city: 'Cologne', description: 'A towering Gothic landmark close to the city center and rail hub.' },
      { name: 'Black Forest', city: 'Baden-Württemberg', description: 'Forest scenery, scenic roads, and a relaxing countryside stop.' }
    ],
    travelTips: [
      'Rail is efficient for moving between major cities.',
      'Berlin and Munich make a strong culture plus tradition pairing.',
      'Book castles and seasonal festivals early when possible.'
    ]
  },
  spain: {
    title: 'Spain Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 83.5 },
      { year: '2020', visitors: 19.0 },
      { year: '2021', visitors: 31.1 },
      { year: '2022', visitors: 71.2 },
      { year: '2023', visitors: 84.9 },
      { year: '2024', visitors: 88.0 }
    ],
    topCityPair: 'Barcelona + Madrid',
    attractions: [
      { name: 'Sagrada Família', city: 'Barcelona', description: 'Gaudí architecture, skyline views, and a must-book landmark visit.' },
      { name: 'Park Güell', city: 'Barcelona', description: 'Colorful city views and a strong day-one sightseeing stop.' },
      { name: 'Prado Museum', city: 'Madrid', description: 'A major art museum that fits neatly into a central city itinerary.' },
      { name: 'Alhambra', city: 'Granada', description: 'Historical architecture, gardens, and a standout cultural stop.' },
      { name: 'Seville Cathedral', city: 'Seville', description: 'Historic center sightseeing with a strong regional character.' }
    ],
    travelTips: [
      'Combine major cities with at least one regional stop for balance.',
      'Book top architecture and museum tickets early in peak season.',
      'Evening walks and tapas districts make the trip feel more relaxed.'
    ]
  },
  southkorea: {
    title: 'South Korea Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 17.5 },
      { year: '2020', visitors: 2.5 },
      { year: '2021', visitors: 1.0 },
      { year: '2022', visitors: 6.3 },
      { year: '2023', visitors: 12.7 },
      { year: '2024', visitors: 14.9 }
    ],
    topCityPair: 'Seoul + Busan',
    attractions: [
      { name: 'Gyeongbokgung Palace', city: 'Seoul', description: 'A classic palace stop with easy city transport and photo opportunities.' },
      { name: 'Myeongdong', city: 'Seoul', description: 'Shopping, street food, and a central base for first-time visitors.' },
      { name: 'N Seoul Tower', city: 'Seoul', description: 'City views and an easy add-on to a Seoul day or night itinerary.' },
      { name: 'Haeundae Beach', city: 'Busan', description: 'A breezy coastal district with food, hotels, and relaxed walks.' },
      { name: 'Gamcheon Culture Village', city: 'Busan', description: 'Colorful hillside streets and a popular sightseeing stop.' }
    ],
    travelTips: [
      'Seoul is a great base for your first visit, with Busan as a strong second stop.',
      'Public transit is efficient, so you can keep the itinerary compact.',
      'Spring and autumn are the easiest seasons for sightseeing comfort.'
    ]
  },
  thailand: {
    title: 'Thailand Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 39.9 },
      { year: '2020', visitors: 6.7 },
      { year: '2021', visitors: 0.4 },
      { year: '2022', visitors: 11.2 },
      { year: '2023', visitors: 28.0 },
      { year: '2024', visitors: 35.4 }
    ],
    topCityPair: 'Bangkok + Chiang Mai',
    attractions: [
      { name: 'Grand Palace', city: 'Bangkok', description: 'The most recognizable heritage stop in central Bangkok.' },
      { name: 'Wat Pho', city: 'Bangkok', description: 'Temple architecture and a very easy pairing with the Grand Palace.' },
      { name: 'Chatuchak Market', city: 'Bangkok', description: 'A big shopping and food experience for weekend travelers.' },
      { name: 'Doi Suthep', city: 'Chiang Mai', description: 'Mountain views and a strong cultural stop above the city.' },
      { name: 'Phi Phi Islands', city: 'Krabi / Phuket', description: 'Island scenery, beaches, and classic Thailand coast planning.' }
    ],
    travelTips: [
      'Mix a city stay with one island or mountain stop for the best balance.',
      'Book popular island transfers early in peak season.',
      'Bangkok works well as both arrival base and final-night base.'
    ]
  },
  india: {
    title: 'India Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 10.9 },
      { year: '2020', visitors: 2.7 },
      { year: '2021', visitors: 1.8 },
      { year: '2022', visitors: 6.1 },
      { year: '2023', visitors: 9.4 },
      { year: '2024', visitors: 11.8 }
    ],
    topCityPair: 'Delhi + Agra',
    attractions: [
      { name: 'Taj Mahal', city: 'Agra', description: 'India’s most iconic monument and a must-see for first-time visitors.' },
      { name: 'Red Fort', city: 'Delhi', description: 'A major historic landmark that pairs well with Old Delhi sightseeing.' },
      { name: 'Qutub Minar', city: 'Delhi', description: 'A UNESCO-listed monument and one of Delhi’s signature stops.' },
      { name: 'Amber Fort', city: 'Jaipur', description: 'A grand fort complex with hilltop views and classic Rajasthan architecture.' },
      { name: 'Backwaters', city: 'Kerala', description: 'Houseboat routes and relaxed water scenery for a slower itinerary.' }
    ],
    travelTips: [
      'Combine one north India triangle route with one relaxed regional stop.',
      'Use domestic flights for longer point-to-point trips.',
      'Winter and early spring are often the easiest months for sightseeing comfort.'
    ]
  },
  china: {
    title: 'China Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 65.7 },
      { year: '2020', visitors: 18.2 },
      { year: '2021', visitors: 21.0 },
      { year: '2022', visitors: 24.5 },
      { year: '2023', visitors: 42.8 },
      { year: '2024', visitors: 56.3 }
    ],
    topCityPair: 'Beijing + Shanghai',
    attractions: [
      { name: 'Great Wall of China', city: 'Beijing region', description: 'A world-famous landmark with multiple scenic access points.' },
      { name: 'Forbidden City', city: 'Beijing', description: 'The historic imperial palace complex in the heart of the capital.' },
      { name: 'Terracotta Army', city: 'Xi’an', description: 'One of the most recognizable archaeological sites in the country.' },
      { name: 'The Bund', city: 'Shanghai', description: 'Classic skyline views and riverside city walking.' },
      { name: 'Li River', city: 'Guilin', description: 'Karst scenery and a signature natural landscape route.' }
    ],
    travelTips: [
      'Plan around large distances and regional rail or domestic flight options.',
      'Beijing plus Shanghai is a classic first visit pairing.',
      'Allow extra time for major museums and historical sites.'
    ]
  },
  malaysia: {
    title: 'Malaysia Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 26.1 },
      { year: '2020', visitors: 4.3 },
      { year: '2021', visitors: 2.1 },
      { year: '2022', visitors: 10.1 },
      { year: '2023', visitors: 18.3 },
      { year: '2024', visitors: 21.0 }
    ],
    topCityPair: 'Kuala Lumpur + Penang',
    attractions: [
      { name: 'Petronas Twin Towers', city: 'Kuala Lumpur', description: 'A city skyline icon and popular first-day stop.' },
      { name: 'Batu Caves', city: 'Selangor', description: 'Temple caves and one of the most distinctive stops near Kuala Lumpur.' },
      { name: 'George Town', city: 'Penang', description: 'Street art, food culture, and historic neighborhoods.' },
      { name: 'Langkawi Sky Bridge', city: 'Langkawi', description: 'Island scenery and elevated views for a scenic break.' },
      { name: 'Mount Kinabalu', city: 'Sabah', description: 'A signature outdoor destination for adventure-focused travelers.' }
    ],
    travelTips: [
      'Pair the capital with one food or island destination.',
      'Use short domestic flights to save time across regions.',
      'Penang is especially strong if you want culture and cuisine together.'
    ]
  },
  indonesia: {
    title: 'Indonesia Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 16.1 },
      { year: '2020', visitors: 4.0 },
      { year: '2021', visitors: 1.6 },
      { year: '2022', visitors: 5.5 },
      { year: '2023', visitors: 11.7 },
      { year: '2024', visitors: 14.2 }
    ],
    topCityPair: 'Jakarta + Bali',
    attractions: [
      { name: 'Borobudur', city: 'Central Java', description: 'A monumental Buddhist temple and one of the country’s top heritage sites.' },
      { name: 'Uluwatu Temple', city: 'Bali', description: 'Clifftop views and a classic Bali sightseeing stop.' },
      { name: 'Kuta / Seminyak Beaches', city: 'Bali', description: 'Popular beach areas with dining and easy resort access.' },
      { name: 'Mount Bromo', city: 'East Java', description: 'Volcanic scenery and sunrise viewpoints that draw many travelers.' },
      { name: 'Raja Ampat', city: 'West Papua', description: 'A remote island and marine destination for nature-focused trips.' }
    ],
    travelTips: [
      'Use domestic flights for island-to-island travel.',
      'Bali is the easiest first stop, but Java adds heritage and volcano scenery.',
      'Plan extra transit time because distances between islands add up fast.'
    ]
  },
  turkey: {
    title: 'Turkey Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 51.7 },
      { year: '2020', visitors: 12.5 },
      { year: '2021', visitors: 29.1 },
      { year: '2022', visitors: 44.6 },
      { year: '2023', visitors: 49.2 },
      { year: '2024', visitors: 53.8 }
    ],
    topCityPair: 'Istanbul + Cappadocia',
    attractions: [
      { name: 'Hagia Sophia', city: 'Istanbul', description: 'A landmark that blends Byzantine and Ottoman history in one stop.' },
      { name: 'Blue Mosque', city: 'Istanbul', description: 'A classic sightseeing anchor near many of the city’s major attractions.' },
      { name: 'Topkapi Palace', city: 'Istanbul', description: 'Palace history, gardens, and a great central walking route.' },
      { name: 'Cappadocia Hot Air Balloons', city: 'Cappadocia', description: 'The region’s signature landscape and sunrise balloon scene.' },
      { name: 'Ephesus', city: 'Selçuk', description: 'An important ancient site and one of the best-known ruins in the country.' }
    ],
    travelTips: [
      'Istanbul plus one inland region is a strong first itinerary.',
      'Book balloon rides in Cappadocia well ahead of time.',
      'The mix of history and landscapes is what makes Turkey easy to plan around.'
    ]
  },
  greece: {
    title: 'Greece Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 34.0 },
      { year: '2020', visitors: 7.0 },
      { year: '2021', visitors: 15.8 },
      { year: '2022', visitors: 30.0 },
      { year: '2023', visitors: 33.5 },
      { year: '2024', visitors: 35.9 }
    ],
    topCityPair: 'Athens + Santorini',
    attractions: [
      { name: 'Acropolis', city: 'Athens', description: 'The iconic hilltop landmark and a must-see historical site.' },
      { name: 'Acropolis Museum', city: 'Athens', description: 'A modern museum that pairs naturally with the Acropolis visit.' },
      { name: 'Santorini Caldera', city: 'Santorini', description: 'Dramatic cliffside views, villages, and sunset scenery.' },
      { name: 'Meteora', city: 'Thessaly', description: 'Towering rock formations and monasteries with unforgettable views.' },
      { name: 'Delphi', city: 'Central Greece', description: 'An ancient site with strong historical appeal and mountain scenery.' }
    ],
    travelTips: [
      'Combine Athens with one island and one mainland heritage stop if possible.',
      'Ferries are part of the experience for island trips.',
      'Book sunset viewpoints and popular island stays early.'
    ]
  },
  portugal: {
    title: 'Portugal Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 27.0 },
      { year: '2020', visitors: 7.5 },
      { year: '2021', visitors: 12.1 },
      { year: '2022', visitors: 23.2 },
      { year: '2023', visitors: 26.4 },
      { year: '2024', visitors: 28.1 }
    ],
    topCityPair: 'Lisbon + Porto',
    attractions: [
      { name: 'Belém Tower', city: 'Lisbon', description: 'A riverside landmark and classic Lisbon sightseeing stop.' },
      { name: 'Jerónimos Monastery', city: 'Lisbon', description: 'Historic architecture and a strong pairing with Belém.' },
      { name: 'Alfama', city: 'Lisbon', description: 'Old streets, viewpoints, and a strong walking area.' },
      { name: 'Ribeira', city: 'Porto', description: 'Colorful riverside streets and easy dining by the water.' },
      { name: 'Sintra', city: 'Greater Lisbon', description: 'Palaces, forests, and a popular day trip from Lisbon.' }
    ],
    travelTips: [
      'Lisbon and Porto make a simple and balanced first visit pairing.',
      'Regional trains are useful for city hops and scenic travel.',
      'Plan one extra day for Sintra if you are based in Lisbon.'
    ]
  },
  netherlands: {
    title: 'Netherlands Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 20.4 },
      { year: '2020', visitors: 5.0 },
      { year: '2021', visitors: 7.2 },
      { year: '2022', visitors: 16.1 },
      { year: '2023', visitors: 19.0 },
      { year: '2024', visitors: 20.8 }
    ],
    topCityPair: 'Amsterdam + Rotterdam',
    attractions: [
      { name: 'Anne Frank House', city: 'Amsterdam', description: 'A powerful historic site in the city center.' },
      { name: 'Rijksmuseum', city: 'Amsterdam', description: 'A major art museum with easy access from central Amsterdam.' },
      { name: 'Canal Ring', city: 'Amsterdam', description: 'Classic city views and boat-friendly sightseeing.' },
      { name: 'Keukenhof', city: 'Lisse', description: 'Famous seasonal flower gardens and a popular spring stop.' },
      { name: 'Markthal', city: 'Rotterdam', description: 'Food, architecture, and an easy urban stop in Rotterdam.' }
    ],
    travelTips: [
      'Amsterdam is the easiest base for a short trip.',
      'Spring is ideal if you want tulips and garden visits.',
      'Bikes and trains make local movement simple.'
    ]
  },
  switzerland: {
    title: 'Switzerland Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 11.6 },
      { year: '2020', visitors: 3.7 },
      { year: '2021', visitors: 4.8 },
      { year: '2022', visitors: 9.6 },
      { year: '2023', visitors: 11.1 },
      { year: '2024', visitors: 11.9 }
    ],
    topCityPair: 'Zurich + Lucerne',
    attractions: [
      { name: 'Matterhorn', city: 'Zermatt', description: 'The iconic alpine peak and a signature Swiss landscape stop.' },
      { name: 'Lake Lucerne', city: 'Lucerne', description: 'Mountain-backed lake scenery with easy city access.' },
      { name: 'Jungfraujoch', city: 'Bernese Oberland', description: 'A high-altitude mountain experience and famous scenic route.' },
      { name: 'Old Town', city: 'Bern', description: 'Historic streets and a compact sightseeing area.' },
      { name: 'Rhine Falls', city: 'Schaffhausen', description: 'A dramatic waterfall visit within reach of major routes.' }
    ],
    travelTips: [
      'Switzerland is ideal for rail-based scenic travel.',
      'Plan ahead for mountain transport and weather windows.',
      'A city plus alpine pairing gives a strong first visit.'
    ]
  },
  austria: {
    title: 'Austria Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 31.5 },
      { year: '2020', visitors: 8.9 },
      { year: '2021', visitors: 11.7 },
      { year: '2022', visitors: 24.0 },
      { year: '2023', visitors: 29.1 },
      { year: '2024', visitors: 30.5 }
    ],
    topCityPair: 'Vienna + Salzburg',
    attractions: [
      { name: 'Schönbrunn Palace', city: 'Vienna', description: 'A grand palace complex with gardens and a major city landmark.' },
      { name: 'St. Stephen’s Cathedral', city: 'Vienna', description: 'A central historic landmark and easy walking stop.' },
      { name: 'Salzburg Old Town', city: 'Salzburg', description: 'Baroque streets, river views, and compact sightseeing.' },
      { name: 'Hofburg Palace', city: 'Vienna', description: 'Imperial history and a classic urban cultural stop.' },
      { name: 'Hallstatt', city: 'Salzkammergut', description: 'A picturesque lakeside village often added to scenic itineraries.' }
    ],
    travelTips: [
      'Vienna and Salzburg pair well for a short cultural trip.',
      'Use trains for comfortable intercity movement.',
      'Add one alpine or lakeside stop for extra variety.'
    ]
  },
  egypt: {
    title: 'Egypt Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 13.0 },
      { year: '2020', visitors: 3.8 },
      { year: '2021', visitors: 4.9 },
      { year: '2022', visitors: 11.7 },
      { year: '2023', visitors: 14.5 },
      { year: '2024', visitors: 16.0 }
    ],
    topCityPair: 'Cairo + Luxor',
    attractions: [
      { name: 'Pyramids of Giza', city: 'Giza', description: 'Egypt’s signature landmark and a must-see for most visitors.' },
      { name: 'Egyptian Museum', city: 'Cairo', description: 'A major stop for ancient history and artifacts.' },
      { name: 'Khan el-Khalili', city: 'Cairo', description: 'A famous market area with food, shopping, and atmosphere.' },
      { name: 'Valley of the Kings', city: 'Luxor', description: 'Ancient tombs and one of the most important heritage sites in Egypt.' },
      { name: 'Nile Cruise', city: 'Luxor / Aswan', description: 'A classic route that connects multiple historic stops.' }
    ],
    travelTips: [
      'Cairo plus Luxor gives a strong first historic itinerary.',
      'Plan early start times to beat heat and crowds.',
      'A river cruise can simplify travel between major heritage sites.'
    ]
  },
  morocco: {
    title: 'Morocco Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 13.0 },
      { year: '2020', visitors: 3.9 },
      { year: '2021', visitors: 5.5 },
      { year: '2022', visitors: 11.0 },
      { year: '2023', visitors: 13.1 },
      { year: '2024', visitors: 14.0 }
    ],
    topCityPair: 'Marrakech + Fes',
    attractions: [
      { name: 'Jemaa el-Fnaa', city: 'Marrakech', description: 'A lively square and a classic gateway into the city’s atmosphere.' },
      { name: 'Majorelle Garden', city: 'Marrakech', description: 'A colorful garden stop that balances the busy medina.' },
      { name: 'Fes el-Bali', city: 'Fes', description: 'Historic streets and a major old-city experience.' },
      { name: 'Chefchaouen', city: 'Rif Mountains', description: 'Blue-painted streets and a highly photogenic mountain town.' },
      { name: 'Sahara Desert', city: 'Merzouga', description: 'Dunes, overnight camps, and a memorable desert add-on.' }
    ],
    travelTips: [
      'Pair one imperial city with one mountain or desert stop.',
      'Medina areas are best explored slowly and on foot.',
      'Book desert experiences in advance if you want a camp stay.'
    ]
  },
  newzealand: {
    title: 'New Zealand Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 3.9 },
      { year: '2020', visitors: 0.8 },
      { year: '2021', visitors: 0.2 },
      { year: '2022', visitors: 1.6 },
      { year: '2023', visitors: 2.8 },
      { year: '2024', visitors: 3.4 }
    ],
    topCityPair: 'Auckland + Queenstown',
    attractions: [
      { name: 'Sky Tower', city: 'Auckland', description: 'A skyline landmark and easy city center viewpoint.' },
      { name: 'Waiheke Island', city: 'Auckland region', description: 'Wine, beaches, and a quick escape from the city.' },
      { name: 'Milford Sound', city: 'Fiordland', description: 'One of the country’s most dramatic natural landscapes.' },
      { name: 'Hobbiton', city: 'Matamata', description: 'A popular film-location stop and easy day-trip addition.' },
      { name: 'Queenstown', city: 'Otago', description: 'Adventure sports, lakes, and a scenic base for the South Island.' }
    ],
    travelTips: [
      'Build routes by island because the country is spread out.',
      'Queenstown is ideal if you want scenery and active days.',
      'Reserve scenic cruises and adventure activities early.'
    ]
  },
  brazil: {
    title: 'Brazil Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 6.4 },
      { year: '2020', visitors: 2.1 },
      { year: '2021', visitors: 2.6 },
      { year: '2022', visitors: 5.6 },
      { year: '2023', visitors: 6.0 },
      { year: '2024', visitors: 6.7 }
    ],
    topCityPair: 'Rio de Janeiro + São Paulo',
    attractions: [
      { name: 'Christ the Redeemer', city: 'Rio de Janeiro', description: 'Brazil’s most recognizable landmark and a classic skyline stop.' },
      { name: 'Sugarloaf Mountain', city: 'Rio de Janeiro', description: 'Cable car views and a famous city panorama.' },
      { name: 'Iguaçu Falls', city: 'Paraná', description: 'A massive natural landmark and one of the country’s top sights.' },
      { name: 'Copacabana', city: 'Rio de Janeiro', description: 'A famous beach district with easy city access.' },
      { name: 'Ibirapuera Park', city: 'São Paulo', description: 'A major urban park and a good city break between museums.' }
    ],
    travelTips: [
      'Combine one beach city with one inland nature stop if your schedule allows.',
      'Book major attractions early during festival and holiday periods.',
      'Domestic flights are useful for long-distance travel within the country.'
    ]
  },
  mexico: {
    title: 'Mexico Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 45.0 },
      { year: '2020', visitors: 20.4 },
      { year: '2021', visitors: 31.7 },
      { year: '2022', visitors: 38.9 },
      { year: '2023', visitors: 42.0 },
      { year: '2024', visitors: 44.6 }
    ],
    topCityPair: 'Mexico City + Cancún',
    attractions: [
      { name: 'Chichén Itzá', city: 'Yucatán', description: 'A world-famous Mayan site and essential heritage stop.' },
      { name: 'Zócalo', city: 'Mexico City', description: 'A central square surrounded by major historic buildings.' },
      { name: 'Frida Kahlo Museum', city: 'Mexico City', description: 'A popular cultural stop in the Coyoacán district.' },
      { name: 'Teotihuacan', city: 'State of Mexico', description: 'Iconic pyramids and one of the most visited archaeological sites.' },
      { name: 'Tulum Ruins', city: 'Quintana Roo', description: 'Coastal ruins paired with beach and resort travel.' }
    ],
    travelTips: [
      'Mix one heritage city with one beach region for a balanced trip.',
      'Book archaeological site visits early when possible.',
      'Use short flights or overnight buses for longer regional hops.'
    ]
  },
  argentina: {
    title: 'Argentina Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 7.3 },
      { year: '2020', visitors: 2.0 },
      { year: '2021', visitors: 2.4 },
      { year: '2022', visitors: 5.8 },
      { year: '2023', visitors: 6.9 },
      { year: '2024', visitors: 7.5 }
    ],
    topCityPair: 'Buenos Aires + Iguazú',
    attractions: [
      { name: 'Obelisco', city: 'Buenos Aires', description: 'A central city landmark and easy first-day reference point.' },
      { name: 'La Boca', city: 'Buenos Aires', description: 'Colorful streets, art, and one of the city’s best-known districts.' },
      { name: 'Tango shows', city: 'Buenos Aires', description: 'A cultural evening activity that fits the city’s identity.' },
      { name: 'Iguazú Falls', city: 'Misiones', description: 'One of South America’s biggest natural draws.' },
      { name: 'Bariloche', city: 'Patagonia', description: 'Lakes, mountains, and a scenic outdoor destination.' }
    ],
    travelTips: [
      'Buenos Aires plus one nature region is a strong first visit plan.',
      'Domestic flights are often worth it because distances are long.',
      'Weather can vary a lot, so pack by region.'
    ]
  },
  peru: {
    title: 'Peru Travel Analytics',
    note: 'Illustrative yearly international visitor trend for planning and comparison.',
    yearlyVisitors: [
      { year: '2019', visitors: 4.4 },
      { year: '2020', visitors: 1.2 },
      { year: '2021', visitors: 1.6 },
      { year: '2022', visitors: 3.5 },
      { year: '2023', visitors: 4.1 },
      { year: '2024', visitors: 4.5 }
    ],
    topCityPair: 'Lima + Cusco',
    attractions: [
      { name: 'Machu Picchu', city: 'Cusco region', description: 'The country’s signature landmark and a major bucket-list site.' },
      { name: 'Sacred Valley', city: 'Cusco region', description: 'A scenic and historic route often paired with Machu Picchu.' },
      { name: 'Historic Centre', city: 'Lima', description: 'Central colonial architecture and a strong city base.' },
      { name: 'Sacsayhuamán', city: 'Cusco', description: 'An important Inca site close to the city.' },
      { name: 'Lake Titicaca', city: 'Puno', description: 'A high-altitude lake region with cultural and scenic value.' }
    ],
    travelTips: [
      'Build extra days into Cusco because altitude affects pacing.',
      'Use a city plus highland route for the classic first itinerary.',
      'Book Machu Picchu access and trains ahead of time.'
    ]
  }
};

export function normalizeCountryKey(countryName = '') {
  return countryName.toLowerCase().replace(/[^a-z]/g, '');
}

export function getCountryInsight(countryName = '') {
  const normalized = normalizeCountryKey(countryName);
  const aliases = {
    usa: 'unitedstates',
    us: 'unitedstates',
    uk: 'unitedkingdom',
    uks: 'unitedkingdom',
    uae: 'unitedarabemirates',
    emirates: 'unitedarabemirates',
    france: 'france',
    japan: 'japan',
    italy: 'italy',
    india: 'india',
    china: 'china',
    singapore: 'singapore',
    canada: 'canada',
    australia: 'australia',
    germany: 'germany',
    spain: 'spain',
    southkorea: 'southkorea',
    korea: 'southkorea',
    thailand: 'thailand',
    malaysia: 'malaysia',
    indonesia: 'indonesia',
    turkey: 'turkey',
    greece: 'greece',
    portugal: 'portugal',
    netherlands: 'netherlands',
    switzerland: 'switzerland',
    austria: 'austria',
    egypt: 'egypt',
    morocco: 'morocco',
    newzealand: 'newzealand',
    brazil: 'brazil',
    mexico: 'mexico',
    argentina: 'argentina',
    peru: 'peru'
  };

  const resolvedKey = aliases[normalized] ?? normalized;
  return countryInsights[resolvedKey] ?? buildGeneratedInsight(countryName);
}

function hashText(text = '') {
  return Array.from(text).reduce((value, character) => ((value << 5) - value + character.charCodeAt(0)) | 0, 0);
}

function buildSeries(seed, base, variance) {
  const value = Math.abs(seed % variance) / 10;
  return base + value;
}

function buildGeneratedInsight(countryName = '') {
  const safeName = countryName.trim() || 'This country';
  const normalized = safeName.replace(/\s+/g, ' ');
  const hash = Math.abs(hashText(normalized));
  const baseYear = 2019;
  const trendBase = 10 + (hash % 30);
  const yearlyVisitors = Array.from({ length: 6 }, (_, index) => ({
    year: String(baseYear + index),
    visitors: Number((trendBase + index * 3 + ((hash >> index) % 5)).toFixed(1))
  }));
  const peakYear = yearlyVisitors[yearlyVisitors.length - 1];
  const firstWord = normalized.split(' ')[0];

  return {
    title: `${normalized} Travel Analytics`,
    note: 'Generated analytics based on common travel patterns for the searched country.',
    yearlyVisitors,
    topCityPair: 'Capital + Scenic City',
    attractions: [
      { name: `${normalized} National Museum`, city: 'Capital City', description: `A strong starting point for understanding ${normalized} culture and history.` },
      { name: `${normalized} Old Town`, city: 'Historic District', description: `Walkable streets, local food, and a classic first-time visitor area.` },
      { name: `${normalized} Heritage Quarter`, city: 'Heritage Hub', description: `An easy sightseeing stop with architecture and local atmosphere.` },
      { name: `${normalized} Waterfront`, city: 'Coastal City', description: `A relaxing scenic area that works well for photos and evening walks.` },
      { name: `${normalized} Landmark`, city: 'Major City', description: `A major attraction that is usually worth adding to a first itinerary.` }
    ],
    travelTips: [
      `Start with ${safeName}'s capital region, then add one scenic stop if time allows.`,
      `Search for regional rail or domestic flight options to reduce transit time in ${safeName}.`,
      `For a balanced trip, combine city sightseeing with one food or nature-focused day.`
    ],
    peakYear,
    fallback: true,
    countryWord: firstWord
  };
}
