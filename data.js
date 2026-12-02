const LAST_UPDATED = "December 2026 (Latest NBS Releases)";

const COMMODITIES = [
  {
    id: "petrol",
    name: "Petrol (PMS)",
    unit: "1 Litre",
    category: "Energy & Fuel",
    beforePrice: 238.11,
    afterPrice: 1596.25,
    source: "NBS PMS Price Watch (May 2023 vs. May 2026)",
    notes: "National average retail price per litre across all 36 states and FCT."
  },
  {
    id: "diesel",
    name: "Diesel (AGO)",
    unit: "1 Litre",
    category: "Energy & Fuel",
    beforePrice: 844.28,
    afterPrice: 3277.47,
    source: "NBS AGO Price Watch (May 2023 vs. May 2026)",
    notes: "National average retail price paid by consumers per litre."
  },
  {
    id: "cooking-gas",
    name: "Cooking Gas (LPG)",
    unit: "12.5kg Refill",
    category: "Energy & Fuel",
    beforePrice: 9537.89,
    afterPrice: 22382.20,
    source: "NBS LPG Price Watch (May 2023 vs. April 2026)",
    notes: "National average retail refill cost for a standard 12.5kg cylinder."
  },
  {
    id: "local-rice",
    name: "Local Rice (Loose)",
    unit: "1 kg",
    category: "Food & Groceries",
    beforePrice: 555.18,
    afterPrice: 1905.43,
    source: "NBS Selected Food Price Watch (May 2023 vs. May 2026)",
    notes: "National average retail price per kilogram of loose short-grain local rice."
  },
  {
    id: "beef-boneless",
    name: "Beef (Boneless)",
    unit: "1 kg",
    category: "Food & Groceries",
    beforePrice: 2520.52,
    afterPrice: 7171.00,
    source: "NBS Selected Food Price Watch (May 2023 vs. May 2026)",
    notes: "National average retail price per kilogram."
  },
  {
    id: "tomato",
    name: "Tomato (Fresh)",
    unit: "1 kg",
    category: "Food & Groceries",
    beforePrice: 498.34,
    afterPrice: 1561.00,
    source: "NBS Selected Food Price Watch (May 2023 vs. May 2026)",
    notes: "National average retail price per kilogram (subject to seasonal harvest swings)."
  },
  {
    id: "onion-bulb",
    name: "Onion Bulb",
    unit: "1 kg",
    category: "Food & Groceries",
    beforePrice: 453.86,
    afterPrice: 1180.00,
    source: "NBS Selected Food Price Watch (May 2023 vs. May 2026)",
    notes: "National average retail price per kilogram."
  },
  {
    id: "electricity-band-a",
    name: "Electricity (Band A)",
    unit: "1 kWh",
    category: "Utilities & Power",
    beforePrice: 68.00,
    afterPrice: 209.50,
    source: "NERC Multi-Year Tariff Order (MYTO)",
    notes: "Applies to Band A feeders receiving 20+ hours of daily supply."
  },
  {
    id: "usd-ngn",
    name: "US Dollar (Official Rate)",
    unit: "$1 USD",
    category: "Currency & Finance",
    beforePrice: 465.00,
    afterPrice: 1370.64,
    source: "CBN I&E Window (May 2023) vs. CBN NFEM Rate",
    isLiveApi: true,
    notes: "Official window rate prior to the June 2023 FX unification."
  },
  // --- TUBERS, GRAINS & STAPLES ---
  {
    id: "yam-tuber",
    name: "Puna Yam",
    unit: "1 Medium Tuber (~2.5kg)",
    category: "Food & Groceries",
    beforePrice: 1200,
    afterPrice: 4500,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Standard medium tuber sold in open-air markets."
  },
  {
    id: "garri-white-paint",
    name: "White Garri",
    unit: "1 Paint Bucket (~4kg)",
    category: "Food & Groceries",
    beforePrice: 1300,
    afterPrice: 3200,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Standard 4-litre paint bucket measure."
  },
  {
    id: "garri-yellow-paint",
    name: "Yellow Garri",
    unit: "1 Paint Bucket (~4kg)",
    category: "Food & Groceries",
    beforePrice: 1450,
    afterPrice: 3500,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Palm-oil processed garri measured by paint bucket."
  },
  {
    id: "cassava-fufu",
    name: "Raw Cassava / Fufu (Akpu)",
    unit: "1 Bowl / 5 Wraps",
    category: "Food & Groceries",
    beforePrice: 500,
    afterPrice: 1500,
    source: "Open Market Retail Survey",
    notes: "Processed wet fufu wraps ready for cooking."
  },
  {
    id: "beans-oloyin-paint",
    name: "Honey Beans (Oloyin)",
    unit: "1 Paint Bucket (~4kg)",
    category: "Food & Groceries",
    beforePrice: 2200,
    afterPrice: 6800,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Sweet brown beans measured in a standard paint bucket."
  },
  {
    id: "beans-white-paint",
    name: "White Beans (Drum)",
    unit: "1 Paint Bucket (~4kg)",
    category: "Food & Groceries",
    beforePrice: 2000,
    afterPrice: 6200,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Standard paint bucket measure."
  },
  {
    id: "rice-foreign-bag",
    name: "Foreign Parboiled Rice",
    unit: "50kg Bag",
    category: "Food & Groceries",
    beforePrice: 36000,
    afterPrice: 82000,
    source: "Major Wholesale & Retail Market Survey",
    notes: "Full 50kg sack of imported long-grain parboiled rice."
  },
  {
    id: "rice-local-derica",
    name: "Local Rice (Ofada / Stone-free)",
    unit: "1 Derica (~850g)",
    category: "Food & Groceries",
    beforePrice: 550,
    afterPrice: 1650,
    source: "Open Market Retail Survey",
    notes: "Standard 850g tin (derica) measure."
  },
  {
    id: "sweet-potato",
    name: "Sweet Potato",
    unit: "1 Paint Bucket / Small Heap",
    category: "Food & Groceries",
    beforePrice: 800,
    afterPrice: 2500,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Everyday household portion sold in heaps or small buckets."
  },
  {
    id: "irish-potato",
    name: "Irish Potato",
    unit: "1 Paint Bucket (~3.5kg)",
    category: "Food & Groceries",
    beforePrice: 1500,
    afterPrice: 4800,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Jos/Plateau Irish potatoes measured per paint bucket."
  },
  {
    id: "semovita-10kg",
    name: "Semovita",
    unit: "10kg Bag",
    category: "Food & Groceries",
    beforePrice: 6200,
    afterPrice: 16500,
    source: "Supermarket & Distributor Price Tracking",
    notes: "Family-size 10kg sack."
  },
  {
    id: "indomie-carton",
    name: "Instant Noodles (Indomie Hungry Man)",
    unit: "1 Carton (24 Packs)",
    category: "Food & Groceries",
    beforePrice: 5800,
    afterPrice: 14500,
    source: "Retail & Wholesale Distributor Survey",
    notes: "Standard 180g x 24 carton."
  },
  {
    id: "spaghetti-pack",
    name: "Spaghetti (500g)",
    unit: "1 Pack",
    category: "Food & Groceries",
    beforePrice: 450,
    afterPrice: 1150,
    source: "Retail Grocery Survey",
    notes: "Single 500g retail pack."
  },
  {
    id: "bread-jumbo",
    name: "Sliced Family Loaf Bread",
    unit: "1 Large Loaf (~800g)",
    category: "Food & Groceries",
    beforePrice: 700,
    afterPrice: 1800,
    source: "Bakery & Neighborhood Retail Survey",
    notes: "Standard large sliced loaf."
  },

  // --- FISH, MEAT & POULTRY ---
  {
    id: "panla-fish",
    name: "Panla (Hake Fish - Dried/Frozen)",
    unit: "1 Medium Piece",
    category: "Food & Groceries",
    beforePrice: 500,
    afterPrice: 1600,
    source: "Frozen Foods & Open Market Survey",
    notes: "Single medium-sized hake (panla) fish."
  },
  {
    id: "titus-mackerel",
    name: "Titus Fish (Mackerel)",
    unit: "1 Medium Fish (~400g)",
    category: "Food & Groceries",
    beforePrice: 900,
    afterPrice: 2800,
    source: "NBS Food Price Watch / Cold Room Survey",
    notes: "Single medium mackerel sold at cold rooms and markets."
  },
  {
    id: "catfish-live",
    name: "Fresh Catfish (Point & Kill)",
    unit: "1 Medium Fish (~1kg)",
    category: "Food & Groceries",
    beforePrice: 1500,
    afterPrice: 3800,
    source: "NBS Food Price Watch / Fish Farm Survey",
    notes: "Live table-size catfish."
  },
  {
    id: "stockfish-okporoko",
    name: "Stockfish (Okporoko Cut)",
    unit: "1 Medium Cut / Ear",
    category: "Food & Groceries",
    beforePrice: 1200,
    afterPrice: 3500,
    source: "Open Market Survey",
    notes: "Standard soup-pot portion of imported cod stockfish."
  },
  {
    id: "crayfish-derica",
    name: "Dried Crayfish",
    unit: "1 Derica",
    category: "Food & Groceries",
    beforePrice: 900,
    afterPrice: 2600,
    source: "Open Market Survey",
    notes: "Measured per standard derica tin."
  },
  {
    id: "chicken-frozen-kilo",
    name: "Frozen Chicken (Laps/Wings)",
    unit: "1 Kilo",
    category: "Food & Groceries",
    beforePrice: 2200,
    afterPrice: 5500,
    source: "NBS Food Price Watch / Cold Room Survey",
    notes: "Sold per kilo at neighborhood cold rooms."
  },
  {
    id: "live-broiler-chicken",
    name: "Live Broiler Chicken",
    unit: "1 Full Bird",
    category: "Food & Groceries",
    beforePrice: 4500,
    afterPrice: 12000,
    source: "Poultry Market Survey",
    notes: "Mature live broiler bird."
  },
  {
    id: "eggs-crate",
    name: "Poultry Eggs",
    unit: "1 Crate (30 Eggs)",
    category: "Food & Groceries",
    beforePrice: 2300,
    afterPrice: 5800,
    source: "NBS Food Price Watch / Poultry Farm Survey",
    notes: "Full 30-egg crate."
  },
  {
    id: "ponmo-cowskin",
    name: "Ponmo (Cow Skin)",
    unit: "1 Medium Sheet / 4 Cuts",
    category: "Food & Groceries",
    beforePrice: 500,
    afterPrice: 1500,
    source: "Open Market Survey",
    notes: "Thick brown/white processed cow skin."
  },

  // --- SOUP INGREDIENTS, OILS & CONDIMENTS ---
  {
    id: "palm-oil-1l",
    name: "Red Palm Oil",
    unit: "1 Litre (Eva Bottle)",
    category: "Food & Groceries",
    beforePrice: 950,
    afterPrice: 2400,
    source: "NBS Food Price Watch",
    notes: "Measured in a standard 1-litre bottle."
  },
  {
    id: "vegetable-oil-1l",
    name: "Refined Vegetable Oil",
    unit: "1 Litre Bottle",
    category: "Food & Groceries",
    beforePrice: 1350,
    afterPrice: 3400,
    source: "NBS Food Price Watch",
    notes: "Standard 1-litre retail bottle."
  },
  {
    id: "tomato-paint",
    name: "Fresh Tomatoes",
    unit: "1 Paint Bucket (~3.5kg)",
    category: "Food & Groceries",
    beforePrice: 1700,
    afterPrice: 5200,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Standard paint bucket measure (prices fluctuate seasonally)."
  },
  {
    id: "rodo-pepper-derica",
    name: "Scotch Bonnet Pepper (Ata Rodo)",
    unit: "1 Derica",
    category: "Food & Groceries",
    beforePrice: 500,
    afterPrice: 1600,
    source: "Open Market Survey",
    notes: "Measured per standard derica tin."
  },
  {
    id: "onions-small-heap",
    name: "Red Onions",
    unit: "Small Market Heap (5–6 Bulbs)",
    category: "Food & Groceries",
    beforePrice: 300,
    afterPrice: 1000,
    source: "Open Market Survey",
    notes: "Typical household portion bought at neighborhood stalls."
  },
  {
    id: "egusi-derica",
    name: "Melon Seeds (Egusi - Peeled)",
    unit: "1 Derica",
    category: "Food & Groceries",
    beforePrice: 1100,
    afterPrice: 3200,
    source: "Open Market Survey",
    notes: "Hand-peeled melon seeds measured in a derica."
  },
  {
    id: "ogbono-derica",
    name: "Ogbono Seeds",
    unit: "1 Derica",
    category: "Food & Groceries",
    beforePrice: 2200,
    afterPrice: 6500,
    source: "Open Market Survey",
    notes: "Measured per standard derica tin."
  },
  {
    id: "plantain-bunch",
    name: "Ripe Plantain",
    unit: "1 Medium Bunch (5–6 Fingers)",
    category: "Food & Groceries",
    beforePrice: 800,
    afterPrice: 2500,
    source: "NBS Food Price Watch / Roadside Survey",
    notes: "Medium-sized bunch of 5 to 6 fingers."
  },
  {
    id: "peak-milk-refill",
    name: "Powdered Milk (Peak Refill)",
    unit: "360g Sachet",
    category: "Food & Groceries",
    beforePrice: 1650,
    afterPrice: 4400,
    source: "Supermarket & Provision Store Survey",
    notes: "Standard family refill pouch."
  },
  {
    id: "milo-refill",
    name: "Chocolate Beverage (Milo Refill)",
    unit: "400g Sachet",
    category: "Food & Groceries",
    beforePrice: 1450,
    afterPrice: 3900,
    source: "Supermarket & Provision Store Survey",
    notes: "Standard 400g refill pouch."
  },
  {
    id: "pure-water-bag",
    name: "Sachet Water (Pure Water)",
    unit: "1 Bag (20 Sachets)",
    category: "Food & Groceries",
    beforePrice: 200,
    afterPrice: 500,
    source: "Neighborhood Retail Survey",
    notes: "Standard 20-sachet bag."
  },
  // --- MORE GRAINS & FLOUR ---
  {
    id: "white-maize-paint",
    name: "White Maize (Corn)",
    unit: "1 Paint Bucket (~3.5kg)",
    category: "Food & Groceries",
    beforePrice: 1200,
    afterPrice: 2900,
    source: "NBS Food Price Watch (1kg ₦816 in May 2026) / Market Survey",
    notes: "Used for pap (akamu), tuwo, and animal feed; eased from 2025 highs."
  },
  {
    id: "yellow-maize-paint",
    name: "Yellow Maize (Corn)",
    unit: "1 Paint Bucket (~3.5kg)",
    category: "Food & Groceries",
    beforePrice: 1250,
    afterPrice: 3000,
    source: "Market Survey / NBS Food Price Watch Equivalent",
    notes: "Standard paint bucket measure in open markets."
  },
  {
    id: "millet-paint",
    name: "Millet Grain",
    unit: "1 Paint Bucket (~3.5kg)",
    category: "Food & Groceries",
    beforePrice: 1300,
    afterPrice: 3300,
    source: "Open Market Retail Survey",
    notes: "Commonly used for pap, masa, and kunu."
  },
  {
    id: "sorghum-guinea-corn",
    name: "Guinea Corn (Sorghum)",
    unit: "1 Paint Bucket (~3.5kg)",
    category: "Food & Groceries",
    beforePrice: 1150,
    afterPrice: 2950,
    source: "Open Market Retail Survey",
    notes: "Measured per paint bucket across regional markets."
  },
  {
    id: "wheat-flour-2kg",
    name: "Wheat Flour (Prepacked)",
    unit: "2kg Pack",
    category: "Food & Groceries",
    beforePrice: 1650,
    afterPrice: 4200,
    source: "NBS Selected Food Price Watch / Retail Survey",
    notes: "Standard 2kg baking and pastry flour pack."
  },
  {
    id: "elubo-yam-flour",
    name: "Elubo (Dried Yam Flour)",
    unit: "1 Paint Bucket (~3kg)",
    category: "Food & Groceries",
    beforePrice: 2200,
    afterPrice: 5800,
    source: "South-West Open Market Survey",
    notes: "Used to make amala; reflects yam and drying/processing costs."
  },
  {
    id: "lafun-cassava-flour",
    name: "Lafun (Cassava Flour)",
    unit: "1 Paint Bucket (~3kg)",
    category: "Food & Groceries",
    beforePrice: 1300,
    afterPrice: 3400,
    source: "Open Market Retail Survey",
    notes: "Dried cassava flour used for local swallow."
  },
  {
    id: "custard-powder-1kg",
    name: "Custard Powder",
    unit: "1kg Tin / Refill",
    category: "Food & Groceries",
    beforePrice: 1300,
    afterPrice: 3500,
    source: "Provision Store & Supermarket Survey",
    notes: "Standard 1kg household pack."
  },

  // --- MORE PROTEINS & SEAFOOD ---
  {
    id: "goat-meat-kilo",
    name: "Goat Meat (Chevon)",
    unit: "1 Kilo",
    category: "Food & Groceries",
    beforePrice: 2600,
    afterPrice: 7400,
    source: "NBS Food Price Watch / Butcher Survey",
    notes: "Sold per kilogram at open markets and butcher stalls."
  },
  {
    id: "turkey-wings-kilo",
    name: "Frozen Turkey Wings",
    unit: "1 Kilo",
    category: "Food & Groceries",
    beforePrice: 2400,
    afterPrice: 6200,
    source: "Cold Room & Market Survey",
    notes: "Popular party and household protein cut."
  },
  {
    id: "bonga-fish-dried",
    name: "Dried Bonga Fish",
    unit: "1 Medium Fish",
    category: "Food & Groceries",
    beforePrice: 650,
    afterPrice: 1900,
    source: "NBS Food Price Watch / Seafood Market Survey",
    notes: "Smoked/dried bonga fish used in soups and stews."
  },
  {
    id: "croaker-fish-kilo",
    name: "Croaker Fish (Frozen)",
    unit: "1 Kilo",
    category: "Food & Groceries",
    beforePrice: 2300,
    afterPrice: 6800,
    source: "Cold Room & Seafood Market Survey",
    notes: "Price per kilogram at retail cold rooms."
  },
  {
    id: "periwinkle-unshelled",
    name: "Periwinkle (With Shell)",
    unit: "1 Derica / Paint Cup",
    category: "Food & Groceries",
    beforePrice: 600,
    afterPrice: 1800,
    source: "South-South & Market Survey",
    notes: "Staple seafood in Niger Delta and coastal dishes."
  },
  {
    id: "giant-snail",
    name: "African Giant Snail",
    unit: "1 Medium Snail",
    category: "Food & Groceries",
    beforePrice: 1000,
    afterPrice: 2800,
    source: "Open Market Retail Survey",
    notes: "Single medium-sized shelled or cleaned snail."
  },
  {
    id: "sardines-tin",
    name: "Titus Sardines (In Vegetable Oil)",
    unit: "1 Tin (125g)",
    category: "Food & Groceries",
    beforePrice: 550,
    afterPrice: 1450,
    source: "Retail Provision Survey",
    notes: "Single standard 125g tin."
  },

  // --- VEGETABLES & FRUITS ---
  {
    id: "ugu-pumpkin-leaves",
    name: "Ugu (Fluted Pumpkin Leaves)",
    unit: "1 Medium Bunch",
    category: "Food & Groceries",
    beforePrice: 300,
    afterPrice: 900,
    source: "Open Market Vegetable Survey",
    notes: "Cut leafy bunch sold in local markets."
  },
  {
    id: "ewedu-leaves",
    name: "Ewedu Leaves",
    unit: "1 Medium Bunch",
    category: "Food & Groceries",
    beforePrice: 200,
    afterPrice: 600,
    source: "Open Market Vegetable Survey",
    notes: "Fresh leafy bunch for ewedu soup."
  },
  {
    id: "waterleaf-bunch",
    name: "Waterleaf",
    unit: "1 Medium Bunch",
    category: "Food & Groceries",
    beforePrice: 250,
    afterPrice: 750,
    source: "Open Market Vegetable Survey",
    notes: "Fresh bunch used for afang, edikang ikong, and okra soups."
  },
  {
    id: "okra-heap",
    name: "Fresh Okra",
    unit: "Small Market Heap (~12–15 Pods)",
    category: "Food & Groceries",
    beforePrice: 300,
    afterPrice: 900,
    source: "Open Market Vegetable Survey",
    notes: "Everyday household heap at neighborhood stalls."
  },
  {
    id: "fresh-ginger-derica",
    name: "Fresh Ginger",
    unit: "1 Derica",
    category: "Food & Groceries",
    beforePrice: 900,
    afterPrice: 2800,
    source: "NBS Food Price Watch / Market Survey",
    notes: "Measured per standard derica tin."
  },
  {
    id: "watermelon-medium",
    name: "Watermelon",
    unit: "1 Medium Fruit",
    category: "Food & Groceries",
    beforePrice: 1000,
    afterPrice: 2800,
    source: "Fruit & Roadside Vendor Survey",
    notes: "Single medium whole watermelon."
  },
  {
    id: "pineapple-medium",
    name: "Pineapple",
    unit: "1 Medium Fruit",
    category: "Food & Groceries",
    beforePrice: 600,
    afterPrice: 1700,
    source: "Fruit Market Survey",
    notes: "Single medium ripe pineapple."
  },
  {
    id: "banana-bunch",
    name: "Ripe Bananas",
    unit: "1 Medium Bunch (6–7 Fingers)",
    category: "Food & Groceries",
    beforePrice: 500,
    afterPrice: 1400,
    source: "Fruit Vendor Survey",
    notes: "Medium hand/bunch of ripe bananas."
  },
  {
    id: "oranges-ten",
    name: "Sweet Oranges",
    unit: "10 Pieces",
    category: "Food & Groceries",
    beforePrice: 500,
    afterPrice: 1500,
    source: "Fruit Vendor Survey",
    notes: "Ten medium sweet oranges."
  },
  // --- TRANSPORTATION ---
  {
    id: "bus-intracity-drop",
    name: "Intra-City Bus / Danfo (Short Drop)",
    unit: "1 Single Trip",
    category: "Transportation",
    beforePrice: 150,
    afterPrice: 500,
    source: "NBS Transport Fare Watch / Commuter Survey",
    notes: "Standard short-distance city bus or danfo fare."
  },
  {
    id: "keke-napep-drop",
    name: "Keke Napep / Tricycle",
    unit: "1 Short Drop",
    category: "Transportation",
    beforePrice: 100,
    afterPrice: 300,
    source: "Neighborhood Commuter Survey",
    notes: "Short street-to-junction tricycle drop."
  },
  {
    id: "okada-short-trip",
    name: "Okada (Commercial Motorcycle)",
    unit: "1 Short Trip",
    category: "Transportation",
    beforePrice: 150,
    afterPrice: 400,
    source: "NBS Transport Fare Watch / Commuter Survey",
    notes: "Average single passenger trip per drop."
  },
  {
    id: "intercity-bus-lagos-abuja",
    name: "Interstate Luxury Bus (e.g. Lagos – Abuja)",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 18500,
    afterPrice: 48000,
    source: "Major Interstate Transport Terminals / NBS Transport Fare Watch",
    notes: "Standard AC executive coach ticket."
  },
  {
    id: "intercity-bus-regional",
    name: "Interstate Bus (e.g. Benin – Lagos)",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 7500,
    afterPrice: 22000,
    source: "Interstate Park Tariff Survey",
    notes: "Standard 14-seater Sienna/Hiace bus fare."
  },
  {
    id: "domestic-flight-economy",
    name: "Domestic Flight (1-Hour Economy)",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 55000,
    afterPrice: 145000,
    source: "NBS Transport Fare Watch / Local Airlines",
    notes: "Average advance economy ticket on trunk routes (e.g. Lagos–Abuja)."
  },
  {
    id: "engine-oil-4l",
    name: "Car Engine Oil (4-Litre Gallon)",
    unit: "4 Litres (20W-50)",
    category: "Transportation",
    beforePrice: 8500,
    afterPrice: 22000,
    source: "Auto Spare Parts & Lube Market Survey",
    notes: "Standard 4-litre gallon for routine vehicle servicing."
  },

  // --- HOUSEHOLD & TOILETRIES ---
  {
    id: "detergent-900g",
    name: "Laundry Detergent (Sunlight / Ariel)",
    unit: "850g–900g Family Pack",
    category: "Household & Toiletries",
    beforePrice: 1100,
    afterPrice: 2800,
    source: "Supermarket & Provision Store Survey",
    notes: "Standard family-sized washing powder refill."
  },
  {
    id: "bathing-soap-tablet",
    name: "Antiseptic Bathing Soap (Dettol / Premier)",
    unit: "1 Tablet (110g–120g)",
    category: "Household & Toiletries",
    beforePrice: 350,
    afterPrice: 950,
    source: "Supermarket & Open Market Survey",
    notes: "Single medium bathing bar soap."
  },
  {
    id: "toothpaste-medium",
    name: "Toothpaste (Close-Up / Oral-B)",
    unit: "1 Medium Tube (140g)",
    category: "Household & Toiletries",
    beforePrice: 550,
    afterPrice: 1450,
    source: "Retail Provision Store Survey",
    notes: "Standard medium family tube."
  },
  {
    id: "toilet-tissue-roll",
    name: "Toilet Tissue Paper",
    unit: "1 Single Roll",
    category: "Household & Toiletries",
    beforePrice: 150,
    afterPrice: 400,
    source: "Neighborhood Retail Survey",
    notes: "Standard single embossed toilet roll."
  },
  {
    id: "sanitary-pad-pack",
    name: "Sanitary Pads (Always Ultra)",
    unit: "1 Standard Pack (8 Pads)",
    category: "Household & Toiletries",
    beforePrice: 650,
    afterPrice: 1650,
    source: "Pharmacy & Supermarket Survey",
    notes: "Regular single retail pack."
  },
  {
    id: "baby-diapers-pack",
    name: "Baby Diapers (Medium Carry Pack)",
    unit: "1 Pack (~34–40 Diapers)",
    category: "Household & Toiletries",
    beforePrice: 3800,
    afterPrice: 9500,
    source: "Supermarket & Baby Shop Survey",
    notes: "Standard mid-size carry pack."
  },
  {
    id: "bleach-hypo-1l",
    name: "Household Bleach / Disinfectant",
    unit: "1 Litre Bottle",
    category: "Household & Toiletries",
    beforePrice: 700,
    afterPrice: 1850,
    source: "Supermarket & Open Market Survey",
    notes: "Standard 1-litre household cleaning bottle."
  },

// --- TELECOMS & DATA (MTN, GLO, AIRTEL & 9MOBILE) ---

  // 1. MTN PLANS
  {
    id: "mtn-daily-plan",
    name: "MTN Daily Data Plan (~1GB–1.5GB)",
    unit: "1 Day Validity",
    category: "Telecoms & Data",
    beforePrice: 300,
    afterPrice: 500,
    source: "MTN Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard daily retail bundle (1GB–1.5GB depending on promo/channel); pre-2023 1GB daily was ₦300."
  },
  {
    id: "mtn-weekly-plan",
    name: "MTN Weekly Data Plan (~6GB–7GB)",
    unit: "7 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 1500,
    afterPrice: 2500,
    source: "MTN Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard 7-day mid-tier bundle (up from ₦1,500 for 6GB pre-tariff adjustment)."
  },
  {
    id: "mtn-monthly-plan",
    name: "MTN Monthly Data Plan (~10GB–12GB)",
    unit: "30 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 3000,
    afterPrice: 4500,
    source: "MTN Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard 30-day smartphone bundle (10GB + call minutes at ₦4,500 vs. ₦3,000 in May 2023)."
  },

  // 2. GLO PLANS
  {
    id: "glo-daily-plan",
    name: "Glo Daily Data Plan (~1GB–1.5GB)",
    unit: "1 Day Validity",
    category: "Telecoms & Data",
    beforePrice: 250,
    afterPrice: 350,
    source: "Glo Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard 1-day retail data bundle; Glo remains lowest cost-per-GB among major telcos."
  },
  {
    id: "glo-weekly-plan",
    name: "Glo Weekly Data Plan (~7GB)",
    unit: "7 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 1500,
    afterPrice: 2000,
    source: "Glo Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "7-day weekly bundle including night bonus data allocation."
  },
  {
    id: "glo-monthly-plan",
    name: "Glo Monthly Data Plan (~10.5GB)",
    unit: "30 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 2500,
    afterPrice: 3000,
    source: "Glo Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "30-day standard monthly plan (10.5GB at ₦3,000; previously ₦2,500–₦3,000 with larger bonuses)."
  },

  // 3. AIRTEL PLANS
  {
    id: "airtel-daily-plan",
    name: "Airtel Daily Data Plan (~1GB)",
    unit: "1 Day Validity",
    category: "Telecoms & Data",
    beforePrice: 300,
    afterPrice: 500,
    source: "Airtel Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard 24-hour 1GB daily retail plan (up from ₦300 pre-tariff hike)."
  },
  {
    id: "airtel-weekly-plan",
    name: "Airtel Weekly Data Plan (~6GB)",
    unit: "7 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 1500,
    afterPrice: 2500,
    source: "Airtel Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard 7-day weekly bundle (up from ₦1,500 for 6GB in May 2023)."
  },
  {
    id: "airtel-monthly-plan",
    name: "Airtel Monthly Data Plan (~10GB)",
    unit: "30 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 3000,
    afterPrice: 4000,
    source: "Airtel Nigeria (*312#) / NCC Tariff Benchmark",
    notes: "Standard 30-day 10GB monthly bundle (up from ₦3,000 in May 2023)."
  },

  // 4. 9MOBILE (T2MOBILE) PLANS
  {
    id: "9mobile-daily-plan",
    name: "9mobile Daily Data Plan (~1GB)",
    unit: "1 Day Validity",
    category: "Telecoms & Data",
    beforePrice: 300,
    afterPrice: 500,
    source: "9mobile / T2mobile (*312#) / NCC Tariff Benchmark",
    notes: "Standard 1-day 1GB retail bundle following NCC tariff rebalancing."
  },
  {
    id: "9mobile-weekly-plan",
    name: "9mobile Weekly Data Plan (~7GB)",
    unit: "7 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 1500,
    afterPrice: 2000,
    source: "9mobile / T2mobile (*312#) / NCC Tariff Benchmark",
    notes: "Standard 7-day weekly retail bundle."
  },
  {
    id: "9mobile-monthly-plan",
    name: "9mobile Monthly Data Plan (~11.4GB)",
    unit: "30 Days Validity",
    category: "Telecoms & Data",
    beforePrice: 3000,
    afterPrice: 5000,
    source: "9mobile / T2mobile (*312#) / NCC Tariff Benchmark",
    notes: "30-day mid-tier monthly plan (11.4GB at ₦5,000 vs. ₦3,000 for ~11GB pre-May 2023)."
  },
  // --- HEALTHCARE ---
  {
    id: "malaria-act-pack",
    name: "Malaria Treatment (Artemether-Lumefantrine)",
    unit: "1 Adult Pack (24 Tabs)",
    category: "Healthcare",
    beforePrice: 1200,
    afterPrice: 3600,
    source: "Community Pharmacy Retail Survey",
    notes: "Standard adult 3-day antimalarial course (e.g., Lonart/Coartem equivalents)."
  },
  {
    id: "paracetamol-card",
    name: "Paracetamol (500mg)",
    unit: "1 Card (10 Tablets)",
    category: "Healthcare",
    beforePrice: 100,
    afterPrice: 300,
    source: "Community Pharmacy & Patent Store Survey",
    notes: "Basic over-the-counter pain and fever relief blister pack."
  },
  {
    id: "vitamin-c-bottle",
    name: "Vitamin C (100mg)",
    unit: "1 Bottle (100 Tablets)",
    category: "Healthcare",
    beforePrice: 450,
    afterPrice: 1300,
    source: "Community Pharmacy Survey",
    notes: "Standard 100-tablet household bottle."
  },
  {
    id: "blood-pressure-meds",
    name: "Amlodipine (5mg Blood Pressure Tabs)",
    unit: "1 Pack (30 Tablets)",
    category: "Healthcare",
    beforePrice: 900,
    afterPrice: 2800,
    source: "Community Pharmacy Retail Survey",
    notes: "Monthly routine hypertension maintenance pack."
  },
  {
    id: "antacid-suspension",
    name: "Ulcer / Antacid Suspension (200ml)",
    unit: "1 Bottle (200ml)",
    category: "Healthcare",
    beforePrice: 1100,
    afterPrice: 3100,
    source: "Community Pharmacy Retail Survey",
    notes: "Standard 200ml liquid antacid bottle."
  },
  // --- HEALTHCARE: ANTE-NATAL, CHILDBIRTH & POST-NATAL ---
  {
    id: "antenatal-public-package",
    name: "Ante-Natal Care Package (Public Hospital)",
    unit: "Full Pregnancy Registration & Visits",
    category: "Healthcare",
    beforePrice: 15000,
    afterPrice: 45000,
    source: "Public Hospital Tariff Survey / Nairametrics Healthcare Report",
    notes: "Covers registration, routine clinic visits, and basic urine/blood checks at general/teaching hospitals."
  },
  {
    id: "antenatal-private-package",
    name: "Ante-Natal Care Package (Standard Private Hospital)",
    unit: "Full Pregnancy Package (8–12 Visits)",
    category: "Healthcare",
    beforePrice: 65000,
    afterPrice: 180000,
    source: "Private Hospital Survey / Lagos.Cool & Nairametrics 2026",
    notes: "Standard private clinic antenatal package excluding emergency admissions."
  },
  {
    id: "obstetric-ultrasound-scan",
    name: "Obstetric / Pelvic Ultrasound Scan",
    unit: "1 Scan Session",
    category: "Healthcare",
    beforePrice: 5000,
    afterPrice: 18000,
    source: "Diagnostic Centre & Private Clinic Survey (2026)",
    notes: "Standard diagnostic ultrasound scan at private diagnostic centres."
  },
  {
    id: "normal-delivery-public",
    name: "Normal Vaginal Delivery (Public Hospital)",
    unit: "1 Delivery + Consumables",
    category: "Healthcare",
    beforePrice: 30000,
    afterPrice: 100000,
    source: "BusinessDay / Vanguard Maternal Health Cost Survey (2026)",
    notes: "Includes hospital delivery fee and mandatory delivery pack/consumables."
  },
  {
    id: "normal-delivery-private",
    name: "Normal Vaginal Delivery (Private Hospital)",
    unit: "1 Delivery (2-Day Admission)",
    category: "Healthcare",
    beforePrice: 120000,
    afterPrice: 350000,
    source: "BusinessDay / NairaCompare Healthcare Survey (2026)",
    notes: "Standard private hospital vaginal birth; premium urban hospitals charge ₦600k+."
  },
  {
    id: "cesarean-section-public",
    name: "Caesarean Section / C-Section (Public Hospital)",
    unit: "1 Surgery + 3–5 Days Stay",
    category: "Healthcare",
    beforePrice: 120000,
    afterPrice: 300000,
    source: "Teaching & General Hospital Survey (2026)",
    notes: "Covers theatre fee, anaesthesia, ward stay, and surgical consumables."
  },
  {
    id: "cesarean-section-private",
    name: "Caesarean Section / C-Section (Private Hospital)",
    unit: "1 Planned Surgery + Ward Stay",
    category: "Healthcare",
    beforePrice: 380000,
    afterPrice: 1050000,
    source: "Mezo Health / BusinessDay Private Hospital Survey (2026)",
    notes: "Standard private hospital C-section; top-tier Lagos/Abuja hospitals exceed ₦2M."
  },
  {
    id: "postnatal-mother-baby-check",
    name: "Post-Natal Checkup & Wound Dressing (Private)",
    unit: "6-Week Mother & Newborn Review",
    category: "Healthcare",
    beforePrice: 8000,
    afterPrice: 25000,
    source: "Private Clinic & Home-Care Nursing Tariff (2026)",
    notes: "Covers post-delivery consultation, baby weight/jaundice check, and consumables."
  },
  {
    id: "newborn-phototherapy-per-day",
    name: "Newborn Special Care / Jaundice Phototherapy",
    unit: "Per Day Admission",
    category: "Healthcare",
    beforePrice: 25000,
    afterPrice: 75000,
    source: "Hospital Neonatal Care Survey (2026)",
    notes: "Daily neonatal unit / phototherapy charge at private and tertiary facilities."
  },

  // --- HEALTHCARE: IMMUNIZATION & BABY CARE ---
  {
    id: "private-clinic-immunization-visit",
    name: "Routine Immunization Admin Fee (Private Clinic)",
    unit: "Per Clinic Visit (Consumables & Card)",
    category: "Healthcare",
    beforePrice: 2500,
    afterPrice: 8000,
    source: "Private Paediatric Clinic Survey",
    notes: "Free at government PHCs; private clinics charge admin, syringe, and cold-chain fees."
  },
  {
    id: "optional-rotavirus-pcv-vaccine",
    name: "Optional Infant Vaccines (Rotavirus / Chickenpox - Private)",
    unit: "1 Dose (Private Clinic)",
    category: "Healthcare",
    beforePrice: 15000,
    afterPrice: 45000,
    source: "Private Paediatric Clinic Survey (2026)",
    notes: "Non-NPI / private-stock imported vaccines per dose."
  },
  {
    id: "infant-formula-tin",
    name: "Infant Baby Formula (SMA / NAN 1)",
    unit: "400g Tin",
    category: "Healthcare",
    beforePrice: 3200,
    afterPrice: 9800,
    source: "Pharmacy & Supermarket Retail Survey (2026)",
    notes: "Standard 400g starter tin for infants."
  },

  // --- HEALTHCARE: COMMON SURGERIES ---
  {
    id: "appendectomy-surgery",
    name: "Appendectomy (Appendix Removal - Private)",
    unit: "1 Surgery + Admission",
    category: "Healthcare",
    beforePrice: 150000,
    afterPrice: 450000,
    source: "Private Hospital Surgical Tariff Survey",
    notes: "Standard uncomplicated open appendectomy at a private hospital."
  },
  {
    id: "hernia-repair-surgery",
    name: "Hernia Repair Surgery (Private Hospital)",
    unit: "1 Surgery + Admission",
    category: "Healthcare",
    beforePrice: 140000,
    afterPrice: 400000,
    source: "Private Hospital Surgical Tariff Survey",
    notes: "Uncomplicated inguinal/umbilical hernia repair."
  },
  {
    id: "fibroid-myomectomy-surgery",
    name: "Fibroid Removal / Myomectomy (Private)",
    unit: "1 Surgery + 4–5 Days Stay",
    category: "Healthcare",
    beforePrice: 650000,
    afterPrice: 1850000,
    source: "Mezo Health / Private Gynaecology Survey (2026)",
    notes: "Major gynaecological surgery at standard-to-mid-tier private hospitals."
  },

  // --- HEALTHCARE: MORE EVERYDAY DRUGS ---
  {
    id: "amoxicillin-antibiotic",
    name: "Amoxicillin Capsules (500mg)",
    unit: "1 Card (10 Capsules)",
    category: "Healthcare",
    beforePrice: 400,
    afterPrice: 1300,
    source: "Community Pharmacy Retail Survey",
    notes: "Common broad-spectrum antibiotic blister pack."
  },
  {
    id: "augmentin-625mg",
    name: "Co-Amoxiclav / Augmentin (625mg)",
    unit: "1 Pack (14 Tablets)",
    category: "Healthcare",
    beforePrice: 4500,
    afterPrice: 18500,
    source: "Community Pharmacy Retail Survey",
    notes: "Imported branded antibiotic pack heavily impacted by FX and pharma exits."
  },
  {
    id: "ventolin-inhaler",
    name: "Asthma Salbutamol Inhaler (Ventolin)",
    unit: "1 Inhaler (200 Doses)",
    category: "Healthcare",
    beforePrice: 2200,
    afterPrice: 9500,
    source: "Community Pharmacy Retail Survey",
    notes: "Essential reliever inhaler; saw steep price jumps after GSK exit from Nigeria."
  },
  {
    id: "insulin-vial-10ml",
    name: "Human Insulin Vial (Mixtard / Soluble)",
    unit: "1 Vial (10ml)",
    category: "Healthcare",
    beforePrice: 4500,
    afterPrice: 16000,
    source: "Hospital & Community Pharmacy Survey",
    notes: "Essential diabetes management vial requiring cold-chain storage."
  },
  {
    id: "cough-syrup-100ml",
    name: "Adult Cough & Cold Syrup",
    unit: "1 Bottle (100ml)",
    category: "Healthcare",
    beforePrice: 900,
    afterPrice: 2600,
    source: "Community Pharmacy Retail Survey",
    notes: "Standard 100ml expectorant/cough relief bottle."
  },
  {
    id: "ors-zinc-pack",
    name: "ORS + Zinc Diarrhoea Treatment Co-Pack",
    unit: "1 Complete Co-Pack",
    category: "Healthcare",
    beforePrice: 350,
    afterPrice: 1100,
    source: "Community Pharmacy & Patent Store Survey",
    notes: "Essential child dehydration treatment pack."
  },
  // --- INTERSTATE BUSES (MAJOR ROUTES) ---
  {
    id: "bus-national-intercity-avg",
    name: "Intercity Bus Journey (NBS National Average)",
    unit: "1 Passenger Drop",
    category: "Transportation",
    beforePrice: 4100,
    afterPrice: 9699.55,
    source: "NBS Transport Fare Watch (May 2023 vs. May 2026)",
    notes: "Official NBS national average intercity bus fare per drop (₦9,699.55 in May 2026)."
  },
  {
    id: "bus-lagos-abuja",
    name: "Interstate Bus: Lagos → Abuja",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 16500,
    afterPrice: 42000,
    source: "Interstate Park Survey / Intercity.ng & Travo 2026 Benchmarks",
    notes: "Long-haul trunk route (~760 km); standard buses typically run ₦35,000–₦48,000 and executive coaches higher."
  },
  {
    id: "bus-lagos-port-harcourt",
    name: "Interstate Bus: Lagos → Port Harcourt",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 15500,
    afterPrice: 41500,
    source: "Interstate Park Survey / Intercity.ng & Travo 2026 Benchmarks",
    notes: "Major southern long-distance route (~620 km); varies by bus class and park."
  },
  {
    id: "bus-lagos-benin",
    name: "Interstate Bus: Lagos → Benin City",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 7500,
    afterPrice: 23000,
    source: "Benin & Lagos Park Survey / Agofure 2026 Route Benchmarks",
    notes: "High-frequency corridor (~310 km); typical 2026 fares sit around ₦18,000–₦28,000."
  },
  {
    id: "bus-lagos-enugu",
    name: "Interstate Bus: Lagos → Enugu",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 14000,
    afterPrice: 36000,
    source: "Interstate Park Survey / Intercity.ng 2026 Route Benchmarks",
    notes: "Lagos to South-East corridor (~530 km); standard fares generally range ₦30,000–₦42,000."
  },
  {
    id: "bus-abuja-port-harcourt",
    name: "Interstate Bus: Abuja → Port Harcourt",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 15000,
    afterPrice: 40000,
    source: "Interstate Park Survey / Intercity.ng 2026 Route Benchmarks",
    notes: "North-Central to South-South route (~580 km); standard fares around ₦35,000–₦45,000."
  },
  {
    id: "bus-benin-asaba",
    name: "Interstate Bus: Benin City → Asaba",
    unit: "1 One-Way Ticket",
    category: "Transportation",
    beforePrice: 2000,
    afterPrice: 6000,
    source: "Regional Park Survey / Delta Line 2026 Benchmarks",
    notes: "Short cross-border Edo–Delta route; typical fares sit around ₦4,000–₦8,000."
  },

  // --- INTERSTATE DOMESTIC FLIGHTS (MAJOR ROUTES) ---
  {
    id: "flight-national-avg",
    name: "Domestic Air Fare (NBS National Average)",
    unit: "1 Single Journey",
    category: "Transportation",
    beforePrice: 74500,
    afterPrice: 157552.19,
    source: "NBS Transport Fare Watch (May 2026 Average: ₦157,552.19)",
    notes: "NBS national single-journey average across all reported paid tickets (includes late/peak bookings)."
  },
  {
    id: "flight-lagos-abuja",
    name: "Domestic Flight: Lagos ↔ Abuja",
    unit: "1 One-Way Economy Ticket",
    category: "Transportation",
    beforePrice: 55000,
    afterPrice: 115000,
    source: "Airline & Booking Snapshots (Flightpadi / Travo 2026)",
    notes: "Off-peak/advance one-way fares typically start around ₦105,000–₦127,000; peak/holiday fares climb much higher."
  },
  {
    id: "flight-lagos-port-harcourt",
    name: "Domestic Flight: Lagos ↔ Port Harcourt",
    unit: "1 One-Way Economy Ticket",
    category: "Transportation",
    beforePrice: 52000,
    afterPrice: 135000,
    source: "Airline & Booking Snapshots (Flightpadi / NaijaSabi 2026)",
    notes: "Normal-week fares often range from ~₦117,000 to ₦168,000 depending on timing and airline."
  },
  {
    id: "flight-lagos-enugu",
    name: "Domestic Flight: Lagos ↔ Enugu",
    unit: "1 One-Way Economy Ticket",
    category: "Transportation",
    beforePrice: 50000,
    afterPrice: 113000,
    source: "Airline & Booking Snapshots (Flightpadi / Travo 2026)",
    notes: "Normal-week one-way fares generally run ~₦102,500–₦123,500, with sharp spikes during festive travel."
  },
  {
    id: "flight-abuja-kano",
    name: "Domestic Flight: Abuja ↔ Kano",
    unit: "1 One-Way Economy Ticket",
    category: "Transportation",
    beforePrice: 54000,
    afterPrice: 148000,
    source: "Airline & Booking Snapshots (Flightpadi / Travo 2026)",
    notes: "Northern trunk route; typical one-way fares in 2026 snapshots sit around ₦137,000–₦160,000."
  },
  {
    id: "flight-abuja-port-harcourt",
    name: "Domestic Flight: Abuja ↔ Port Harcourt",
    unit: "1 One-Way Economy Ticket",
    category: "Transportation",
    beforePrice: 52000,
    afterPrice: 129000,
    source: "Airline & Booking Snapshots (Flightpadi / Travo 2026)",
    notes: "Typical one-way fares in 2026 snapshots range roughly ₦107,500–₦151,000 depending on lead time."
  },
  // --- HOUSEHOLD & TOILETRIES: SKINCARE & PERSONAL HYGIENE ---
  {
    id: "vaseline-blueseal-250ml",
    name: "Petroleum Jelly (Vaseline Blue Seal)",
    unit: "250ml Jar",
    category: "Household & Toiletries",
    beforePrice: 1200,
    afterPrice: 3500,
    source: "Supermarket & Pharmacy Retail Survey (2026)",
    notes: "Standard medium 250ml jar; large 450g jars now retail around ₦6,500–₦7,000."
  },
  {
    id: "nivea-body-lotion-400ml",
    name: "Body Lotion (Nivea / Enchanteur)",
    unit: "400ml Bottle",
    category: "Household & Toiletries",
    beforePrice: 2400,
    afterPrice: 6800,
    source: "Supermart.ng & Supermarket Retail Survey (2026)",
    notes: "Standard 400ml moisturizing body lotion bottle."
  },
  {
    id: "nivea-rollon-50ml",
    name: "Deodorant Roll-On (Nivea Pearl & Beauty / Men)",
    unit: "50ml Bottle",
    category: "Household & Toiletries",
    beforePrice: 850,
    afterPrice: 2100,
    source: "Marketsquare & Supermarket Retail Survey (2026)",
    notes: "Standard 50ml glass roll-on antiperspirant."
  },
  {
    id: "deodorant-body-spray-200ml",
    name: "Deodorant Body Spray (Rexona / Sure)",
    unit: "200ml Can",
    category: "Household & Toiletries",
    beforePrice: 1500,
    afterPrice: 4350,
    source: "Supermart.ng & Retail Survey (2026)",
    notes: "Standard 200ml aerosol antiperspirant spray."
  },
  {
    id: "liquid-body-wash-500ml",
    name: "Liquid Body Wash / Shower Gel (Dove / Pears)",
    unit: "500ml Bottle",
    category: "Household & Toiletries",
    beforePrice: 2800,
    afterPrice: 8700,
    source: "Supermart.ng & Supermarket Survey (2026)",
    notes: "Imported/branded 500ml shower gel heavily impacted by FX rates."
  },
  {
    id: "colgate-toothpaste-140g",
    name: "Colgate Maximum Cavity Toothpaste",
    unit: "140g Tube",
    category: "Household & Toiletries",
    beforePrice: 800,
    afterPrice: 2200,
    source: "CHO Food Warehouse & Supermarket Survey (2026)",
    notes: "Standard 140g family-size tube."
  },
  {
    id: "listerine-mouthwash-250ml",
    name: "Antiseptic Mouthwash (Listerine)",
    unit: "250ml Bottle",
    category: "Household & Toiletries",
    beforePrice: 1900,
    afterPrice: 5900,
    source: "CHO Food Warehouse & Pharmacy Survey (2026)",
    notes: "Standard 250ml oral rinse bottle."
  },
  {
    id: "baby-wipes-100pcs",
    name: "Baby Wipes (Soft Care / Huggies)",
    unit: "1 Pack (100 Sheets)",
    category: "Household & Toiletries",
    beforePrice: 700,
    afterPrice: 1800,
    source: "Marketsquare & Mothercare Retail Survey (2026)",
    notes: "Standard 100-sheet resealable pack."
  },

  // --- HOUSEHOLD & TOILETRIES: LAUNDRY, CLEANING & PEST CONTROL ---
  {
    id: "detergent-family-bag-1-7kg",
    name: "Concentrated Detergent Powder (So Klin / Viva)",
    unit: "1.7kg Family Bag",
    category: "Household & Toiletries",
    beforePrice: 2100,
    afterPrice: 5200,
    source: "CHO Food Warehouse & Supermarket Survey (2026)",
    notes: "Large 1.7kg laundry bag (So Klin ~₦4,850; Viva Plus ~₦5,700)."
  },
  {
    id: "dishwashing-liquid-750ml",
    name: "Dishwashing Liquid (Sunlight / Morning Fresh)",
    unit: "750ml Bottle",
    category: "Household & Toiletries",
    beforePrice: 950,
    afterPrice: 2500,
    source: "Konga & Supermarket Retail Survey (2026)",
    notes: "Standard 750ml kitchen dishwashing liquid bottle."
  },
  {
    id: "toilet-cleaner-450ml",
    name: "Toilet Bowl Cleaner (Hypo / Harpic)",
    unit: "450ml–500ml Bottle",
    category: "Household & Toiletries",
    beforePrice: 1100,
    afterPrice: 3000,
    source: "CHO Food Warehouse & Supermarket Survey (2026)",
    notes: "Standard angled-neck toilet disinfectant bottle."
  },
  {
    id: "insecticide-spray-300ml",
    name: "Insecticide Aerosol Spray (Baygon / Raid / Mortein)",
    unit: "300ml Can",
    category: "Household & Toiletries",
    beforePrice: 1300,
    afterPrice: 3600,
    source: "Supermarket & Neighborhood Provision Store Survey (2026)",
    notes: "Standard 300ml mosquito and crawling insect spray."
  },
  {
    id: "mosquito-coil-pack",
    name: "Mosquito Repellent Coils",
    unit: "1 Box (10 Coils)",
    category: "Household & Toiletries",
    beforePrice: 300,
    afterPrice: 850,
    source: "Neighborhood Retail & Open Market Survey (2026)",
    notes: "Standard box of 10 slow-burning coils."
  },
  {
    id: "hand-sanitizer-500ml",
    name: "Hand & Surface Sanitizer (2Sure)",
    unit: "500ml Pump Bottle",
    category: "Household & Toiletries",
    beforePrice: 1200,
    afterPrice: 2940,
    source: "Martking & Pharmacy Retail Survey (2026)",
    notes: "500ml alcohol-based sanitizer pump bottle."
  },

  // --- HOUSEHOLD & TOILETRIES: HOME & KITCHEN HARDWARE ---
  {
    id: "gas-cylinder-6kg-empty",
    name: "6kg Cooking Gas Cylinder (Empty Tank + Burner)",
    unit: "1 Complete Camp Gas Unit",
    category: "Household & Toiletries",
    beforePrice: 14500,
    afterPrice: 38000,
    source: "Jumia & Gas Hardware Dealer Survey (2026)",
    notes: "Standard 6kg steel cylinder with burner top; 12.5kg empty cylinders run ₦45,000–₦60,000."
  },
  {
    id: "rechargeable-standing-fan-18",
    name: "18-Inch Rechargeable Standing Fan (AC/DC)",
    unit: "1 Complete Unit",
    category: "Household & Toiletries",
    beforePrice: 38000,
    afterPrice: 88000,
    source: "Power Deluxe Price List & Electronics Market Survey (Nov 2026)",
    notes: "Standard 18-inch AC/DC rechargeable fan with built-in battery."
  },
  {
    id: "kitchen-blender-1-5l",
    name: "Electric Kitchen Blender (1.5L Jar)",
    unit: "1 Unit",
    category: "Household & Toiletries",
    beforePrice: 9500,
    afterPrice: 23000,
    source: "Power Deluxe Price List & Appliance Market Survey (Nov 2026)",
    notes: "Entry-to-mid-tier 1.5L household blender with dry mill."
  },
  {
    id: "led-rechargeable-bulb",
    name: "Rechargeable Emergency LED Bulb (15W)",
    unit: "1 Bulb",
    category: "Household & Toiletries",
    beforePrice: 1200,
    afterPrice: 3200,
    source: "Electrical & Neighborhood Hardware Survey (2026)",
    notes: "15W AC/DC battery-backup bulb."
  },
  // --- CURRENCY & FINANCE (MAJOR CURRENCIES) ---
  {
    id: "usd-ngn-parallel",
    name: "US Dollar (Parallel / Black Market)",
    unit: "$1 USD",
    category: "Currency & Finance",
    beforePrice: 755.00,
    afterPrice: 1435.00,
    source: "AbokiFX / Lagos Parallel Market Survey (May 2023 vs. Dec 2026)",
    notes: "Open street/BDC cash rate; reflects the narrowing gap after FX unification."
  },
  {
    id: "gbp-ngn",
    name: "British Pound Sterling (Official Rate)",
    unit: "£1 GBP",
    category: "Currency & Finance",
    beforePrice: 575.00,
    afterPrice: 1805.03,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "CBN official window rate for UK Pound Sterling."
  },
  {
    id: "eur-ngn",
    name: "Euro (Official Rate)",
    unit: "€1 EUR",
    category: "Currency & Finance",
    beforePrice: 498.00,
    afterPrice: 1507.44,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "CBN official window rate for European Union Euro."
  },
  {
    id: "cad-ngn",
    name: "Canadian Dollar (Cross / Official Rate)",
    unit: "C$1 CAD",
    category: "Currency & Finance",
    beforePrice: 342.00,
    afterPrice: 990.00,
    source: "CBN / International FX Cross-Rate Benchmark (May 2023 vs. Dec 2026)",
    notes: "Widely tracked by Nigerian students, immigrants, and diaspora families."
  },
  {
    id: "cny-ngn",
    name: "Chinese Yuan / Renminbi (Official Rate)",
    unit: "¥1 CNY / RMB",
    category: "Currency & Finance",
    beforePrice: 65.80,
    afterPrice: 207.22,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "Key import trade currency for Nigerian electronics, machinery, and wholesale traders."
  },
  {
    id: "chf-ngn",
    name: "Swiss Franc (Official Rate)",
    unit: "CHF 1",
    category: "Currency & Finance",
    beforePrice: 514.00,
    afterPrice: 1641.05,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "CBN published reference rate for the Swiss Franc."
  },
  {
    id: "sar-ngn",
    name: "Saudi Riyal (Official Rate)",
    unit: "SAR 1",
    category: "Currency & Finance",
    beforePrice: 124.00,
    afterPrice: 367.90,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "Relevant for Hajj/Umrah travel and Middle East trade."
  },
  {
    id: "zar-ngn",
    name: "South African Rand (Official Rate)",
    unit: "R1 ZAR",
    category: "Currency & Finance",
    beforePrice: 23.60,
    afterPrice: 79.63,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "CBN official reference rate for the South African Rand."
  },
  {
    id: "jpy-ngn",
    name: "Japanese Yen (Official Rate)",
    unit: "¥1 JPY",
    category: "Currency & Finance",
    beforePrice: 3.32,
    afterPrice: 8.64,
    source: "Central Bank of Nigeria (CBN) Official Rate (May 2023 vs. Dec 2026)",
    notes: "CBN official reference rate per single Yen (1,000 Yen ≈ ₦8,640 vs. ₦3,320 pre-May 2023)."
  },
  // --- EDUCATION ---
  {
    id: "jamb-utme-pin",
    name: "JAMB UTME Registration (Without Mock)",
    unit: "1 Candidate e-PIN + Service Charges",
    category: "Education",
    beforePrice: 4700,
    afterPrice: 7200,
    source: "JAMB Official Registration Guidelines (2023 vs. 2026)",
    notes: "Core UTME application fee remained ₦3,500, while reading text and CBT centre service charges pushed total e-PIN cost to ₦7,200 (₦8,700 with Mock)."
  },
  {
    id: "waec-ssce-fee",
    name: "WAEC WASSCE Registration (School Candidate)",
    unit: "1 Candidate Entry",
    category: "Education",
    beforePrice: 18000,
    afterPrice: 27000,
    source: "WAEC / Secondary School Registration Benchmarks (2023 vs. 2026)",
    notes: "Standard 2026 school candidate fee was ₦27,000 (excluding school admin charges and ₦5,000 result checker PIN)."
  },
  {
    id: "neco-ssce-fee",
    name: "NECO SSCE Internal Registration",
    unit: "1 Candidate Entry",
    category: "Education",
    beforePrice: 11350,
    afterPrice: 30000,
    source: "National Examinations Council (NECO) Fee Schedule (2023 vs. 2026)",
    notes: "Base registration fee rose to ₦30,000 (₦33,800 with mandatory 4-figure table and waterproof certificate jacket)."
  },
  {
    id: "federal-uni-fees-avg",
    name: "Federal University Annual Charges (Returning Undergraduate)",
    unit: "1 Academic Session",
    category: "Education",
    beforePrice: 25000,
    afterPrice: 95000,
    source: "Federal University Bursary Schedules (UNILAG, UNIBEN, UI, UNN Benchmarks)",
    notes: "Tuition remains officially free, but mandatory municipal, lab, and utility charges rose across federal universities (fresh science/medical students pay ₦115,000–₦220,000)."
  },
  {
    id: "state-uni-fees-avg",
    name: "State University Tuition & Charges (Average)",
    unit: "1 Academic Session",
    category: "Education",
    beforePrice: 65000,
    afterPrice: 175000,
    source: "State University Fee Schedules (LASU, DELSU, OOU, RSU Benchmarks)",
    notes: "Typical annual undergraduate charges across state-owned universities."
  },
  {
    id: "private-uni-fees-avg",
    name: "Private University Tuition (Mid-Tier Average)",
    unit: "1 Academic Session",
    category: "Education",
    beforePrice: 750000,
    afterPrice: 1650000,
    source: "Private University Fee Schedules (2023 vs. 2026)",
    notes: "Mid-tier private university annual fees; top-tier institutions range from ₦2.5M to ₦6M."
  },
  {
    id: "exercise-book-80-leaves",
    name: "80-Leaves Higher Education Exercise Book",
    unit: "1 Dozen (12 Books)",
    category: "Education",
    beforePrice: 2400,
    afterPrice: 6600,
    source: "Stationery & Bookshop Retail Survey (2026)",
    notes: "Driven by imported paper and printing costs."
  },

  // --- SALARIES & WAGES ---
  {
    id: "national-minimum-wage",
    name: "National Minimum Wage (Federal & Private Floor)",
    unit: "Per Month",
    category: "Salaries & Wages",
    beforePrice: 30000,
    afterPrice: 70000,
    source: "National Minimum Wage (Amendment) Act 2024",
    notes: "Signed into law July 29, 2024 (+133.3%), shortening the mandatory review cycle from 5 years to 3 years."
  },
  {
    id: "nysc-monthly-allowance",
    name: "NYSC Corps Member Monthly Allowance (Allawee)",
    unit: "Per Month",
    category: "Salaries & Wages",
    beforePrice: 33000,
    afterPrice: 77000,
    source: "Federal Ministry of Youth Development / NYSC (Implemented March 2025)",
    notes: "Set at 110% of the ₦70,000 national minimum wage; paid uniformly to all serving corps members."
  },
  {
    id: "federal-civil-service-gl01",
    name: "Federal Civil Service Entry Level (CONPSS GL 01 Step 1)",
    unit: "Per Month",
    category: "Salaries & Wages",
    beforePrice: 30000,
    afterPrice: 77500,
    source: "National Salaries, Incomes and Wages Commission (NSIWC Circular 2024)",
    notes: "Revised federal consolidated public service minimum structure (₦930,000 per annum)."
  },
  {
    id: "entry-level-graduate-private",
    name: "Private Sector Entry-Level Graduate Pay (Mid-Size Firm)",
    unit: "Per Month",
    category: "Salaries & Wages",
    beforePrice: 80000,
    afterPrice: 150000,
    source: "Nigerian HR & Salary Benchmark Surveys (2023 vs. 2026)",
    notes: "Typical formal entry-level range in Lagos/Abuja sits around ₦120,000–₦200,000, lagging behind inflation."
  },
  {
    id: "artisanal-daily-labourer",
    name: "Daily Construction / Artisanal Labour Wage",
    unit: "Per Day",
    category: "Salaries & Wages",
    beforePrice: 3500,
    afterPrice: 8000,
    source: "Building Site & Artisanal Labour Survey (2026)",
    notes: "Daily cash pay for skilled masons, carpenters, and site labourers."
  }
];