import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Diamond,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';

const images = {
  hero: 'https://images.pexels.com/photos/36194199/pexels-photo-36194199.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  men: 'https://images.pexels.com/photos/40032070/pexels-photo-40032070.jpeg?auto=compress&cs=tinysrgb&h=1000&w=800',
  women: 'https://images.pexels.com/photos/32982848/pexels-photo-32982848.jpeg?auto=compress&cs=tinysrgb&h=1000&w=800',
  loom: 'https://images.pexels.com/photos/32673642/pexels-photo-32673642.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600',
  texture: 'https://images.pexels.com/photos/7232397/pexels-photo-7232397.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
  hands: 'https://images.pexels.com/photos/6634713/pexels-photo-6634713.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
};

const products = [
  {
    name: 'The Everyday Shirt',
    detail: 'Natural khadi · Chalk',
    price: '₹ 2,490',
    image: images.men,
  },
  {
    name: 'The Ponduru Saree',
    detail: 'Handloom cotton · Sand',
    price: '₹ 4,890',
    image: images.women,
  },
  {
    name: 'The Loom Overshirt',
    detail: 'Textured cotton · Ink',
    price: '₹ 2,890',
    image: images.texture,
  },
];

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#heritage' },
  { label: 'The Craft', href: '#craft' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#footer' },
];

const collectionCards = {
  men: [
    { name: 'The Everyday Shirt', detail: 'Natural cotton · Chalk', image: images.men, href: '/collections/men' },
    { name: 'The Loom Overshirt', detail: 'Textured cotton · Ink', image: images.texture, href: '/collections/men' },
  ],
  women: [
    { name: 'The Ponduru Saree', detail: 'Handloom cotton · Sand', image: images.women, href: '/collections/women' },
    { name: 'The Loom Draped Set', detail: 'Lightweight handloom · Ecru', image: images.loom, href: '/collections/women' },
  ],
};

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`logo ${light ? 'logo--light' : ''}`} href="#home" aria-label="Vastra home">
      <Diamond size={13} strokeWidth={1.5} aria-hidden="true" />
      <span>VASTRA</span>
    </a>
  );
}

function SectionLabel({ number, children, light = false }: { number: string; children: string; light?: boolean }) {
  return (
    <div className={`section-label ${light ? 'section-label--light' : ''}`}>
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagCount, setBagCount] = useState(0);
  const [language, setLanguage] = useState<'EN' | 'తె'>('EN');
  const [activeCollection, setActiveCollection] = useState<'men' | 'women'>('men');
  const [addedProduct, setAddedProduct] = useState<string | null>(null);

  const addToBag = (productName: string) => {
    setBagCount((count) => count + 1);
    setAddedProduct(productName);
    window.setTimeout(() => setAddedProduct(null), 2200);
  };

  return (
    <div className="site-shell">
      <header className="site-header" aria-label="Main navigation">
        <Logo light />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button search-toggle" type="button" onClick={() => setSearchOpen((open) => !open)} aria-label="Search">
            <Search size={17} strokeWidth={1.5} />
          </button>
          <button className="bag-button" type="button" aria-label={`Shopping bag with ${bagCount} items`}>
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span>{String(bagCount).padStart(2, '0')}</span>
          </button>
          <button className="language-button" type="button" onClick={() => setLanguage((current) => current === 'EN' ? 'తె' : 'EN')} aria-label="Change language">
            {language}<ChevronDown size={12} strokeWidth={1.5} />
          </button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
          </button>
        </div>
        {searchOpen && (
          <div className="search-panel">
            <Search size={16} strokeWidth={1.5} />
            <input autoFocus type="search" placeholder="Search the collection" aria-label="Search the collection" />
            <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={17} strokeWidth={1.5} /></button>
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <span className="mobile-menu__eyebrow">PONDURU · ANDHRA PRADESH</span>
          <nav aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>{item.label}<ArrowUpRight size={18} strokeWidth={1.5} />
              </a>
            ))}
          </nav>
          <div className="mobile-menu__footer"><span>English / తెలుగు</span><span>Est. 2024</span></div>
        </div>
      )}

      <main>
        <section className="hero" id="home">
          <img className="hero__image" src={images.hero} alt="Woman in a traditional saree standing in soft window light" />
          <div className="hero__veil" />
          <div className="hero__content">
            <p className="eyebrow eyebrow--gold">The art of tradition <span>—</span> 01</p>
            <h1>Rooted in<br /><em>heritage.</em></h1>
            <p className="hero__tagline">Woven for today.</p>
            <p className="hero__intro">Thoughtful clothing shaped by the quiet beauty of Indian handloom.</p>
            <a className="button button--gold" href="#collections">Explore collections <ArrowRight size={16} strokeWidth={1.5} /></a>
          </div>
          <div className="hero__meta"><span>Ponduru, Andhra Pradesh</span><span>Scroll to discover <ArrowRight size={14} strokeWidth={1.5} /></span></div>
        </section>

        <div className="marquee-strip" aria-label="Vastra brand statement">
          <span>Handspun · Handwoven</span><i>✦</i><span>Made with meaning</span><i>✦</i><span>Ponduru Khadi</span><i>✦</i><span>Handspun · Handwoven</span>
        </div>

        <section className="section section--cream collections" id="collections">
          <div className="section-heading collections__heading">
            <SectionLabel number="02">The collection</SectionLabel>
            <h2>Wear the<br /><em>story.</em></h2>
            <p>Two expressions of the same belief: the things we wear should carry a little more meaning.</p>
          </div>
          <div className="collection-tabs" role="tablist" aria-label="Shop collections">
            <button className={`collection-tab ${activeCollection === 'men' ? 'collection-tab--active' : ''}`} type="button" role="tab" aria-selected={activeCollection === 'men'} onClick={() => setActiveCollection('men')}>Men</button>
            <button className={`collection-tab ${activeCollection === 'women' ? 'collection-tab--active' : ''}`} type="button" role="tab" aria-selected={activeCollection === 'women'} onClick={() => setActiveCollection('women')}>Women</button>
          </div>
          <div className="collection-track" role="tabpanel" aria-label={`${activeCollection === 'men' ? 'Men' : 'Women'} collection`}>
            {collectionCards[activeCollection].map((card, index) => (
              <a className="collection-card" href={card.href} key={card.name}>
                <div className="collection-card__image-wrap"><img src={card.image} alt={card.name} loading={index > 0 ? 'lazy' : undefined} /></div>
                <div className="collection-card__body"><div><span className="card-index">0{index + 1} / 02</span><h3>{card.name}</h3><p>{card.detail}</p></div><span className="text-link">Explore <ArrowRight size={15} strokeWidth={1.5} /></span></div>
              </a>
            ))}
          </div>
        </section>

        <section className="section heritage" id="heritage">
          <div className="heritage__image"><img src={images.loom} alt="Artisan working at a traditional handloom" /><span className="image-caption">01 / At the loom</span></div>
          <div className="heritage__copy">
            <SectionLabel number="03">Where it begins</SectionLabel>
            <h2>A tiny village<br />in <em>Andhra Pradesh.</em></h2>
            <p>Every thread carries a story. Inspired by the rich Khadi tradition of Ponduru, VASTRA celebrates the people, patience and pride behind traditional Indian textiles.</p>
            <div className="heritage__place"><span className="place-mark">AP</span><div><strong>Ponduru</strong><span>Srikakulam district · India</span></div><ArrowUpRight size={18} strokeWidth={1.5} /></div>
            <a className="text-link" href="#craft">Discover our story <ArrowRight size={15} strokeWidth={1.5} /></a>
          </div>
        </section>

        <section className="section products" id="products">
          <div className="products__top"><div><SectionLabel number="04" light>The edit</SectionLabel><h2>Selected<br /><em>for you.</em></h2></div><p>Pieces made to live in, return to, and pass on.</p></div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-card__image"><img src={product.image} alt={product.name} loading="lazy" /><span className="product-card__number">0{index + 1}</span><button type="button" onClick={() => addToBag(product.name)} aria-label={`Add ${product.name} to bag`}><ShoppingBag size={17} strokeWidth={1.5} /></button></div>
                <div className="product-card__info"><div><h3>{product.name}</h3><p>{product.detail}</p></div><strong>{product.price}</strong></div>
                <button className="product-card__try" type="button" onClick={() => document.getElementById('try-on')?.scrollIntoView({ behavior: 'smooth' })}><Sparkles size={14} strokeWidth={1.5} /> Try on</button>
              </article>
            ))}
          </div>
          <a className="button button--outline-light" href="#collections">View all pieces <ArrowRight size={16} strokeWidth={1.5} /></a>
        </section>

        <section className="try-on" id="try-on">
          <div className="try-on__graphic"><div className="try-on__frame"><img src={images.texture} alt="Close view of natural cotton fabric" /><span>01</span></div><div className="try-on__stamp">V<br />•<br />A</div></div>
          <div className="try-on__copy"><SectionLabel number="05" light>A new way to explore</SectionLabel><h2>See it.<br /><em>Try it.</em><br />Make it yours.</h2><p>Experience selected VASTRA garments in a new way. Upload a photograph and preview your next favourite piece.</p><button className="button button--cream" type="button" onClick={() => alert('Virtual try-on will be available soon.')}>Try now <ArrowUpRight size={16} strokeWidth={1.5} /></button></div>
        </section>

        <section className="section craft" id="craft">
          <div className="craft__copy"><SectionLabel number="06">The ritual</SectionLabel><h2>Crafted with<br /><em>tradition.</em></h2><p>Behind every garment is a tradition of patience, skill and quiet, determined hands. We keep that story close.</p><a className="text-link" href="#heritage">Discover the craft <ArrowRight size={15} strokeWidth={1.5} /></a></div>
          <div className="craft__image"><img src={images.hands} alt="Hands working with thread on a wooden loom" /><div className="craft__image-note"><span>02</span><span>The hands behind the cloth</span></div></div>
        </section>

        <section className="section journal" id="journal">
          <div className="journal__heading"><SectionLabel number="07">From the journal</SectionLabel><h2>Notes from<br /><em>the loom.</em></h2><a className="text-link" href="#footer">Read the journal <ArrowRight size={15} strokeWidth={1.5} /></a></div>
          <div className="journal__feature"><img src={images.texture} alt="Soft folds of natural cotton fabric" loading="lazy" /><div><span className="card-index">Field note / 01</span><h3>Why khadi feels different.</h3><p>A little slower. A little more human. An introduction to the fabric at the heart of VASTRA.</p><a href="#heritage" className="text-link">Read note <ArrowUpRight size={15} strokeWidth={1.5} /></a></div></div>
        </section>

        <section className="instagram">
          <div className="instagram__heading"><SectionLabel number="08" light>Follow the journey</SectionLabel><h2>Made in the<br /><em>everyday.</em></h2><p>Small moments, real people, and the cloth that connects them.</p><button type="button" className="text-link text-link--light">Instagram profile coming soon <ArrowUpRight size={15} strokeWidth={1.5} /></button></div>
          <div className="instagram__grid"><img src={images.women} alt="Traditional saree detail" loading="lazy" /><img src={images.hands} alt="Hands weaving textile" loading="lazy" /><img src={images.men} alt="Cotton shirt detail" loading="lazy" /><img src={images.loom} alt="Artisan at the loom" loading="lazy" /></div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer__top"><div><Logo light /><p>Rooted in heritage.<br />Woven for today.</p></div><div className="footer__statement"><span>Vastra / 2024</span><h2>Wear the<br /><em>story.</em></h2></div></div>
        <div className="footer__nav"><div><span className="footer__label">Explore</span>{navItems.slice(0, 5).map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}</div><div><span className="footer__label">Connect</span><a href="#footer">Instagram</a><a href="mailto:hello@vastra.in">Email us</a><a href="#footer">English / తెలుగు</a></div><div><span className="footer__label">Information</span><a href="#footer">Privacy policy</a><a href="#footer">Terms & conditions</a><a href="#footer">Shipping & returns</a></div></div>
        <div className="footer__bottom"><span>© 2024 VASTRA</span><span>Made with care in India</span><span>Back to top <a href="#home" aria-label="Back to top"><ArrowUpRight size={15} strokeWidth={1.5} /></a></span></div>
      </footer>

      {addedProduct && <div className="bag-toast" role="status"><span><Check size={15} strokeWidth={2} /></span><div><strong>Added to your bag</strong><small>{addedProduct}</small></div><button type="button" onClick={() => setAddedProduct(null)} aria-label="Dismiss notification"><X size={15} strokeWidth={1.5} /></button></div>}
    </div>
  );
}

export default App;
