import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatINR } from '../config/siteConfig';
import {
  DIGITAL_PRODUCT_CATEGORIES,
  DIGITAL_PRODUCTS,
  type DigitalProductCategory,
} from '../data/siteData';
import { BrandImage, makeNavHandler, type NavigateFn } from './SharedUI';

interface DigitalProductsShowcaseProps {
  onNavigate?: NavigateFn;
  onOpenEnquiry?: (itemTitle: string, source: string) => void;
  sourcePrefix?: string;
  showFilters?: boolean;
}

export const DigitalProductsShowcase: React.FC<DigitalProductsShowcaseProps> = ({
  onNavigate,
  showFilters = true,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | DigitalProductCategory>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return DIGITAL_PRODUCTS;
    return DIGITAL_PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      {showFilters && (
        <div
          className="ds-dp-filters"
          role="tablist"
          aria-label="Filter digital products by category"
        >
          {DIGITAL_PRODUCT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ds-dp-filter-btn${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="ds-dp-grid">
        {filteredProducts.map((product) => {
          const href = `/digital-products/${product.slug}`;
          return (
            <article key={product.slug} className="ds-dp-card">
              <a
                href={href}
                onClick={onNavigate ? makeNavHandler(onNavigate, href) : undefined}
                className="ds-dp-card-btn"
                aria-label={`View and order ${product.title}, ${formatINR(product.price)}`}
              >
                <div className="ds-dp-cover-wrap">
                  <BrandImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="ds-dp-cover-img"
                    fallbackTitle={product.title}
                  />
                </div>

                <div className="ds-dp-card-body">
                  <h3 className="ds-dp-question">{product.question}</h3>
                  <div className="ds-dp-meta-row">
                    <p className="ds-dp-price tabular-nums">{formatINR(product.price)}</p>
                    <span className="ds-dp-order-cta">
                      <span>Order Now</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          );
        })}
      </div>
    </>
  );
};
