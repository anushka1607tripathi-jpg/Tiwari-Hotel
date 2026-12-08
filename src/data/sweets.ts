export type SweetCategory = 'All' | 'Burfi' | 'Laddu' | 'Khoya & Mawa' | 'Traditional';

export type SweetVisualKey =
  | 'mawa-roll'
  | 'magaj-laddu'
  | 'badam-barfi'
  | 'mawa-peda'
  | 'gujiya-mava-barfi'
  | 'kala-jamun'
  | 'milk-cake'
  | 'motichoor-laddu'
  | 'khoya-burfi'
  | 'kaju-burfi'
  | 'khoya-pista-burfi';

export interface SweetItem {
  id: string;
  name: string;
  price: number;
  weight: string;
  primaryCategory: Exclude<SweetCategory, 'All'>;
  categories: Exclude<SweetCategory, 'All'>[];
  description: string;
  visualKey: SweetVisualKey;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  isPopular?: boolean;
}

export const SHOP_INFO = {
  name: 'Tiwari Hotel',
  subtitle: 'Bada Fuhara, Jabalpur',
  address: 'Tiwari Hotel, Bada Fuhara, In Front of Hanuman Mandir, Jabalpur, Madhya Pradesh – 482002',
  shortAddress: 'Bada Fuhara, In Front of Hanuman Mandir, Jabalpur',
  hours: '9:00 AM – 12:00 AM (Midnight)',
  hoursDetail: '9:00 AM – 12:00 AM (Midnight) | Open All Days',
  phoneDisplay: '+91 96308 85063',
  phoneHref: 'tel:+919630885063',
  whatsappNumber: '919630885063',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Tiwari+Hotel+Bada+Fuhara+In+Front+of+Hanuman+Mandir+Jabalpur+Madhya+Pradesh+482002',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Bada+Fuhara+Hanuman+Mandir+Jabalpur+Madhya+Pradesh+482002&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_assorted_mithai_1796689033661.jpg',
  alt: 'Assorted traditional Indian mithai on an antique brass platter including Kaju Burfi, Motichoor Laddu, Khoya Pista Burfi, Mawa Peda, and Kala Jamun',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/mithai_preparation_craft_1796689035407.jpg',
  alt: 'Traditional Indian sweet preparation simmering fresh milk khoya with saffron and pure desi ghee in a heavy brass kadhai',
};

export const GIFTING_IMAGE = {
  src: '/src/assets/images/gifting_burgundy_box_1796689034777.jpg',
  alt: 'Royal burgundy and gold festive Indian mithai gift box filled with Kaju Burfi, Pista Burfi, Motichoor Laddu, and Mawa Rolls',
};

export const GALLERY_ITEMS = [
  {
    id: 'gallery-img-1',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_5.22.30_AM_c93899d4.jpeg',
    alt: 'Tiwari Hotel glass sweet counter showcasing silver-leaf Khoya Burfi, Kaju Burfi, and Motichoor Laddus',
    category: 'The Shop Counter',
    title: 'Tiwari Hotel Glass Counter Display',
    caption: 'Fresh trays of dry-fruit Khoya Burfi, Kaju Burfi, and Motichoor Boondi Laddu at Bada Fuhara.',
  },
  {
    id: 'gallery-img-2',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_5.20.14_AM_dd1980f3.jpeg',
    alt: 'Freshly arranged Mawa Peda, silver-varq Barfi, Milk Cake, and Laddus inside Tiwari Hotel display',
    category: 'Product Displays',
    title: 'Morning Mawa & Barfi Showcase',
    caption: 'Hand-pressed Mawa Pedas, Badam Barfi, and layered Milk Cake arranged fresh each morning.',
  },
  {
    id: 'gallery-img-3',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_5.20.15_AM_bd710da3.jpeg',
    alt: 'Illuminated traditional Indian mithai showcase at Tiwari Hotel Bada Fuhara',
    category: 'Product Displays',
    title: 'Evening Prasad & Mithai Showcase',
    caption: 'Traditional mithai platters stocked fresh in front of Hanuman Mandir until midnight.',
  },
  {
    id: 'gallery-img-4',
    src: '/src/assets/images/mithai_preparation_craft_1796689035407.jpg',
    alt: 'Slow-simmered fresh milk khoya and saffron being prepared in a brass kadhai with pure desi ghee',
    category: 'Sweet Preparation',
    title: 'Slow-Simmered Khoya Preparation',
    caption: 'Fresh milk khoya and aromatic saffron cooked carefully in pure desi ghee.',
  },
  {
    id: 'gallery-img-5',
    src: '/src/assets/images/hero_assorted_mithai_1796689033661.jpg',
    alt: 'Assorted varieties of traditional Indian sweets including Kaju Burfi, Motichoor Laddu, Pista Burfi, and Kala Jamun',
    category: 'Mithai Varieties',
    title: 'Assorted Traditional Mithai Platter',
    caption: 'Classic flavours spanning silver-leaf burfis, saffron laddus, pedas, and syrupy jamuns.',
  },
  {
    id: 'gallery-img-6',
    src: '/src/assets/images/gifting_burgundy_box_1796689034777.jpg',
    alt: 'Royal burgundy and gold assorted mithai gift box and festive hamper',
    category: 'Festive Gifting',
    title: 'Festive Gift Boxes & Assortments',
    caption: 'Elegant assortments prepared for family celebrations, pujas, weddings, and festive gifting.',
  },
];

export const MENU_CATEGORIES: SweetCategory[] = [
  'All',
  'Burfi',
  'Laddu',
  'Khoya & Mawa',
  'Traditional',
];

export const SWEETS_MENU: SweetItem[] = [
  {
    id: 'mawa-roll',
    name: 'Mawa Roll',
    price: 350,
    weight: '500 g',
    primaryCategory: 'Khoya & Mawa',
    categories: ['Khoya & Mawa', 'Traditional'],
    description: 'Slow-simmered milk khoya spirals layered with green cardamom and crushed pistachios.',
    visualKey: 'mawa-roll',
    imageSrc: '/src/assets/images/crop_mawa_roll.jpg',
    imageAlt: 'Traditional Mawa Roll dusted with crushed green pistachios',
    imagePosition: 'object-center',
  },
  {
    id: 'magaj-laddu',
    name: 'Magaj Laddu',
    price: 280,
    weight: '500 g',
    primaryCategory: 'Laddu',
    categories: ['Laddu', 'Traditional'],
    description: 'Coarse gram flour slow-roasted in pure desi ghee with crunchy melon seeds.',
    visualKey: 'magaj-laddu',
    imageSrc: '/src/assets/images/single_magaj_laddu.jpg',
    imageAlt: 'Golden desi ghee Magaj Laddu garnished with melon seeds and pistachios',
    imagePosition: 'object-center',
  },
  {
    id: 'badam-barfi',
    name: 'Badam Barfi',
    price: 320,
    weight: '500 g',
    primaryCategory: 'Burfi',
    categories: ['Burfi'],
    description: 'Rich almond fudge delicately infused with saffron and topped with slivered almonds.',
    visualKey: 'badam-barfi',
    imageSrc: '/src/assets/images/single_badam_barfi_1796689725248.jpg',
    imageAlt: 'Badam Barfi topped with slivered almonds and saffron strands',
    imagePosition: 'object-center',
  },
  {
    id: 'mawa-peda',
    name: 'Mawa Peda',
    price: 340,
    weight: '500 g',
    primaryCategory: 'Khoya & Mawa',
    categories: ['Khoya & Mawa', 'Traditional'],
    description: 'Classic temple-style hand-pressed mawa rounds kissed with green cardamom and kesar.',
    visualKey: 'mawa-peda',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_6.14.54_AM_28123b24.jpeg',
    imageAlt: 'Traditional hand-pressed Mawa Peda garnished with pistachio slivers and saffron on a brass platter',
    imagePosition: 'object-center',
  },
  {
    id: 'gujiya-mava-barfi',
    name: 'Gujiya Mava Barfi',
    price: 360,
    weight: '500 g',
    primaryCategory: 'Burfi',
    categories: ['Burfi', 'Khoya & Mawa'],
    description: 'Festive mawa delicacy folded with dry fruits, khoya, and aromatic cardamom.',
    visualKey: 'gujiya-mava-barfi',
    imageSrc: '/src/assets/images/single_gujiya_mava_barfi_1796689726244.jpg',
    imageAlt: 'Gujiya Mava Barfi garnished with crushed pistachios and saffron',
    imagePosition: 'object-center',
  },
  {
    id: 'kala-jamun',
    name: 'Kala Jamun',
    price: 360,
    weight: '500 g',
    primaryCategory: 'Traditional',
    categories: ['Traditional', 'Khoya & Mawa'],
    description: 'Caramelized dark khoya dumplings steeped warm in cardamom-scented sugar syrup.',
    visualKey: 'kala-jamun',
    imageSrc: '/src/assets/images/single_kala_jamun_1796689723957.jpg',
    imageAlt: 'Glistening dark caramelized Kala Jamun in cardamom syrup with pistachios',
    imagePosition: 'object-center',
    isPopular: true,
  },
  {
    id: 'milk-cake',
    name: 'Milk Cake',
    price: 370,
    weight: '500 g',
    primaryCategory: 'Traditional',
    categories: ['Traditional', 'Khoya & Mawa'],
    description: 'Grainy, slow-caramelized traditional kalakand with a warm golden-brown centre.',
    visualKey: 'milk-cake',
    imageSrc: '/assets/aistudio/milk_cake_302abf82.jpeg',
    imageAlt: 'Traditional caramelized golden-brown Milk Cake slices garnished with pistachios',
    imagePosition: 'object-center',
  },
  {
    id: 'motichoor-boondi-laddu',
    name: 'Motichoor Boondi Laddu',
    price: 280,
    weight: '500 g',
    primaryCategory: 'Laddu',
    categories: ['Laddu', 'Traditional'],
    description: 'Tiny pearl boondi fried in pure desi ghee, ideal for Hanuman Mandir prasad & celebrations.',
    visualKey: 'motichoor-laddu',
    imageSrc: '/src/assets/images/single_motichoor_laddu_1796689723522.jpg',
    imageAlt: 'Saffron Motichoor Boondi Laddu garnished with melon seeds and pistachios',
    imagePosition: 'object-center',
    isPopular: true,
  },
  {
    id: 'khoya-burfi',
    name: 'Khoya Burfi',
    price: 370,
    weight: '500 g',
    primaryCategory: 'Khoya & Mawa',
    categories: ['Khoya & Mawa', 'Burfi'],
    description: 'Signature melt-in-mouth fresh khoya squares crafted from pure full-cream milk.',
    visualKey: 'khoya-burfi',
    imageSrc: '/assets/aistudio/burfi_f449af80.jpeg',
    imageAlt: 'Fresh Khoya Burfi cubes stacked neatly with pistachio and saffron garnish',
    imagePosition: 'object-center',
    isPopular: true,
  },
  {
    id: 'kaju-burfi',
    name: 'Kaju Burfi',
    price: 660,
    weight: '500 g',
    primaryCategory: 'Burfi',
    categories: ['Burfi', 'Traditional'],
    description: 'Silky diamond-cut cashew fudge finished with delicate edible silver varq.',
    visualKey: 'kaju-burfi',
    imageSrc: '/src/assets/images/single_kaju_burfi_1796689723681.jpg',
    imageAlt: 'Diamond-cut Kaju Burfi finished with edible silver varq',
    imagePosition: 'object-center',
    isPopular: true,
  },
  {
    id: 'khoya-pista-burfi',
    name: 'Khoya Pista Burfi',
    price: 440,
    weight: '500 g',
    primaryCategory: 'Burfi',
    categories: ['Burfi', 'Khoya & Mawa'],
    description: 'Velvety khoya fudge generously studded with emerald green roasted pistachios.',
    visualKey: 'khoya-pista-burfi',
    imageSrc: '/src/assets/images/single_khoya_pista_burfi_1796689725104.jpg',
    imageAlt: 'Creamy Khoya Pista Burfi studded with roasted green pistachios',
    imagePosition: 'object-center',
  },
];
