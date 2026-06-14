import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

function ProductItem({ product }) {
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="item item-thumbnail border p-2 mb-4 text-center rounded bg-white position-relative" style={{ transition: 'all 0.3s ease' }}>
      <Link to={`/product/${product.id}`} className="item-image d-block text-center mb-2" style={{ height: '150px', overflow: 'hidden' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
        {product.discount && (
          <div className="discount bg-danger text-white position-absolute px-2 py-1" style={{ top: '10px', left: '10px', fontSize: '11px', borderRadius: '3px' }}>
            {product.discount}
          </div>
        )}
      </Link>
      <div className="item-info">
        <h4 className="item-title m-b-5" style={{ fontSize: '14px', height: '40px', overflow: 'hidden' }}>
          <Link to={`/product/${product.id}`} style={{ fontWeight: '600', color: '#333' }}>
            {product.name}
          </Link>
        </h4>
        <p className="item-desc text-muted mb-2" style={{ fontSize: '12px', height: '36px', overflow: 'hidden' }}>
          {product.description}
        </p>
        <div className="d-flex align-items-center justify-content-center mb-2">
          <div className="item-price text-primary font-weight-bold mr-2" style={{ fontSize: '15px' }}>
            ${product.price.toFixed(2)}
          </div>
          {product.originalPrice && (
            <div className="item-discount-price text-muted text-decoration-line-through" style={{ fontSize: '13px', textDecoration: 'line-through' }}>
              ${product.originalPrice.toFixed(2)}
            </div>
          )}
        </div>
        <button 
          onClick={() => {
            addToCart(product, 1);
            alert(`${product.name} added to cart!`);
          }} 
          className="btn btn-inverse btn-sm btn-block"
          style={{ fontSize: '12px' }}
        >
          <i className="fa fa-shopping-cart mr-1"></i> Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
