export type ProductCategory = 'all' | 'eggs' | 'poultry' | 'livestock';

export interface FarmProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  gradeSpec: string;
  packUnit: string;
  priceZar: number;
  wholesaleNote: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FlockBreed {
  id: string;
  breedName: string;
  purpose: string;
  housingSystem: string;
  keyMetrics: {label: string; value: string}[];
  summary: string;
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  focus: string;
}

export interface DeliveryCorridor {
  town: string;
  distanceKm: string;
  dispatchDays: string;
  routeNotes: string;
}

export const FARM_IMAGES = {
  hero: '/src/assets/images/hero_freestate_farm_1795768249982.jpg',
  eggs: '/src/assets/images/product_farm_eggs_1795768251232.jpg',
  poultryCuts: '/src/assets/images/product_poultry_cuts_1795768251167.jpg',
  flock: '/src/assets/images/animals_poultry_flock_1795768251545.jpg',
  chicks: '/src/assets/images/animals_hatchery_chicks_1795768251886.jpg',
  workers: '/src/assets/images/workers_farm_team_1795768251692.jpg',
};

export const HERO_METRICS = [
  {value: '18,400', label: 'Free-range & barn-raised birds'},
  {value: '34,000', label: 'Daily Grade A egg capacity'},
  {value: '1,780 m', label: 'Clarens highveld elevation'},
  {value: '48 hrs', label: 'Cold-chain Free State dispatch'},
];

export const FARM_PRODUCTS: FarmProduct[] = [
  {
    id: 'prod-eggs-extra-large',
    name: 'Highveld Free-Range Eggs (30-Tray)',
    category: 'eggs',
    categoryLabel: 'Table Eggs',
    gradeSpec: 'Grade A Extra Large · 59g–66g per egg',
    packUnit: '30 eggs / pulp tray',
    priceZar: 98,
    wholesaleNote: 'Bulk crate (180 eggs) from R560',
    description:
      'Rich amber-yolk brown and heritage speckled eggs gathered twice daily from Lohmann Brown hens foraging on natural Clarens kikuyu pasture and locally milled Free State yellow maize.',
    image: FARM_IMAGES.eggs,
    imageAlt: 'Fresh brown and speckled Free State free-range eggs in woven basket and kraft pulp cartons',
  },
  {
    id: 'prod-eggs-retail-dozen',
    name: 'Farmstead Retail Cartons (12-Pack)',
    category: 'eggs',
    categoryLabel: 'Table Eggs',
    gradeSpec: 'Grade A Large · 51g–58g per egg',
    packUnit: '12 eggs / stamped carton',
    priceZar: 44,
    wholesaleNote: 'Case of 15 cartons at R615',
    description:
      'Candled, UV-sanitized, and date-stamped at our Clarens grading room for Eastern Free State grocers, guest lodges, and farm stalls.',
    image: FARM_IMAGES.eggs,
    imageAlt: 'Stamped 12-egg natural kraft cartons filled with fresh highveld brown eggs',
  },
  {
    id: 'prod-whole-dressed-chicken',
    name: 'Pasture-Raised Whole Chicken',
    category: 'poultry',
    categoryLabel: 'Dressed Poultry',
    gradeSpec: 'Air-chilled · No brine injection',
    packUnit: '1.65 kg average dressed bird',
    priceZar: 138,
    wholesaleNote: 'Hotel & butchery box (10 birds) R1,290',
    description:
      'Slow-grown 49-day Ross 308 birds raised on rotational highveld paddocks with zero routine antibiotics and zero water-retention plumping.',
    image: FARM_IMAGES.poultryCuts,
    imageAlt: 'Fresh pasture-raised whole dressed chicken tied with butcher twine and thyme on oak board',
  },
  {
    id: 'prod-butcher-cuts-pack',
    name: 'Butcher-Wrapped Breasts, Thighs & Drumsticks',
    category: 'poultry',
    categoryLabel: 'Dressed Poultry',
    gradeSpec: 'Portioned · Vacuum or kraft-wrapped',
    packUnit: '2.5 kg family & chef pack',
    priceZar: 225,
    wholesaleNote: '10 kg catering carton at R840',
    description:
      'Hand-portioned fillets, bone-in thighs, and drumsticks packed within hours of air-chilling at our HACCP-audited abattoir facility near Bethlehem.',
    image: FARM_IMAGES.poultryCuts,
    imageAlt: 'Portioned pasture-raised chicken breasts, drumsticks, and thighs wrapped in unbleached butcher paper',
  },
  {
    id: 'prod-day-old-chicks',
    name: 'Vaccinated Day-Old Broiler & Layer Chicks',
    category: 'livestock',
    categoryLabel: 'Live Stock',
    gradeSpec: 'Marek & Newcastle vaccinated · SAPA certified',
    packUnit: 'Box of 50 healthy chicks',
    priceZar: 675,
    wholesaleNote: 'Smallholder starter orders from 50 chicks',
    description:
      'Vigorous day-old chicks hatched under strict temperature and humidity control for emerging Free State farmers, cooperatives, and homesteads.',
    image: FARM_IMAGES.chicks,
    imageAlt: 'Healthy yellow day-old chicks under warm brooding lamps on clean wood shavings',
  },
  {
    id: 'prod-point-of-lay-pullets',
    name: 'Point-of-Lay Lohmann Brown Pullets (18 Weeks)',
    category: 'livestock',
    categoryLabel: 'Live Stock',
    gradeSpec: 'Full vaccination schedule · Ready to lay',
    packUnit: 'Per bird (min. 10 birds)',
    priceZar: 148,
    wholesaleNote: 'Delivery crate rates for 100+ pullets',
    description:
      'Acclimatized to cold Free State highveld winters and raised on deep-litter straw housing with full veterinary health certificates on collection.',
    image: FARM_IMAGES.flock,
    imageAlt: 'Healthy brown laying hens foraging inside sunlit open-sided poultry barn',
  },
];

export const FLOCK_BREEDS: FlockBreed[] = [
  {
    id: 'breed-lohmann',
    breedName: 'Lohmann Brown & Heritage Layers',
    purpose: 'Free-Range & Barn Table Egg Production',
    housingSystem: 'Deep-litter straw barns with 8-hectare rotational grass paddocks',
    keyMetrics: [
      {label: 'Annual Yield', value: '310 eggs / hen'},
      {label: 'Stocking Density', value: '4 birds / m² indoor'},
      {label: 'Ration Base', value: 'Free State yellow maize & lucerne'},
      {label: 'Biosecurity', value: 'Footbath & closed perimeter'},
    ],
    summary:
      'Selected for hardiness in crisp Eastern Free State winters (-4 °C frosts) and consistent shell strength. Hens enjoy natural daylight curtains, wooden perching racks, and clean borehole spring water from the Maluti foothills.',
    image: FARM_IMAGES.flock,
    imageAlt: 'Healthy Lohmann Brown laying hens and white pasture poultry inside a sunlit straw-bedded barn',
  },
  {
    id: 'breed-broilers',
    breedName: 'Ross 308 Pasture Broilers & Hatchery Chicks',
    purpose: 'Air-Chilled Table Poultry & Smallholder Supply',
    housingSystem: 'Thermally insulated brooders transitioning to ventilated highveld runs',
    keyMetrics: [
      {label: 'Brooder Temp', value: '32 °C Day 1'},
      {label: 'Grow-Out Cycle', value: '42–49 days'},
      {label: 'Feed Conversion', value: '1.78 FCR'},
      {label: 'Vaccine Protocol', value: 'ND / IB / Gumboro'},
    ],
    summary:
      'Our on-farm hatchery supplies both our own grow-out houses and over 60 smallholder poultry growers across Thabo Mofutsanyana District. Every batch leaves with printed vaccination records and feeding guidance.',
    image: FARM_IMAGES.chicks,
    imageAlt: 'Day-old yellow chicks resting under heat lamps in a hygienic Free State brooder house',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-thabo',
    name: 'Thabo Mokoena',
    role: 'General Farm & Flock Manager',
    tenure: '11 years on farm · Dip. Animal Production (Glen Agricultural College)',
    focus:
      'Oversees daily flock welfare, rotational pasture schedules, and biosecurity audits across all six Clarens poultry houses.',
  },
  {
    id: 'team-lerato',
    name: 'Lerato Ndlovu',
    role: 'Hatchery & Brooder Specialist',
    tenure: '8 years on farm · Certified Poultry Health Technician',
    focus:
      'Leads incubator hygiene, day-old chick grading, and cold-weather brooding support for partner smallholder farms.',
  },
  {
    id: 'team-pieter',
    name: 'Pieter van der Merwe',
    role: 'Grading, Abattoir & Cold-Chain Lead',
    tenure: '14 years on farm · Co-Founder',
    focus:
      'Manages daily egg candling, air-chill processing standards, and refrigerated van dispatch across the Free State.',
  },
  {
    id: 'team-zanele',
    name: 'Zanele Khumalo',
    role: 'Feed Milling & Quality Assurance Supervisor',
    tenure: '6 years on farm · BSc Agriculture (University of the Free State)',
    focus:
      'Formulates seasonal highveld maize, soya, and limestone rations and conducts daily egg-weight and shell-density checks.',
  },
];

export const DELIVERY_CORRIDORS: DeliveryCorridor[] = [
  {
    town: 'Clarens & Golden Gate',
    distanceKm: '0–25 km',
    dispatchDays: 'Mon – Sat (Same Day)',
    routeNotes: 'Farmgate collection open 07:30–16:30; lodge & restaurant drops',
  },
  {
    town: 'Bethlehem & Fouriesburg',
    distanceKm: '38 km',
    dispatchDays: 'Mon, Wed, Fri',
    routeNotes: 'R711 & N5 chilled van run for supermarkets and butcheries',
  },
  {
    town: 'Harrismith & Phuthaditjhaba',
    distanceKm: '105 km',
    dispatchDays: 'Tue & Thu',
    routeNotes: 'N5 corridor wholesale crates and smallholder chick deliveries',
  },
  {
    town: 'Bloemfontein & Ladybrand',
    distanceKm: '285 km',
    dispatchDays: 'Wednesdays',
    routeNotes: 'Refrigerated weekly trunk run via R26 / N8',
  },
  {
    town: 'Welkom & Kroonstad',
    distanceKm: '235 km',
    dispatchDays: 'Thursdays',
    routeNotes: 'Goldfields retail & catering wholesale route',
  },
];
