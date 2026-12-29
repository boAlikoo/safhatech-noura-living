import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Availability, Favorite, Photo } from './Common.jsx';
import { defaultVariant, displayPrice, discount } from '../utils/catalog.js';

// NOURA card: photo and name open the details page; one action adds to the inquiry cart,
// or opens the details page first when the piece needs a size or color choice.
export default function ProductCard({ product, shop, index = 0 }) {
  const { t } = shop;
  const name = shop.label(product.name);
  const price = displayPrice(product);
  const variant = defaultVariant(product);
  const url = '/products/' + product.slug;
  const hasChoices = Boolean(product.variants?.length);
  const reduction = discount(price, product.originalPrice);
  return <article className="product-card" data-reveal style={{ '--i': index % 4 }}>
    <div className="product-media">
      <Link to={url} aria-label={t.details + ': ' + name}><Photo src={product.images[0]} alt={name} /></Link>
      <Favorite product={product} shop={shop} />
    </div>
    <div className="product-copy">
      <h3><Link to={url}>{name}</Link></h3>
      <p className="product-spec">{shop.label(product.summary) || shop.brandName(product.brandId)}</p>
      <div className="card-meta">
        <div className="card-price">{price === null ? <span>{t.ask}</span> : <bdi>{shop.price(price)}</bdi>}
          {reduction > 0 && <del><bdi>{shop.price(product.originalPrice)}</bdi></del>}</div>
        <Availability status={variant?.availability ?? product.availability} t={t} />
      </div>
      {shop.features.inquiry && (hasChoices
        ? <Link className="button primary card-action" to={url} aria-label={t.configuration + ': ' + name}>{t.configuration}</Link>
        : <button className="button primary card-action" type="button" aria-label={t.add + ': ' + name}
          onClick={() => shop.add(product, null, 1)}>
          <ShoppingBag size={16} aria-hidden="true" />{t.add}</button>)}
    </div>
  </article>;
}
