import {useState, type FormEvent} from 'react';
import {
  ArrowRight,
  Check,
  MapPin,
  Menu,
  Phone,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import {FarmEmblem} from './components/FarmEmblem';
import {QuoteDrawer, type QuoteItem} from './components/QuoteDrawer';
import {SafeImage} from './components/SafeImage';
import {
  DELIVERY_CORRIDORS,
  FARM_IMAGES,
  FARM_PRODUCTS,
  FLOCK_BREEDS,
  HERO_METRICS,
  TEAM_MEMBERS,
  type FarmProduct,
  type ProductCategory,
} from './data/farmData';

const CATEGORY_TABS: {id: ProductCategory; label: string}[] = [
  {id: 'all', label: 'All Products'},
  {id: 'eggs', label: 'Table Eggs'},
  {id: 'poultry', label: 'Dressed Poultry'},
  {id: 'livestock', label: 'Live Stock & Chicks'},
];

const FREE_STATE_TOWNS = [
  'Clarens / Golden Gate (Farmgate)',
  'Bethlehem / Fouriesburg',
  'Harrismith / Phuthaditjhaba',
  'Bloemfontein / Ladybrand',
  'Welkom / Kroonstad',
  'Other Free State Destination',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Order inquiry form state
  const [customerName, setCustomerName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [town, setTown] = useState(FREE_STATE_TOWNS[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === 'all'
      ? FARM_PRODUCTS
      : FARM_PRODUCTS.filter((item) => item.category === activeCategory);

  const totalQuoteCount = quoteItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalQuoteValue = quoteItems.reduce(
    (sum, item) => sum + item.product.priceZar * item.quantity,
    0,
  );

  function handleAddToQuote(product: FarmProduct) {
    setQuoteItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? {...entry, quantity: entry.quantity + 1}
            : entry,
        );
      }
      return [...prev, {product, quantity: 1}];
    });
  }

  function handleUpdateQuantity(productId: string, delta: number) {
    setQuoteItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? {...entry, quantity: entry.quantity + delta}
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }

  function handleRemoveItem(productId: string) {
    setQuoteItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  }

  function scrollToOrderSection() {
    setIsDrawerOpen(false);
    const el = document.getElementById('order');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }

  function handleOrderSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');

    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      setFormError('Please enter a valid South African phone number (at least 9 digits).');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setFormError('Please enter a valid email address for dispatch confirmation.');
      return;
    }

    const refNumber = `MH-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
  }

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#17201B]">
      {/* Top Bar Contract: Zone 1 Brand Wordmark — Zone 2 Nav Links — Zone 3 Primary Action */}
      <header className="sticky top-0 z-40 bg-[#F7F7F4]/95 backdrop-blur-sm border-b border-[#E2E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-[#17201B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332] rounded-sm"
          >
            <FarmEmblem variant="compact" className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0">
              Maluti Hoogland
            </span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A554E]"
            aria-label="Primary Navigation"
          >
            <a
              href="#provenance"
              className="hover:text-[#17201B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Provenance
            </a>
            <a
              href="#products"
              className="hover:text-[#17201B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Products
            </a>
            <a
              href="#flock"
              className="hover:text-[#17201B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Our Flock
            </a>
            <a
              href="#team"
              className="hover:text-[#17201B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Farm Team
            </a>
            <a
              href="#order"
              className="hover:text-[#17201B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Free State Routes
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>
                {totalQuoteCount > 0 ? `Order Inquiry (${totalQuoteCount})` : 'Order Inquiry'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-[#17201B] hover:bg-[#EFEFE9] transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {isMobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#E2E2DA] bg-[#F7F7F4] px-4 py-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#4A554E]"
            aria-label="Mobile Navigation"
          >
            <a
              href="#provenance"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#17201B] whitespace-nowrap"
            >
              Provenance
            </a>
            <a
              href="#products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#17201B] whitespace-nowrap"
            >
              Products
            </a>
            <a
              href="#flock"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#17201B] whitespace-nowrap"
            >
              Our Flock
            </a>
            <a
              href="#team"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#17201B] whitespace-nowrap"
            >
              Farm Team
            </a>
            <a
              href="#order"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 hover:text-[#17201B] whitespace-nowrap"
            >
              Free State Routes
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* 1. Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-medium text-[#4A554E]">
                  Clarens Foothills · Eastern Free State, South Africa
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight font-semibold text-[#17201B] mt-4 text-balance">
                  Highveld Pasture Poultry &amp; Daily Grade A Eggs
                </h1>

                <p className="text-base leading-relaxed text-[#4A554E] mt-5 max-w-xl">
                  Raised at 1,780 metres below the Maluti sandstone ridges on locally milled Free State yellow maize and open kikuyu paddocks. Supplying farmgate households, lodges, butcheries, and smallholder growers across the province.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <span>Browse Farm Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#team"
                  className="text-sm font-medium text-[#17201B] hover:text-[#1B4332] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Meet Our Farm Team
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[280px] lg:min-h-[430px] rounded-xl overflow-hidden border border-[#E2E2DA] bg-[#EFEFE9]">
                <SafeImage
                  src={FARM_IMAGES.hero}
                  alt="Maluti Hoogland Poultry farmstead in Clarens, Eastern Free State with free-range hens foraging below the Maluti sandstone mountains"
                  fallbackTitle="Maluti Hoogland Farmstead · Clarens, Free State"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17201B]/80 via-[#17201B]/35 to-transparent p-5 sm:p-6">
                  <p className="text-xs font-mono text-[#EFEFE9]/90 tracking-wide">
                    28°30&apos;54&quot;S · 28°25&apos;18&quot;E · PLOT 14 MALUTI HIGHLANDS RD
                  </p>
                  <p className="text-sm font-medium text-white mt-1">
                    Morning pasture forage beneath the Rooiberg &amp; Maluti massif
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column quantitative KPI strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-[#E2E2DA]">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#17201B]">
                  {metric.value}
                </p>
                <p className="text-sm text-[#4A554E] mt-1">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Brand Emblem & Free State Provenance */}
        <section
          id="provenance"
          className="border-y border-[#E2E2DA] bg-[#EFEFE9]/65 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
                <FarmEmblem variant="seal" className="w-48 h-48 sm:w-56 sm:h-56" />
                <p className="text-xs font-mono text-[#4A554E] mt-4">
                  OFFICIAL FARMSTEAD SEAL · CLARENS 9707
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm font-medium text-[#1B4332]">
                  01. Free State Heritage &amp; Biosecurity Standards
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17201B] mt-2 text-balance">
                  Rooted in the Eastern Free State Maize Belt Since 2011
                </h2>
                <p className="text-base leading-relaxed text-[#4A554E] mt-4">
                  Maluti Hoogland Poultry began with two timber laying houses and a borehole spring just outside Clarens on the R711 corridor toward Bethlehem. Today, our family-founded and worker-stewarded enterprise operates six ventilated straw-litter barns, an on-site feed mill blending yellow maize harvested within 40 km, and a SAPA-compliant hatchery.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#D9D9D0]">
                  <div>
                    <h3 className="text-sm font-semibold text-[#17201B]">
                      Regional Maize Ration
                    </h3>
                    <p className="text-sm text-[#4A554E] mt-1.5 leading-relaxed">
                      Formulated on-farm from Bethlehem yellow maize, soya oilcake, and crushed highveld limestone with zero animal by-products.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#17201B]">
                      Strict Biosecurity
                    </h3>
                    <p className="text-sm text-[#4A554E] mt-1.5 leading-relaxed">
                      DALRRD-registered compartment protocols, perimeter wheel dips, and routine veterinary flock screening.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#17201B]">
                      Dry-Air Cold Chain
                    </h3>
                    <p className="text-sm text-[#4A554E] mt-1.5 leading-relaxed">
                      Air-chilled poultry and same-day graded eggs held at 4 °C from Clarens packing rooms to customer kitchens.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Farm Products Catalogue */}
        <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2E2DA]">
            <div>
              <p className="text-sm font-medium text-[#1B4332]">02. Farm Catalogue</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17201B] mt-1.5 text-balance">
                Fresh Eggs, Pasture Poultry &amp; Hatchery Stock
              </h2>
              <p className="text-sm sm:text-base text-[#4A554E] mt-2 max-w-2xl">
                Available for direct farmgate collection in Clarens or scheduled chilled van delivery across the Free State.
              </p>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEFE9] rounded-lg border border-[#E2E2DA] self-start md:self-auto"
              role="tablist"
              aria-label="Filter farm products by category"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                      isActive
                        ? 'bg-white text-[#17201B] shadow-xs'
                        : 'text-[#4A554E] hover:text-[#17201B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
            {filteredProducts.map((product) => {
              const inQuote = quoteItems.find((entry) => entry.product.id === product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white rounded-xl border border-[#E2E2DA] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEFE9] border-b border-[#E2E2DA]">
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#4A554E]">
                        {product.categoryLabel} · {product.packUnit}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#17201B] mt-1.5">
                        {product.name}
                      </h3>
                      <p className="text-xs font-mono text-[#1B4332] mt-1">
                        {product.gradeSpec}
                      </p>
                      <p className="text-sm text-[#4A554E] mt-3 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EFEFE9] flex items-center justify-between gap-4">
                      <div>
                        <p className="font-mono tabular-nums text-lg font-semibold text-[#17201B]">
                          R {product.priceZar.toLocaleString('en-ZA')}
                        </p>
                        <p className="text-xs text-[#4A554E] mt-0.5">{product.wholesaleNote}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToQuote(product)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                          inQuote
                            ? 'bg-[#EFEFE9] text-[#1B4332] border border-[#1B4332]/30 hover:bg-[#E4E8E1]'
                            : 'bg-[#1B4332] text-white hover:bg-[#143325]'
                        }`}
                      >
                        {inQuote ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>In Quote ({inQuote.quantity})</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Quote</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. The Animals & Biosecure Housing */}
        <section id="flock" className="border-t border-[#E2E2DA] bg-white py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1B4332]">03. Our Animals &amp; Husbandry</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17201B] mt-1.5 text-balance">
                Healthy Birds Bred for Free State Highveld Conditions
              </h2>
              <p className="text-base text-[#4A554E] mt-3 leading-relaxed">
                From day-old brooders warmed through crisp winter mornings to open-sided straw barns and grass runs, every flock receives clean borehole water, spacious bedding, and full veterinary oversight.
              </p>
            </div>

            <div className="mt-12 space-y-12">
              {FLOCK_BREEDS.map((breed, index) => (
                <div
                  key={breed.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-10 first:pt-0 border-t first:border-t-0 border-[#E2E2DA]"
                >
                  <div
                    className={`lg:col-span-6 ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="aspect-[4/3] w-full h-full rounded-xl overflow-hidden border border-[#E2E2DA] bg-[#EFEFE9]">
                      <SafeImage
                        src={breed.image}
                        alt={breed.imageAlt}
                        fallbackTitle={breed.breedName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-between py-1 ${
                      index % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs text-[#4A554E]">{breed.purpose}</p>
                      <h3 className="font-display text-2xl font-semibold text-[#17201B] mt-1.5">
                        {breed.breedName}
                      </h3>
                      <p className="text-sm font-medium text-[#1B4332] mt-2">
                        {breed.housingSystem}
                      </p>
                      <p className="text-base text-[#4A554E] mt-4 leading-relaxed">
                        {breed.summary}
                      </p>
                    </div>

                    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 mt-8 pt-6 border-t border-[#E2E2DA]">
                      {breed.keyMetrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-xs text-[#4A554E]">{metric.label}</dt>
                          <dd className="font-mono tabular-nums text-sm font-medium text-[#17201B] mt-0.5">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. The Workers & Farm Team */}
        <section id="team" className="border-t border-[#E2E2DA] bg-[#F7F7F4] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] w-full h-full rounded-xl overflow-hidden border border-[#E2E2DA] bg-[#EFEFE9]">
                  <SafeImage
                    src={FARM_IMAGES.workers}
                    alt="Maluti Hoogland Poultry grading and packing specialists inspecting fresh brown eggs in Clarens, Free State"
                    fallbackTitle="Maluti Hoogland Farm Team"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-[#1B4332]">04. The People Behind Every Harvest</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17201B] mt-1.5 text-balance">
                    26 Full-Time Eastern Free State Poultry Specialists
                  </h2>
                  <p className="text-base text-[#4A554E] mt-3 leading-relaxed">
                    Every egg graded and every flock raised at Maluti Hoogland is cared for by permanent staff living in Clarens, Kgubetswana, and Bethlehem—trained in animal welfare, hatchery biosecurity, and food-safe cold-chain handling.
                  </p>
                </div>

                <div className="mt-8 divide-y divide-[#E2E2DA] border-y border-[#E2E2DA]">
                  {TEAM_MEMBERS.map((member) => (
                    <div key={member.id} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#17201B]">
                          {member.name}
                        </h3>
                        <span className="text-xs font-medium text-[#1B4332]">
                          {member.role}
                        </span>
                      </div>
                      <p className="text-xs text-[#4A554E] mt-0.5">{member.tenure}</p>
                      <p className="text-sm text-[#4A554E] mt-1.5 leading-relaxed">
                        {member.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Free State Delivery Corridors & Order Inquiry */}
        <section id="order" className="border-t border-[#E2E2DA] bg-white py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Left Column: Free State Distribution & Farmgate Details */}
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#1B4332]">
                  05. Free State Supply &amp; Farmgate Collection
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#17201B] mt-1.5 text-balance">
                  Weekly Chilled Runs Across the Free State
                </h2>
                <p className="text-base text-[#4A554E] mt-3 leading-relaxed">
                  Collect directly from our Clarens farm shop off the R711 or book a standing weekly drop on our refrigerated regional routes.
                </p>

                <div className="mt-8 overflow-x-auto border border-[#E2E2DA] rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#EFEFE9] border-b border-[#E2E2DA] text-xs font-medium text-[#4A554E]">
                        <th className="py-3 px-4">Destination</th>
                        <th className="py-3 px-4">Distance</th>
                        <th className="py-3 px-4">Dispatch Schedule</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E2DA] text-sm">
                      {DELIVERY_CORRIDORS.map((row) => (
                        <tr key={row.town}>
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-[#17201B]">{row.town}</p>
                            <p className="text-xs text-[#4A554E] mt-0.5">{row.routeNotes}</p>
                          </td>
                          <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-[#4A554E] whitespace-nowrap">
                            {row.distanceKm}
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-[#1B4332] whitespace-nowrap">
                            {row.dispatchDays}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-6 border-t border-[#E2E2DA]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#17201B]">Clarens Farmstead</p>
                      <p className="text-sm text-[#4A554E] mt-0.5">
                        Plot 14, Maluti Highlands Road, Off R711, Clarens, Free State, 9707
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#1B4332] mt-1 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#17201B]">Orders &amp; Dispatch Desk</p>
                      <p className="text-sm font-mono tabular-nums text-[#4A554E] mt-0.5">
                        +27 (0)58 256 0194
                      </p>
                      <p className="text-xs text-[#4A554E] mt-0.5">
                        Mon–Fri 07:30–16:30 · Sat 08:00–13:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Validated Order & Wholesale Inquiry Form */}
              <div className="lg:col-span-6">
                <div className="bg-[#F7F7F4] border border-[#E2E2DA] rounded-xl p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-[#17201B]">
                    Request Farmgate or Wholesale Order
                  </h3>
                  <p className="text-sm text-[#4A554E] mt-1">
                    Submit your requirements and our Clarens dispatch desk will confirm stock, crate pricing, and delivery slot.
                  </p>

                  {quoteItems.length > 0 && (
                    <div className="mt-5 p-4 bg-white border border-[#E2E2DA] rounded-lg">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-[#1B4332]">
                          Selected Quote Items ({totalQuoteCount})
                        </p>
                        <button
                          type="button"
                          onClick={() => setIsDrawerOpen(true)}
                          className="text-xs font-medium text-[#17201B] underline underline-offset-2 hover:text-[#1B4332]"
                        >
                          Edit items
                        </button>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-[#4A554E]">
                        {quoteItems.map(({product, quantity}) => (
                          <li key={product.id} className="flex justify-between gap-4">
                            <span className="truncate">
                              {quantity} × {product.name}
                            </span>
                            <span className="font-mono tabular-nums text-[#17201B] shrink-0">
                              R {(product.priceZar * quantity).toLocaleString('en-ZA')}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2.5 pt-2 border-t border-[#EFEFE9] flex justify-between text-xs font-semibold text-[#17201B]">
                        <span>Estimated Subtotal</span>
                        <span className="font-mono tabular-nums">
                          R {totalQuoteValue.toLocaleString('en-ZA')}
                        </span>
                      </div>
                    </div>
                  )}

                  {submittedRef ? (
                    <div className="mt-6 p-6 bg-white border border-[#1B4332]/30 rounded-lg">
                      <p className="font-mono text-xs text-[#1B4332]">
                        INQUIRY {submittedRef} CONFIRMED
                      </p>
                      <h4 className="font-display text-lg font-semibold text-[#17201B] mt-1">
                        Thank you, {customerName}
                      </h4>
                      <p className="text-sm text-[#4A554E] mt-2 leading-relaxed">
                        Your inquiry for <span className="font-medium text-[#17201B]">{town}</span> has been logged with our Clarens dispatch office. We will contact you on{' '}
                        <span className="font-mono tabular-nums text-[#17201B]">{phone}</span> or{' '}
                        <span className="text-[#17201B]">{email}</span> with final cold-chain confirmation.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedRef(null);
                          setCustomerName('');
                          setBusinessName('');
                          setPhone('');
                          setEmail('');
                          setNotes('');
                        }}
                        className="mt-5 px-4 py-2 text-xs font-medium text-[#1B4332] bg-[#EFEFE9] hover:bg-[#E4E8E1] rounded-lg transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleOrderSubmit} className="mt-6 space-y-4" noValidate>
                      {formError && (
                        <div
                          className="p-3 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg"
                          role="alert"
                        >
                          {formError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="customer-name"
                            className="block text-xs font-medium text-[#17201B] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="customer-name"
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g. Johan Botha"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#17201B] placeholder:text-[#848E87] focus:outline-none focus:border-[#1B4332]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="business-name"
                            className="block text-xs font-medium text-[#17201B] mb-1.5"
                          >
                            Business, Lodge or Household
                          </label>
                          <input
                            id="business-name"
                            type="text"
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="e.g. Highlands Guest Lodge"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#17201B] placeholder:text-[#848E87] focus:outline-none focus:border-[#1B4332]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="town-select"
                          className="block text-xs font-medium text-[#17201B] mb-1.5"
                        >
                          Free State Delivery Corridor / Collection *
                        </label>
                        <select
                          id="town-select"
                          value={town}
                          onChange={(e) => setTown(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#17201B] focus:outline-none focus:border-[#1B4332]"
                        >
                          {FREE_STATE_TOWNS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="customer-phone"
                            className="block text-xs font-medium text-[#17201B] mb-1.5"
                          >
                            Phone / WhatsApp *
                          </label>
                          <input
                            id="customer-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="082 555 0148"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#17201B] placeholder:text-[#848E87] focus:outline-none focus:border-[#1B4332]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="customer-email"
                            className="block text-xs font-medium text-[#17201B] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="customer-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="orders@example.co.za"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#17201B] placeholder:text-[#848E87] focus:outline-none focus:border-[#1B4332]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="order-notes"
                          className="block text-xs font-medium text-[#17201B] mb-1.5"
                        >
                          Order Quantities or Chick Batch Dates
                        </label>
                        <textarea
                          id="order-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Specify weekly egg crate volumes, dressed chicken cuts, or day-old chick collection dates..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CA] rounded-lg text-[#17201B] placeholder:text-[#848E87] focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                      >
                        <span>Submit Order Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E2DA] bg-[#F7F7F4] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <FarmEmblem variant="compact" className="w-9 h-9 shrink-0" />
            <div>
              <p className="font-display text-base font-semibold text-[#17201B]">
                Maluti Hoogland Poultry (Pty) Ltd
              </p>
              <p className="text-xs text-[#4A554E]">
                Clarens, Eastern Free State · SAPA &amp; DALRRD Registered Producer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#4A554E]">
            <a href="#provenance" className="hover:text-[#17201B] transition-colors">
              Provenance
            </a>
            <a href="#products" className="hover:text-[#17201B] transition-colors">
              Catalogue
            </a>
            <a href="#flock" className="hover:text-[#17201B] transition-colors">
              Our Flock
            </a>
            <a href="#team" className="hover:text-[#17201B] transition-colors">
              Farm Team
            </a>
            <span>© {new Date().getFullYear()} Maluti Hoogland Poultry</span>
          </div>
        </div>
      </footer>

      <QuoteDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={quoteItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToOrderForm={scrollToOrderSection}
      />
    </div>
  );
}
