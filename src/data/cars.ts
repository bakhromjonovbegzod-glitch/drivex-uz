export interface Car {
  id: string;
  name: string;
  subtitle: string;
  category: 'supercars' | 'luxury' | 'sports' | 'suvs' | 'electric';
  price: number;
  formattedPrice: string;
  horsepower: number;
  acceleration: number; // 0-100 km/h in sec
  topSpeed: number; // km/h
  engine: string;
  transmission: string;
  drivetrain: string;
  fuelConsumption: string;
  weight: string;
  image: string;
  gallery: string[];
  interiorGallery: string[];
  description: string;
  features: string[];
  badge?: string;
  colorHex: string;
}

export const CARS_DATA: Car[] = [
  {
    id: 'bmw-m5-competition',
    name: 'BMW M5 Competition',
    subtitle: 'M TwinPower Turbo V8 Luxury Super Sedan',
    category: 'luxury',
    price: 135000,
    formattedPrice: '$135,000',
    horsepower: 625,
    acceleration: 3.3,
    topSpeed: 305,
    engine: '4.4L V8 M TwinPower Turbo',
    transmission: '8-bosqichli M Steptronic Drivelogic',
    drivetrain: 'M xDrive to\'liq uzatma tizimi',
    fuelConsumption: '10.8 L / 100 km',
    weight: '1,895 kg',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'BMW M5 Competition har qanday sinovda tengsiz quvvat va biznes-klass hashamatini birlashtiradi. M xDrive intellektual to\'liq tortuvchi tizimi bilan boshqaruv mukammal darajaga yetkazilgan.',
    features: [
      'M Carbon keramik tormoz tizimi',
      'Bowers & Wilkins Diamond Surround audio tizimi',
      'Laserlight dinamik adaptiv faralar',
      'M Dynamic Mode va 2WD drift rejimi',
      'Head-up Displey poyga grafikasi bilan'
    ],
    badge: 'M POWER FLAGSHIP',
    colorHex: '#1677FF'
  },
  {
    id: 'bmw-m4-competition',
    name: 'BMW M4 Competition',
    subtitle: 'High-Performance Coupe with Pure M DNA',
    category: 'sports',
    price: 108000,
    formattedPrice: '$108,000',
    horsepower: 510,
    acceleration: 3.5,
    topSpeed: 290,
    engine: '3.0L Qator 6-silindrli TwinPower',
    transmission: '8-bosqichli M Steptronic',
    drivetrain: 'M xDrive / Orqa uzatma tanlovi',
    fuelConsumption: '9.8 L / 100 km',
    weight: '1,725 kg',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'Yovvoyi tabiat va sport poygasi his-tuyg\'usi. BMW M4 aerodinamik detallari va yengil uglerod tolalari (Carbon Fiber) bilan haqiqiy trek hayajonini kafolatlaydi.',
    features: [
      'M Carbon paqirsimon sport o\'rindiqlari',
      'Aktiv M Differensial',
      'Harman Kardon premium tovush',
      'M Drive Professional tahlilchisi'
    ],
    badge: 'TRACK BEAST',
    colorHex: '#00d2ff'
  },
  {
    id: 'mercedes-amg-gt',
    name: 'Mercedes-Benz AMG GT',
    subtitle: 'V8 Biturbo Handcrafted German Masterpiece',
    category: 'sports',
    price: 175000,
    formattedPrice: '$175,000',
    horsepower: 585,
    acceleration: 3.2,
    topSpeed: 315,
    engine: '4.0L Handcrafted AMG V8 Biturbo',
    transmission: 'AMG SPEEDSHIFT MCT 9G',
    drivetrain: 'AMG Performance 4MATIC+',
    fuelConsumption: '12.4 L / 100 km',
    weight: '1,970 kg',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'Affalterbach ustalari tomonidan qo\'lda yig\'ilgan V8 dvigateli va hayratlanarli dizayn. AMG GT – bu kuch, qulaylik va texnologiyaning eng cho\'qqisi.',
    features: [
      'Faol orqa g\'ildirak burilish boshqaruvi',
      'AMG ACTIVE RIDE CONTROL pnevmo-podveskasi',
      'Burmester High-End 3D akustikasi',
      'Aerodinamik elektron qanot'
    ],
    badge: 'AMG ICON',
    colorHex: '#0052cc'
  },
  {
    id: 'porsche-911-turbo-s',
    name: 'Porsche 911 Turbo S',
    subtitle: 'The Benchmark of Precision and Engineering',
    category: 'supercars',
    price: 230000,
    formattedPrice: '$230,000',
    horsepower: 650,
    acceleration: 2.7,
    topSpeed: 330,
    engine: '3.8L Twin-Turbo Boxer 6',
    transmission: '8-bosqichli Porsche Doppelkupplung (PDK)',
    drivetrain: 'Porsche Traction Management (PTM) AWD',
    fuelConsumption: '11.1 L / 100 km',
    weight: '1,640 kg',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1800&q=85'
    ],
    description: '2.7 soniyada 100 km/soat tezlik. Afsonaviy Boxer dvigateli va PDK uzatmasi har bir soniyada hayratlantiradi. Har kuni haydash mumkin bo\'lgan eng tezkor superkar.',
    features: [
      'Porsche Ceramic Composite Brake (PCCB)',
      'Sport Chrono paketi va Mode switch',
      'Porsche Dynamic Chassis Control (PDCC)',
      'PASM sport osmasi (-10 mm)'
    ],
    badge: 'SPEED LEGEND',
    colorHex: '#2563eb'
  },
  {
    id: 'lamborghini-huracan-evo',
    name: 'Lamborghini Huracán EVO',
    subtitle: 'Naturally Aspirated V10 Italian Thoroughbred',
    category: 'supercars',
    price: 295000,
    formattedPrice: '$295,000',
    horsepower: 640,
    acceleration: 2.9,
    topSpeed: 325,
    engine: '5.2L Atmosferali V10 90°',
    transmission: '7-bosqichli LDF qo\'sh tirkashli',
    drivetrain: 'Elektron boshqariladigan to\'liq uzatma',
    fuelConsumption: '13.9 L / 100 km',
    weight: '1,422 kg',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'Atmosferali 5.2 litrli V10 motorining gumburlashi hech narsaga teng kelmaydi. Lamborghini Dinamica Veicolo Integrata (LDVI) sun\'iy aqli harakatni oldindan hisoblaydi.',
    features: [
      'Lamborghini Dinamica Veicolo Integrata (LDVI)',
      'To\'rt g\'ildirak boshqaruvi (All-Wheel Steering)',
      'Forged Composites uglerod tolalari',
      'Titanium klapanlar'
    ],
    badge: 'V10 ROAR',
    colorHex: '#3b82f6'
  },
  {
    id: 'audi-rs7-sportback',
    name: 'Audi RS7 Sportback',
    subtitle: 'Twin-Turbo V8 Dominance in a Sleek Fastback',
    category: 'luxury',
    price: 145000,
    formattedPrice: '$145,000',
    horsepower: 600,
    acceleration: 3.6,
    topSpeed: 305,
    engine: '4.0L TFSI Twin-Turbo V8 MHEV',
    transmission: '8-bosqichli Tiptronic DSP',
    drivetrain: 'quattro doimiy to\'liq uzatma',
    fuelConsumption: '11.5 L / 100 km',
    weight: '2,065 kg',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'Tajovuzkor RS dizayni va keng fastbek korpusi. Audi RS7 sport avtomobili tezligini va oilaviy avtomobil qulayligini bitta ulug\'vor siluetda birlashtiradi.',
    features: [
      'quattro sport differensiali',
      'RS sport pnevmatik podveskasi',
      'HD Matrix LED va Audi Laser Light',
      'Valcona charm sport o\'rindiqlar'
    ],
    badge: 'QUATTRO BEAST',
    colorHex: '#60a5fa'
  },
  {
    id: 'porsche-taycan-turbo-s',
    name: 'Porsche Taycan Turbo S',
    subtitle: 'Electric Hyper-Performance with 800V Architecture',
    category: 'electric',
    price: 195000,
    formattedPrice: '$195,000',
    horsepower: 761,
    acceleration: 2.8,
    topSpeed: 260,
    engine: 'Dual Permanent Magnet Synchronous Motors',
    transmission: '2-bosqichli orqa o\'q uzatmasi',
    drivetrain: 'All-Wheel Drive Electric',
    fuelConsumption: '22.0 kWh / 100 km (Elektr)',
    weight: '2,295 kg',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'Kelajak bugun keldi. 800 voltli kuchli elektr arxitekturasi, 761 ot kuchi va bir zumda yetib keluvchi maksimal aylanma moment.',
    features: [
      '800 voltli tez zaryad tizimi (5-80% 22 daqiqada)',
      'Porsche Electric Sport Sound',
      'Orqa o\'qni burish va Plus rul boshqaruvi',
      'Kavisli 16.8 dyuymli raqamli displey'
    ],
    badge: 'ELECTRIC APEX',
    colorHex: '#38bdf8'
  },
  {
    id: 'lamborghini-urus-performante',
    name: 'Lamborghini Urus Performante',
    subtitle: 'Super Sports Utility Vehicle of the Century',
    category: 'suvs',
    price: 260000,
    formattedPrice: '$260,000',
    horsepower: 666,
    acceleration: 3.3,
    topSpeed: 306,
    engine: '4.0L V8 Twin-Turbochargers',
    transmission: '8-bosqichli avtomat uzatma',
    drivetrain: 'Doimiy to\'liq uzatma va Torsen diff',
    fuelConsumption: '14.1 L / 100 km',
    weight: '2,150 kg',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1800&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1800&q=85'
    ],
    interiorGallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85'
    ],
    description: 'Dunyodagi eng tezkor va tajovuzkor SUV. Uglerod tolasidan yasalgan kapot va Akrapovič titan egzoz tizimi bilan har bir sayohat poygaga aylanadi.',
    features: [
      'Akrapovič standart yengil titan egzozi',
      'Rally rejimi va sport pnevmo osmasi',
      'Uglerod tolasidan yengillashtirilgan korpus',
      '23-dyuymli yengil qotishmali g\'ildiraklar'
    ],
    badge: 'SUPER SUV',
    colorHex: '#0284c7'
  }
];

export const CATEGORIES = [
  {
    id: 'all',
    name: 'Barcha Mashinalar',
    count: 8,
    desc: 'Bizning butun premium avtoparkimiz'
  },
  {
    id: 'supercars',
    name: 'Superkarlar',
    count: 2,
    desc: 'Trek va cheksiz tezlik uchun yaratilgan avtomobillar',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'luxury',
    name: 'Lyuks Sedanlar',
    count: 2,
    desc: 'Oliy darajadagi qulaylik va beqiyos quvvat uyg\'unligi',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'sports',
    name: 'Sport Kupe',
    count: 2,
    desc: 'Aniq boshqaruv va agressiv dinamika',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'suvs',
    name: 'Premum SUV',
    count: 1,
    desc: 'Har qanday yo\'lda g\'alaba qozonuvchi qudrat',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'electric',
    name: 'Elektr Avtomobillar',
    count: 1,
    desc: 'Nol emissiya, maksimal tezlanish va kelajak texnologiyasi',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=85'
  }
];
