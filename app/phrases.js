// Everyday spoken Kannada for people new to Bengaluru.
// kn = Kannada script, tr = easy romanised reading, en = meaning.
// Spoken (colloquial) forms are used on purpose, the way people talk on the street.
// Needs a native-speaker review before wider use (see README).

export const TOPICS = [
  { id: 'basics', name: 'First words', icon: '👋', blurb: 'Hello, thank you, yes, no.' },
  { id: 'auto', name: 'Auto ride', icon: '🛺', blurb: 'Directions, meter, fare.' },
  { id: 'shop', name: 'Shop and market', icon: '🛒', blurb: 'Prices, quantity, UPI.' },
  { id: 'home', name: 'Landlord and home', icon: '🏠', blurb: 'Rent, water, power.' },
  { id: 'food', name: 'Darshini and food', icon: '☕', blurb: 'Order, spice level, bill.' },
  { id: 'people', name: 'Neighbours and office', icon: '🤝', blurb: 'Small talk that opens doors.' }
];

export const PHRASES = [
  { id: 'b1', topic: 'basics', kn: 'ನಮಸ್ಕಾರ', tr: 'namaskaara', en: 'Hello' },
  { id: 'b2', topic: 'basics', kn: 'ಧನ್ಯವಾದ', tr: 'dhanyavaada', en: 'Thank you' },
  { id: 'b3', topic: 'basics', kn: 'ಹೌದು', tr: 'haudu', en: 'Yes' },
  { id: 'b4', topic: 'basics', kn: 'ಇಲ್ಲ', tr: 'illa', en: 'No / There isn\'t' },
  { id: 'b5', topic: 'basics', kn: 'ಸ್ವಲ್ಪ ಕನ್ನಡ ಬರುತ್ತೆ', tr: 'swalpa kannada barutte', en: 'I know a little Kannada' },
  { id: 'b6', topic: 'basics', kn: 'ನಿಧಾನವಾಗಿ ಹೇಳಿ', tr: 'nidhaanavaagi heli', en: 'Please say it slowly' },
  { id: 'b7', topic: 'basics', kn: 'ಗೊತ್ತಿಲ್ಲ', tr: 'gottilla', en: 'I don\'t know' },
  { id: 'b8', topic: 'basics', kn: 'ಬೇಕು', tr: 'beku', en: 'I want / I need' },
  { id: 'b9', topic: 'basics', kn: 'ಬೇಡ', tr: 'beda', en: 'I don\'t want' },

  { id: 'a1', topic: 'auto', kn: 'ಮೀಟರ್ ಹಾಕಿ', tr: 'meter haaki', en: 'Please put the meter on' },
  { id: 'a2', topic: 'auto', kn: 'ನೇರವಾಗಿ ಹೋಗಿ', tr: 'neravaagi hogi', en: 'Go straight' },
  { id: 'a3', topic: 'auto', kn: 'ಎಡಕ್ಕೆ ತಿರುಗಿ', tr: 'edakke tirugi', en: 'Turn left' },
  { id: 'a4', topic: 'auto', kn: 'ಬಲಕ್ಕೆ ತಿರುಗಿ', tr: 'balakke tirugi', en: 'Turn right' },
  { id: 'a5', topic: 'auto', kn: 'ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ', tr: 'illi nillisi', en: 'Stop here' },
  { id: 'a6', topic: 'auto', kn: 'ಎಷ್ಟು ಆಯ್ತು?', tr: 'eshtu aaytu?', en: 'How much did it come to?' },
  { id: 'a7', topic: 'auto', kn: 'ಜಾಸ್ತಿ ಆಯ್ತು', tr: 'jaasti aaytu', en: 'That\'s too much' },
  { id: 'a8', topic: 'auto', kn: 'ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?', tr: 'ellige hogabeku?', en: 'Where do you want to go?' },

  { id: 's1', topic: 'shop', kn: 'ಇದು ಎಷ್ಟು?', tr: 'idu eshtu?', en: 'How much is this?' },
  { id: 's2', topic: 'shop', kn: 'ಒಂದು ಕೆಜಿ ಕೊಡಿ', tr: 'ondu keji kodi', en: 'Give me one kilo' },
  { id: 's3', topic: 'shop', kn: 'ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಿ', tr: 'swalpa kadime maadi', en: 'Reduce the price a little' },
  { id: 's4', topic: 'shop', kn: 'ಚಿಲ್ಲರೆ ಇದೆಯಾ?', tr: 'chillare ideyaa?', en: 'Do you have change?' },
  { id: 's5', topic: 'shop', kn: 'ಯುಪಿಐ ಆಗುತ್ತಾ?', tr: 'UPI aaguttaa?', en: 'Can I pay by UPI?' },
  { id: 's6', topic: 'shop', kn: 'ಬೇರೆ ಏನಾದ್ರೂ ಬೇಕಾ?', tr: 'bere enaadru bekaa?', en: 'Do you need anything else?' },

  { id: 'h1', topic: 'home', kn: 'ಬಾಡಿಗೆ ಎಷ್ಟು?', tr: 'baadige eshtu?', en: 'How much is the rent?' },
  { id: 'h2', topic: 'home', kn: 'ಅಡ್ವಾನ್ಸ್ ಎಷ್ಟು?', tr: 'advance eshtu?', en: 'How much is the deposit?' },
  { id: 'h3', topic: 'home', kn: 'ನೀರು ಬರ್ತಿಲ್ಲ', tr: 'neeru bartilla', en: 'Water isn\'t coming' },
  { id: 'h4', topic: 'home', kn: 'ಕರೆಂಟ್ ಹೋಗಿದೆ', tr: 'current hogide', en: 'The power is out' },
  { id: 'h5', topic: 'home', kn: 'ನಾಳೆ ಬನ್ನಿ', tr: 'naale banni', en: 'Please come tomorrow' },

  { id: 'f1', topic: 'food', kn: 'ಒಂದು ಕಾಫಿ ಕೊಡಿ', tr: 'ondu kaafi kodi', en: 'One coffee, please' },
  { id: 'f2', topic: 'food', kn: 'ಖಾರ ಕಡಿಮೆ', tr: 'khaara kadime', en: 'Less spicy' },
  { id: 'f3', topic: 'food', kn: 'ನೀರು ಕೊಡಿ', tr: 'neeru kodi', en: 'Water, please' },
  { id: 'f4', topic: 'food', kn: 'ಬಿಲ್ ಕೊಡಿ', tr: 'bill kodi', en: 'The bill, please' },
  { id: 'f5', topic: 'food', kn: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ', tr: 'tumba chennaagide', en: 'It\'s very good' },

  { id: 'p1', topic: 'people', kn: 'ಹೇಗಿದ್ದೀರಾ?', tr: 'hegiddeeraa?', en: 'How are you?' },
  { id: 'p2', topic: 'people', kn: 'ಚೆನ್ನಾಗಿದ್ದೀನಿ', tr: 'chennaagiddeeni', en: 'I\'m fine' },
  { id: 'p3', topic: 'people', kn: 'ನಿಮ್ಮ ಹೆಸರು ಏನು?', tr: 'nimma hesaru enu?', en: 'What is your name?' },
  { id: 'p4', topic: 'people', kn: 'ಊಟ ಆಯ್ತಾ?', tr: 'oota aaytaa?', en: 'Have you eaten? (a friendly greeting)' },
  { id: 'p5', topic: 'people', kn: 'ಮತ್ತೆ ಸಿಗೋಣ', tr: 'matte sigona', en: 'See you again' }
];

// Role-play: the other person speaks, the learner picks the reply that fits.
// `reply` is the id of the right phrase; wrong options come from the engine.
export const SCENES = [
  {
    id: 'auto-ride', topic: 'auto', title: 'Getting an auto to MG Road',
    turns: [
      { them: 'a8', hint: 'The driver asks where you are going.', reply: 'a1', say: 'MG Road. Ask the driver to put the meter on.' },
      { them: null, hint: 'The auto starts moving. At the junction, you need to go left.', reply: 'a3' },
      { them: null, hint: 'You have reached. Ask the driver to stop.', reply: 'a5' },
      { them: null, hint: 'Ask how much it came to.', reply: 'a6' },
      { them: null, hint: 'Say thank you as you pay.', reply: 'b2' }
    ]
  },
  {
    id: 'veg-market', topic: 'shop', title: 'Buying tomatoes at the market',
    turns: [
      { them: null, hint: 'Greet the vendor.', reply: 'b1' },
      { them: null, hint: 'Point at the tomatoes and ask the price.', reply: 's1' },
      { them: null, hint: 'It feels high. Ask for a small discount.', reply: 's3' },
      { them: 's6', hint: 'The vendor asks if you need anything else. Say you don\'t want anything.', reply: 'b9', avoid: ['b4'] },
      { them: null, hint: 'Ask if UPI works.', reply: 's5' }
    ]
  },
  {
    id: 'landlord', topic: 'home', title: 'Calling the landlord',
    turns: [
      { them: 'p1', hint: 'The landlord asks how you are.', reply: 'p2' },
      { them: null, hint: 'Tell the landlord the water is not coming.', reply: 'h3' },
      { them: 'h5', hint: 'The landlord says the plumber will come tomorrow. Say thanks.', reply: 'b2' }
    ]
  },
  {
    id: 'darshini', topic: 'food', title: 'Breakfast at a darshini',
    turns: [
      { them: null, hint: 'Order one coffee.', reply: 'f1' },
      { them: null, hint: 'Ask for your food to be less spicy.', reply: 'f2' },
      { them: null, hint: 'Tell them the food is very good.', reply: 'f5' },
      { them: null, hint: 'Ask for the bill.', reply: 'f4' }
    ]
  }
];

export const phraseById = new Map(PHRASES.map((p) => [p.id, p]));
