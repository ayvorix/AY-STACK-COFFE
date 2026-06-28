import { CoffeeItem, SubscriptionTier, BrewStep, FarmLocation } from './types';

// Import local coffee images
import espressoImg from '../assets/images/coffee/espresso.webp';
import americanoImg from '../assets/images/coffee/americano.webp';
import cappuccinoImg from '../assets/images/coffee/cappuccino.webp';
import caramelLatteImg from '../assets/images/coffee/caramel-latte.webp';
import coldBrewImg from '../assets/images/coffee/cold-brew.webp';
import flatWhiteImg from '../assets/images/coffee/flat-white.webp';
import frenchPressImg from '../assets/images/coffee/french-press.webp';
import icedLatteImg from '../assets/images/coffee/iced-latte.webp';
import irishCoffeeImg from '../assets/images/coffee/irish-coffee.webp';
import macchiatoImg from '../assets/images/coffee/macchiato.webp';
import mochaImg from '../assets/images/coffee/mocha.webp';
import nitroColdBrewImg from '../assets/images/coffee/nitro-cold-brew.webp';
import pourOverImg from '../assets/images/coffee/pour-over.webp';
import velvetMidnightImg from '../assets/images/coffee/velvet-midnight.webp';
import yirgacheffeImg from '../assets/images/coffee/yirgacheffe.webp';
import affogatoImg from '../assets/images/coffee/affogato.webp';

// Import local gallery images
import gallery1 from '../assets/images/gallery/gallery-1.webp';
import gallery2 from '../assets/images/gallery/gallery-2.webp';
import gallery3 from '../assets/images/gallery/gallery-3.webp';
import gallery4 from '../assets/images/gallery/gallery-4.webp';
import gallery5 from '../assets/images/gallery/gallery-5.webp';
import gallery6 from '../assets/images/gallery/gallery-6.webp';

export const COFFEE_ITEMS: CoffeeItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    origin: "Brazil",
    roast: "Dark",
    notes: "Cocoa, Caramel",
    price: 18.50,
    strength: "90%",
    desc: "The pure essence of coffee. Intense and aromatic, pulled with precision to deliver a rich, syrupy hazelnut crema.",
    image: espressoImg
  },
  {
    id: "americano",
    name: "Americano",
    origin: "Colombia",
    roast: "Medium",
    notes: "Nutty, Clean",
    price: 16.50,
    strength: "70%",
    desc: "Diluted with heated artisan spring water, retaining the full, complex range and depth of our single-origin espresso.",
    image: americanoImg
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    origin: "Blend",
    roast: "Medium",
    notes: "Creamy, Balanced",
    price: 19.00,
    strength: "60%",
    desc: "A harmonic triad of bold house-blend espresso, rich steamed milk, and a luxurious cloud of velvet microfoam.",
    image: cappuccinoImg
  },
  {
    id: "latte",
    name: "Latte",
    origin: "Ethiopia",
    roast: "Light",
    notes: "Sweet, Silky",
    price: 20.00,
    strength: "50%",
    desc: "Gentle and milk-forward with a delicate double-shot of floral Ethiopian espresso, finished with premium microfoam art.",
    image: cappuccinoImg // Fallback for broken/404 remote image
  },
  {
    id: "flat-white",
    name: "Flat White",
    origin: "Vietnam",
    roast: "Medium-Dark",
    notes: "Bold, Smooth",
    price: 19.50,
    strength: "75%",
    desc: "A velvety, rich texture of steamed milk folded meticulously over a double ristretto shot for a pure, robust profile.",
    image: flatWhiteImg
  },
  {
    id: "mocha",
    name: "Mocha",
    origin: "Guatemala",
    roast: "Dark",
    notes: "Dark Chocolate",
    price: 21.00,
    strength: "65%",
    desc: "A decadent fusion of single-origin cocoa, house espresso, and smooth milk, dusted with organic cocoa powder.",
    image: mochaImg
  },
  {
    id: "macchiato",
    name: "Macchiato",
    origin: "Kenya",
    roast: "Light",
    notes: "Bright, Zesty",
    price: 17.00,
    strength: "85%",
    desc: "A classic double espresso, gently marked with a delicate dollop of warm, textured milk foam to soften the bite.",
    image: macchiatoImg
  },
  {
    id: "affogato",
    name: "Affogato",
    origin: "Italy",
    roast: "Dark",
    notes: "Vanilla, Intense",
    price: 22.50,
    strength: "80%",
    desc: "A double-shot of intense dark roast espresso poured slowly over a scoop of house-made organic vanilla bean gelato.",
    image: affogatoImg
  },
  {
    id: "irish-coffee",
    name: "Irish Coffee",
    origin: "Sumatra",
    roast: "Dark",
    notes: "Spicy, Oak",
    price: 24.00,
    strength: "65%",
    desc: "Warming organic dark roast coffee sweetened with brown sugar, a splash of premium non-alcoholic oak malt, and cold cream.",
    image: irishCoffeeImg
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    origin: "Costa Rica",
    roast: "Medium",
    notes: "Smooth, Mellow",
    price: 19.00,
    strength: "95%",
    desc: "Steeped slowly in double-filtered cold water for 18 hours to release all fruit profiles with ultra-low natural acidity.",
    image: coldBrewImg
  },
  {
    id: "nitro-cold-brew",
    name: "Nitro Cold Brew",
    origin: "Peru",
    roast: "Medium",
    notes: "Creamy, Stout-like",
    price: 21.50,
    strength: "98%",
    desc: "Infused with pure nitrogen gas, pouring with a creamy cascading waterfall head and a naturally sweet, stout-like mouthfeel.",
    image: nitroColdBrewImg
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    origin: "Rwanda",
    roast: "Light",
    notes: "Fruit-forward, Fresh",
    price: 19.00,
    strength: "45%",
    desc: "Chilled single-origin Rwandan espresso combined with ice-cold premium milk and poured slowly over solid cubes.",
    image: icedLatteImg
  },
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    origin: "Mexico",
    roast: "Medium",
    notes: "Burnt Sugar, Salt",
    price: 20.50,
    strength: "50%",
    desc: "Our signature double espresso and textured milk, folded with house-cooked salted caramel reduction.",
    image: caramelLatteImg
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Latte",
    origin: "Madagascar",
    roast: "Light",
    notes: "Floral Vanilla",
    price: 20.50,
    strength: "50%",
    desc: "Infused with organic Madagascar bourbon vanilla beans, combined with light roast espresso and textured milk.",
    image: caramelLatteImg // Fallback for broken/404 remote image
  },
  {
    id: "hazelnut-latte",
    name: "Hazelnut Latte",
    origin: "Turkey",
    roast: "Medium",
    notes: "Toasted Nut",
    price: 20.50,
    strength: "50%",
    desc: "Steamed milk and balanced espresso combined with roasted Anatolian hazelnut syrup for a rich, comforting profile.",
    image: caramelLatteImg // Fallback for broken/404 remote image
  },
  {
    id: "turkish-coffee",
    name: "Turkish Coffee",
    origin: "Yemen",
    roast: "Extra Dark",
    notes: "Cardamom, Spice",
    price: 18.00,
    strength: "100%",
    desc: "Finely ground heirloom beans cooked slowly in a traditional copper cezve, left unfiltered with crushed green cardamom.",
    image: espressoImg // Fallback for broken/404 remote image
  },
  {
    id: "french-press",
    name: "French Press",
    origin: "India",
    roast: "Dark",
    notes: "Earthy, Heavy",
    price: 17.50,
    strength: "80%",
    desc: "Full-immersion brewing method allowing natural oils and rich coffee sediments to deliver an incredibly dense, heavy-bodied cup.",
    image: frenchPressImg
  },
  {
    id: "pour-over",
    name: "Pour Over",
    origin: "Panama",
    roast: "Light",
    notes: "Tea-like, Berry",
    price: 23.00,
    strength: "40%",
    desc: "Hand-poured filter extraction highlighting the absolute cleanest representation of acidity, floral top-notes, and berries.",
    image: pourOverImg
  }
];

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: "starter",
    name: "The Starter",
    subtitle: "Perfect for your daily ritual.",
    price: 35,
    frequency: "month",
    features: [
      "2 bags of signature blends",
      "Monthly masterclass brewing tips",
      "Free carbon-neutral shipping",
      "Pause or cancel anytime"
    ]
  },
  {
    id: "premium",
    name: "The Premium",
    subtitle: "For the true connoisseur.",
    price: 65,
    frequency: "month",
    features: [
      "3 bags including 1 exclusive micro-lot",
      "Access to secret seasonal releases",
      "Priority customer concierge support",
      "Complimentary tasting spoon"
    ],
    isPopular: true
  },
  {
    id: "reserve",
    name: "The Reserve",
    subtitle: "Exclusive high-altitude rarity.",
    price: 110,
    frequency: "month",
    features: [
      "4 bags of competition-grade lots",
      "Hand-numbered custom roast cards",
      "Exclusive annual farm visit invitation",
      "Direct chat with master roaster"
    ]
  }
];

export const BREW_STEPS: BrewStep[] = [
  {
    step: 1,
    title: "Harvest",
    description: "Meticulously hand-picked at peak ripeness to optimize natural sugars and preserve clean processing characteristics."
  },
  {
    step: 2,
    title: "Roast",
    description: "Air-cooled in small batches, applying controlled heat to unlock optimal Maillard caramelization and aromatics."
  },
  {
    step: 3,
    title: "Grind",
    description: "Burr grind tailored precisely to the micron, ensuring perfectly uniform extraction surface area."
  },
  {
    step: 4,
    title: "Brew",
    description: "Steeped or pulled at 94°C using mineral-balanced spring water for pristine chemical extraction."
  },
  {
    step: 5,
    title: "Serve",
    description: "Presented beautifully in thick, pre-warmed handcrafted ceramic cups to achieve ideal thermal stability."
  }
];

export const FARM_LOCATIONS: FarmLocation[] = [
  {
    name: "Ethiopia, Guji",
    altitude: "2100m Altitude",
    process: "Natural Process",
    variety: "Heirloom Arabica",
    coordinates: { x: 58, y: 55 }
  },
  {
    name: "Colombia, Huila",
    altitude: "1850m Altitude",
    process: "Washed Process",
    variety: "Caturra Bean",
    coordinates: { x: 30, y: 58 }
  },
  {
    name: "Brazil, Cerrado",
    altitude: "1100m Altitude",
    process: "Pulped Natural",
    variety: "Yellow Bourbon",
    coordinates: { x: 35, y: 68 }
  },
  {
    name: "Vietnam, Da Lat",
    altitude: "1500m Altitude",
    process: "Full Honey",
    variety: "Fine Robusta",
    coordinates: { x: 74, y: 56 }
  }
];

export const GALLERY_IMAGES = [
  {
    url: gallery1,
    desc: "A barista steam-cleaning an espresso wand under sharp lighting."
  },
  {
    url: gallery2,
    desc: "Morning espresso paired with a delicious fresh pastry on a stone table."
  },
  {
    url: gallery3,
    desc: "Fresh red coffee cherries ripening on branches in a sunny orchard."
  },
  {
    url: gallery4,
    desc: "Handcrafted interior of our premium NY flagship AY Stack lounge."
  },
  {
    url: gallery5,
    desc: "A copper coffee roaster drum spinning at golden hour."
  },
  {
    url: gallery6,
    desc: "Sipping slow-roasted AY Stack coffee from a minimalist cream mug."
  }
];
