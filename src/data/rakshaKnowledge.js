/**
 * Raksha Chatbot — Central Configuration & Knowledge Base
 * Edit this file to easily update Raksha's personality, products, recipes, FAQs, and quick actions.
 */

export const RAKSHA_DEFAULT_CONFIG = {
  botName: 'Raksha',
  tagline: 'Sobako Heritage Assistant',
  avatar: '/assets/raksha-bot-icon.png?v=3',
  status: 'online', // 'online' | 'away'
  welcomeMessage:
    'Ayubowan! I’m Raksha, your Sobako heritage assistant. Ask me about traditional Sri Lankan rice, herbal kenda, recipes, orders, or B2B exports — or tap a quick option below!',
  showGreetingBubble: true,
  greetingBubbleText: 'Need help choosing a rice or kenda? Ask Raksha!',
  typingDelayMs: 420,
  showQuickReplies: true,
  supportPhone: '+94 11 284 5678',
  supportEmail: 'hello@sobako.lk',
  exportEmail: 'exports@sobako.lk',
  whatsapp: '+94 77 456 7890',
};

export const RAKSHA_QUICK_PROMPTS = [
  'Best rice for diabetics?',
  'Show herbal kenda',
  'How to cook porridge?',
  'Check my cart',
  'B2B & Export inquiry',
  'Where to buy Sobako?',
];

export const RAKSHA_PRODUCTS = [
  {
    id: 'p-1',
    title: 'Rice Mix Porridge Sri Lanka',
    subtitle: 'Nutritious Rice Blend',
    category: 'Rice Porridge',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-2.png',
    tags: ['porridge', 'breakfast', 'kids', 'family', 'energy', 'easy', 'rice mix'],
    benefits: 'Balanced everyday nutrition for kids and adults. Ready in 10 minutes.',
  },
  {
    id: 'p-2',
    title: 'Heenbovitiya Herbal Porridge',
    subtitle: 'Traditional Herbal Blend',
    category: 'Herbal Kenda',
    meta: '200g | 10 servings',
    price: 540,
    image: '/assets/pouch-cat-3.png',
    tags: ['herbal', 'kenda', 'heenbovitiya', 'liver', 'detox', 'immunity', 'wellness'],
    benefits: 'Traditionally prized in Sri Lanka for liver wellness, gentle detox, and natural immunity.',
  },
  {
    id: 'p-3',
    title: 'Corn Rice Porridge Blend',
    subtitle: 'Wholesome Golden Grain',
    category: 'Rice Porridge',
    meta: '200g | 10 servings',
    price: 495,
    image: '/assets/pouch-cat-1.png',
    tags: ['corn', 'porridge', 'kids', 'energy', 'breakfast', 'fibre'],
    benefits: 'Naturally sweet, fibre-rich golden corn and heritage rice blend loved by children.',
  },
  {
    id: 'p-4',
    title: 'Suwandel Traditional Rice',
    subtitle: 'Aromatic Heirloom Rice',
    category: 'Traditional Rice',
    meta: '800g | 12 servings',
    price: 980,
    image: '/assets/pouch-cat-5.png',
    tags: ['suwandel', 'rice', 'aromatic', 'traditional', 'heirloom', 'diabetic', 'low gi', 'milk rice'],
    benefits: 'Fragrant white heirloom rice with a low glycemic profile — ideal for everyday meals and kiribath.',
  },
  {
    id: 'p-5',
    title: 'Kalu Heenati Porridge Mix',
    subtitle: 'Antioxidant Whole Grain',
    category: 'Herbal Kenda',
    meta: '200g | 10 servings',
    price: 560,
    image: '/assets/pouch-cat-4.png',
    tags: ['kalu heenati', 'diabetic', 'sugar', 'antioxidant', 'iron', 'weight loss', 'porridge', 'red rice'],
    benefits: 'Rich in iron, zinc, and antioxidants. Supports steady blood sugar and daily vitality.',
  },
  {
    id: 'p-6',
    title: 'Red Rice Heritage Porridge',
    subtitle: 'Unpolished Whole Grain',
    category: 'Rice Porridge',
    meta: '200g | 10 servings',
    price: 520,
    image: '/assets/pouch-cat-2.png',
    tags: ['red rice', 'diabetic', 'fibre', 'digestion', 'weight loss', 'heart'],
    benefits: 'Unpolished red bran preserves natural fibre for healthy digestion and sustained fullness.',
  },
  {
    id: 'p-7',
    title: 'Traditional Red Rice Flour',
    subtitle: 'Stone-Milled Heirloom Flour',
    category: 'Flours',
    meta: '400g | Family Pack',
    price: 620,
    image: '/assets/pouch-cat-6.png',
    tags: ['flour', 'string hoppers', 'pittu', 'roti', 'gluten free', 'red rice'],
    benefits: '100% pure stone-milled traditional red rice flour for soft string hoppers, pittu, and hoppers.',
  },
];

export const RAKSHA_HEALTH_GOALS = [
  {
    id: 'diabetic',
    label: 'Diabetic & Low-GI',
    query: 'Best rice for diabetics?',
    keywords: ['diabetic', 'diabetes', 'sugar', 'low gi', 'glycemic', 'blood sugar'],
    summary:
      'For steady blood sugar and low-GI meals, our unpolished heirloom varieties — **Kalu Heenati**, **Suwandel Traditional Rice**, and **Red Rice Heritage Porridge** — are the top choices.',
    productIds: ['p-5', 'p-4', 'p-6'],
  },
  {
    id: 'immunity',
    label: 'Immunity & Detox',
    query: 'Immunity and herbal detox',
    keywords: ['immunity', 'immune', 'detox', 'liver', 'herbal', 'kenda', 'kola kenda', 'wellness'],
    summary:
      'Our traditional Sri Lankan **Herbal Kenda** range blends fresh botanical leaves with heritage rice to naturally support immunity and gentle daily detox.',
    productIds: ['p-2', 'p-5'],
  },
  {
    id: 'kids',
    label: 'Kids & Family',
    query: 'Best options for kids and family breakfast',
    keywords: ['kids', 'child', 'children', 'baby', 'family', 'breakfast', 'morning'],
    summary:
      'For a wholesome, 10-minute family breakfast that kids genuinely enjoy, try our **Corn Rice Porridge Blend** or **Rice Mix Porridge Sri Lanka** — smooth, creamy, and naturally nutritious.',
    productIds: ['p-3', 'p-1'],
  },
  {
    id: 'digestion',
    label: 'Fibre & Digestion',
    query: 'High fibre for digestion and weight management',
    keywords: ['fibre', 'fiber', 'digestion', 'gut', 'weight', 'diet', 'slim', 'healthy'],
    summary:
      'Unpolished heritage grains retain their natural bran layer, making **Red Rice Heritage Porridge** and **Kalu Heenati Porridge Mix** excellent for gut health and lasting fullness.',
    productIds: ['p-6', 'p-5', 'p-7'],
  },
];

export const RAKSHA_FAQS = [
  {
    id: 'faq-cook',
    question: 'How do I prepare Sobako porridge / kenda?',
    keywords: ['cook', 'prepare', 'make', 'recipe', 'how to', 'boil', 'instructions', 'minutes'],
    answer:
      'Preparing Sobako porridge takes just 3 easy steps:\n1. Mix 2–3 tablespoons of Sobako porridge mix with 1 cup of water and stir smooth.\n2. Simmer gently for 8–10 minutes until creamy, stirring occasionally.\n3. Add thick coconut milk and a pinch of salt (or kithul jaggery for a sweet bowl) and serve warm!',
    action: { label: 'Explore Recipes', page: 'recipes' },
  },
  {
    id: 'faq-delivery',
    question: 'What are the delivery & shipping options?',
    keywords: ['delivery', 'shipping', 'ship', 'courier', 'days', 'free delivery', 'islandwide', 'colombo'],
    answer:
      'We offer islandwide delivery across Sri Lanka within 2–4 working days (1–2 days in Colombo & suburbs). Orders above **LKR 3,500** qualify for **Free Delivery**! International wholesale & export orders are handled via our B2B Export Desk.',
    action: { label: 'Shop Products', page: 'products' },
  },
  {
    id: 'faq-payment',
    question: 'What payment methods & installments do you accept?',
    keywords: ['pay', 'payment', 'mintpay', 'installment', 'card', 'cod', 'cash on delivery', 'visa', 'mastercard'],
    answer:
      'You can pay via **Visa / Mastercard**, **Cash on Delivery (COD)**, **Bank Transfer**, or split your purchase into **3 interest-free installments with Mintpay** on all Sobako products.',
    action: { label: 'View My Cart', page: 'cart' },
  },
  {
    id: 'faq-stores',
    question: 'Where can I buy Sobako in supermarkets?',
    keywords: ['supermarket', 'store', 'shop', 'where to buy', 'keells', 'cargills', 'arpico', 'glomark', 'spar', 'available'],
    answer:
      'Sobako products are available online right here and at leading supermarkets across Sri Lanka, including **Keells**, **Cargills Food City**, **Arpico Supercentre**, **Glomark**, and **SPAR**.',
    action: { label: 'Browse Online Store', page: 'products' },
  },
  {
    id: 'faq-b2b',
    question: 'Do you supply bulk, wholesale, or international exports?',
    keywords: ['b2b', 'export', 'wholesale', 'bulk', 'distributor', 'private label', 'oem', 'partner', 'quote', 'international'],
    answer:
      'Yes! Sobako exports Sri Lankan heirloom rice, herbal porridge mixes, and organic flours to global distributors, supermarkets, and private-label brands with full ISO/HACCP compliance and flexible MOQs.',
    action: { label: 'Open B2B & Export Hub', page: 'b2b' },
    openQuoteForm: true,
  },
  {
    id: 'faq-organic',
    question: 'Are Sobako products 100% natural and preservative-free?',
    keywords: ['natural', 'organic', 'preservative', 'chemical', 'gluten', 'vegan', 'authentic', 'ingredients'],
    answer:
      'Absolutely. Every Sobako product is **100% natural, preservative-free, and free from artificial flavours or colours**. Our heirloom grains are ethically sourced directly from Sri Lankan farming communities.',
    action: { label: 'Our Heritage Story', page: 'about' },
  },
  {
    id: 'faq-contact',
    question: 'How can I contact Sobako customer support?',
    keywords: ['contact', 'phone', 'call', 'email', 'whatsapp', 'support', 'help', 'address', 'location'],
    answer:
      'You can reach our team directly:\n• Phone: +94 11 284 5678\n• WhatsApp: +94 77 456 7890\n• Email: hello@sobako.lk\n• Export Desk: exports@sobako.lk\nOr send us a message on the Contact Us page.',
    action: { label: 'Go to Contact Us', page: 'contact' },
  },
];
