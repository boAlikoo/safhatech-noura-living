import { useState } from 'react';
import { Heart, MapPin, Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import business from '../data/business.json';
import categories from '../data/categories.json';
import { clockLabel, days } from '../utils/hours.js';

// NOURA Living presentation of the shared catalog header and footer.
// Behavior (search, favorites, inquiry cart, language and currency) is the master's.

// The wordmark sets the first word of the business name large and the rest as a small tagline.
function Brand({ shop, light = false }) {
  const [first, ...rest] = shop.label(business.name).split(' ');
  return <Link to="/" className={'brand' + (light ? ' light' : '')} aria-label={shop.t.home + ' · ' + shop.label(business.name)}>
    <img src={business.logo} width="38" height="38" alt="" />
    <span className="brand-text"><strong>{first}</strong>{rest.length > 0 && <small>{rest.join(' ')}</small>}</span>
  </Link>;
}

function Preferences({ shop }) {
  const { t } = shop;
  return <div className="preferences">
    <label><span className="sr-only">{t.language}</span>
      <select aria-label={t.language} value={shop.language} onChange={(event) => shop.setLanguage(event.target.value)}>
        <option value="en">EN</option><option value="ar">AR</option>
      </select>
    </label>
    <label><span className="sr-only">{t.currency}</span>
      <select aria-label={t.currency} value={shop.currency} onChange={(event) => shop.setCurrency(event.target.value)}>
        <option>USD</option><option>LBP</option>
      </select>
    </label>
  </div>;
}

export function Header({ shop, query, setQuery, submitSearch, status }) {
  const { t } = shop;
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(Boolean(query));
  const links = [[t.home, '/'], [t.shop, '/#products-list'], [t.categories, '/#categories'], [t.contact, '/#contact']];
  return <header className="site-header">
    <div className="shell header-main">
      <button className="icon-button menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-menu"
        aria-label={menuOpen ? t.menuClose : t.menu} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      </button>
      <Brand shop={shop} />
      <nav id="site-menu" className={'site-nav' + (menuOpen ? ' open' : '')} aria-label={t.menu}>
        {links.map(([label, to]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        <p className="nav-status"><span className={status.open ? 'live open' : 'live'}>{t[status.open ? 'open' : 'closed']}</span>
          {status.open && <> · {clockLabel(status.closes, shop.language)}</>}</p>
        {/* On phones the language and currency choices live in the menu to keep the header uncluttered. */}
        <div className="nav-preferences"><Preferences shop={shop} /></div>
      </nav>
      <div className="header-actions">
        <button className="icon-button" type="button" aria-expanded={searchOpen} aria-controls="site-search"
          aria-label={t.search} onClick={() => setSearchOpen(!searchOpen)}><Search size={20} aria-hidden="true" /></button>
        {shop.features.favorites && <button className="icon-button" type="button" onClick={() => shop.openPanel('favorites')} aria-label={t.favorites + ' (' + shop.favorites.length + ')'}>
          <Heart size={20} aria-hidden="true" />{shop.favorites.length > 0 && <span className="counter" key={shop.favorites.length}>{shop.favorites.length}</span>}
        </button>}
        {shop.features.inquiry && <button className="icon-button" type="button" onClick={() => shop.openPanel('cart')} aria-label={t.cart + ' (' + shop.cartCount + ')'}>
          <ShoppingBag size={20} aria-hidden="true" />{shop.cartCount > 0 && <span className="counter" key={shop.cartCount}>{shop.cartCount}</span>}
        </button>}
        <div className="header-preferences"><Preferences shop={shop} /></div>
      </div>
    </div>
    <div id="site-search" className="search-row" hidden={!searchOpen}>
      <form className="shell search-box" role="search" onSubmit={(event) => { event.preventDefault(); submitSearch(); }}>
        <input type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={(event) => setQuery(event.target.value)} />
        <button type="submit" className="button accent search-submit" aria-label={t.search}><Search size={17} aria-hidden="true" /></button>
      </form>
    </div>
  </header>;
}

export function Footer({ shop, status }) {
  const { t } = shop;
  const dayLabels = new Intl.DateTimeFormat(shop.language, { weekday: 'short', timeZone: 'UTC' });
  const schedule = [];
  for (const i of [1, 2, 3, 4, 5, 6, 0]) {
    const intervals = business.hours[i];
    const text = intervals.length ? intervals.map(({ opens, closes }) =>
      clockLabel(opens, shop.language) + ' – ' + clockLabel(closes, shop.language)).join(' / ') : t.closed;
    const last = schedule.at(-1);
    if (last?.text === text) last.end = i;
    else schedule.push({ start: i, end: i, text });
  }
  const day = (index) => dayLabels.format(new Date(Date.UTC(2026, 0, 4 + index)));
  const contact = business.demo ? {} : business.contact;
  const contactLinks = [
    [t.phone, contact.phone && 'tel:+' + contact.phone],
    [t.email, contact.email && 'mailto:' + contact.email],
    ['Instagram', contact.instagram],
    [t.location, contact.maps],
  ].filter(([, url]) => url);
  return <footer className="site-footer" id="contact">
    <div className="shell">
      <div className="footer-grid">
        <section className="footer-brand"><Brand shop={shop} light /><p>{shop.label(business.metadata.description)}</p></section>
        <section><h2>{t.hours}</h2><p><MapPin size={14} aria-hidden="true" />{shop.label(business.address)}</p>
          {schedule.map(({ start, end, text }) => <p key={days[start]}>{day(start)}{start !== end && ' – ' + day(end)} · {text}</p>)}
          <p className={status.open ? 'footer-open' : ''}>{t[status.open ? 'open' : 'closed']} · {t.storeTime}</p>
        </section>
        <section><h2>{t.categories}</h2><div className="footer-categories">{categories.map((category) =>
          <Link key={category.id} to={'/?category=' + category.id} onClick={(event) => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              event.preventDefault();
              shop.browse({ category: category.id }, true);
            }
          }}>{shop.label(category.name)}</Link>)}</div>
        </section>
        <section><h2>{t.support}</h2>
          {shop.features.inquiry && <button className="footer-action" type="button" onClick={() => shop.openPanel('cart')}><MessageCircle size={15} aria-hidden="true" />{t.submit}</button>}
          {contactLinks.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
          {business.delivery && <p>{shop.label(business.delivery)}</p>}
          {business.warranty && <p>{shop.label(business.warranty)}</p>}
        </section>
      </div>
      <div className="footer-bottom"><span>{t.concept}</span><span>© {new Date().getFullYear()} {shop.label(business.name)}{business.demo && ' · ' + t.fictional}</span></div>
    </div>
  </footer>;
}
