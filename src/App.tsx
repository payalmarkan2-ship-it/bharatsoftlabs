import {useMemo, useState} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarHeart,
  Check,
  FileText,
  Gamepad2,
  Image as ImageIcon,
  Lock,
  Menu,
  Mic,
  QrCode,
  Search,
  Shield,
  Volume2,
  Wallet,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  ENGINEERING_SERVICES,
  PROCESS_PHASES,
  PUBLISHED_APPS,
  STUDIO_BENCHMARKS,
  type AppCategory,
  type PublishedApp,
} from './data/studioData';
import {StudioImage} from './components/StudioImage';
import {AppDetailModal} from './components/AppDetailModal';
import {GmailContactSection} from './components/GmailContactSection';

const CATEGORIES: AppCategory[] = [
  'All',
  'Privacy & Security',
  'Utilities & PDF',
  'Health & Finance',
  'Audio & AI',
  'Personalization & Games',
];

function AppGlyph({iconKey}: {iconKey: PublishedApp['iconKey']}) {
  const iconClass = 'w-5 h-5 text-[#1E40AF]';
  switch (iconKey) {
    case 'shield':
      return <Shield className={iconClass} strokeWidth={1.75} />;
    case 'wallet':
      return <Wallet className={iconClass} strokeWidth={1.75} />;
    case 'lock':
      return <Lock className={iconClass} strokeWidth={1.75} />;
    case 'calendar':
      return <CalendarHeart className={iconClass} strokeWidth={1.75} />;
    case 'volume':
      return <Volume2 className={iconClass} strokeWidth={1.75} />;
    case 'mic':
      return <Mic className={iconClass} strokeWidth={1.75} />;
    case 'qr':
      return <QrCode className={iconClass} strokeWidth={1.75} />;
    case 'puzzle':
      return <Gamepad2 className={iconClass} strokeWidth={1.75} />;
    case 'file':
      return <FileText className={iconClass} strokeWidth={1.75} />;
    case 'image':
      return <ImageIcon className={iconClass} strokeWidth={1.75} />;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<AppCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState<PublishedApp | null>(null);
  const [preselectedReference, setPreselectedReference] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PUBLISHED_APPS.filter((app) => {
      const matchesCategory = activeCategory === 'All' || app.category === activeCategory;
      const matchesSearch =
        !query ||
        app.name.toLowerCase().includes(query) ||
        app.tagline.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query) ||
        app.stack.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleInquireSimilar = (appName: string) => {
    setPreselectedReference(appName);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F8FAFC]/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-[var(--font-display)]"
          >
            {BUSINESS_INFO.name}
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#services"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Portfolio
            </a>
            <a
              href="#about"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#1E40AF] text-white text-xs font-medium hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              Start a Project
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-200/70 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-3">
            <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Services
              </a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Portfolio
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1">
                About
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-sm font-medium text-[#1E40AF]">
                  {BUSINESS_INFO.legalDesignation} · Google Play Developer
                </p>
                <h1 className="text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-900 text-balance">
                  Android engineering backed by 20+ shipped apps on Google Play.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Bharatsoft Labs builds fast, dependable native Android applications for
                  businesses and global users—spanning productivity, privacy utilities, audio
                  tools, personal finance, and everyday mobile products.
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                  >
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={BUSINESS_INFO.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Google Play Portfolio</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <StudioImage
                    src={BUSINESS_INFO.heroImage}
                    alt="Bharatsoft Labs Android engineering workspace with flagship smartphone and UI layout grid"
                    title="Bharatsoft Labs Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column benchmark strip below the hero split */}
            <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {STUDIO_BENCHMARKS.map((item) => (
                <div key={item.label} className="p-6">
                  <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                    {item.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-800 mt-1">{item.label}</div>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Services Section */}
        <section id="services" className="py-20 lg:py-24 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-12 lg:mb-16 space-y-3">
              <p className="text-sm font-medium text-[#1E40AF]">Services & Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                End-to-end Android development from architecture to Play Console release.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Every engagement draws directly from shipping and maintaining over twenty consumer
                and utility Android apps in production.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {ENGINEERING_SERVICES.map((service) => (
                <article
                  key={service.index}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 lg:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-sm font-mono tabular-nums text-[#1E40AF] mb-2">
                      {service.index}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                      {service.summary}
                    </p>
                    <ul className="space-y-2.5 border-t border-slate-200 pt-5">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-medium text-slate-500">
                    {service.outcome}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Published Apps Portfolio Section */}
        <section id="portfolio" className="py-20 lg:py-24 border-t border-slate-200 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-medium text-[#1E40AF]">Published Portfolio</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                  Selected applications live on Google Play.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Explore flagship releases from Bharatsoft Labs across privacy, finance, audio,
                  utilities, and casual puzzle genres. Click any app to inspect its technical stack
                  and features.
                </p>
              </div>

              <a
                href={BUSINESS_INFO.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-slate-400 hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Open Full Play Store Catalog (20+ Apps)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Interactive Filter & Search Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
              <div
                className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto max-w-full"
                role="tablist"
                aria-label="Filter applications by category"
              >
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search apps or tech stack..."
                  aria-label="Search published apps"
                  className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15"
                />
              </div>
            </div>

            {/* Apps Grid */}
            {filteredApps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedApp(app)}
                    className="group text-left rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                  >
                    {app.image ? (
                      <div className="aspect-4/3 w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                        <StudioImage
                          src={app.image}
                          alt={`${app.name} product preview`}
                          title={app.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="px-6 pt-6 pb-2 flex items-center justify-between">
                        <div className="w-11 h-11 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center">
                          <AppGlyph iconKey={app.iconKey} />
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1E40AF] transition-colors" />
                      </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                          <span>{app.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{app.targetSdk}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-[#1E40AF] transition-colors">
                          {app.name}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {app.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono truncate">{app.stack}</span>
                        <span className="font-medium text-[#1E40AF] whitespace-nowrap shrink-0">
                          Details
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                <p className="text-base font-medium text-slate-900">
                  No applications match &ldquo;{searchQuery}&rdquo; in {activeCategory}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex items-center px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Business Entity & Engineering Process Section */}
        <section id="about" className="py-20 lg:py-24 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <p className="text-sm font-medium text-[#1E40AF]">About Bharatsoft Labs</p>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                    An independent Android product studio built on real Play Store experience.
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Unlike generalist agencies that hand off fragile templates, Bharatsoft Labs
                    designs, builds, publishes, and supports its own portfolio of 20+ Android apps.
                    Every client project benefits from battle-tested patterns in offline storage,
                    device-level permissions, battery discipline, and Google Play policy compliance.
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-4/3">
                  <StudioImage
                    src={BUSINESS_INFO.labImage}
                    alt="Android engineering desk with test smartphones and mechanical keyboard"
                    title="Multi-Device Android Testing Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-[#F8FAFC] space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">How We Ship Client Apps</h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Transparent milestone execution with direct engineer communication.
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200">
                    {PROCESS_PHASES.map((phase) => (
                      <div key={phase.step} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs font-mono tabular-nums text-[#1E40AF]">
                            {phase.step}
                          </span>
                          <h4 className="text-base font-semibold text-slate-900">{phase.title}</h4>
                        </div>
                        <p className="text-sm text-slate-600 mt-1.5 pl-8 leading-relaxed">
                          {phase.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-slate-200 rounded-2xl p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-slate-500">Core Engineering Stack</div>
                    <div className="text-sm font-mono text-slate-800 mt-1">
                      Kotlin · Jetpack Compose · Material 3 · Room · CameraX · Firebase · Play Billing
                    </div>
                  </div>
                  <a
                    href={BUSINESS_INFO.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Verify on Play Store</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gmail Inquiry Section */}
        <GmailContactSection preselectedReference={preselectedReference} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-base font-bold text-slate-900 font-[var(--font-display)]">
              {BUSINESS_INFO.name}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {BUSINESS_INFO.legalDesignation} · Developer ID {BUSINESS_INFO.developerId}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#services" className="hover:text-slate-900 transition-colors">
              Services
            </a>
            <a href="#portfolio" className="hover:text-slate-900 transition-colors">
              Portfolio
            </a>
            <a href="#about" className="hover:text-slate-900 transition-colors">
              About
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="hover:text-[#1E40AF] transition-colors font-mono text-xs"
            >
              {BUSINESS_INFO.email}
            </a>
            <a
              href={BUSINESS_INFO.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1E40AF] transition-colors"
            >
              <span>Google Play</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </div>
        </div>
      </footer>

      <AppDetailModal
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
