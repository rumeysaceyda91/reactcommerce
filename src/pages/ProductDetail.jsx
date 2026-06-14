import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductItem from '../components/ProductItem';

function ProductDetail() {
  const { id } = useParams();
  const { products, addToCart } = useContext(ShopContext);
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('desc'); // desc, specs, reviews
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setQuantity(1);
      setActiveImage(foundProduct.image);
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h4>Product Not Found</h4>
        <p>The product you are looking for does not exist or has been removed.</p>
        <Link to="/product" className="btn btn-primary">Back to Store</Link>
      </div>
    );
  }

  // Get related products from same category
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addToCart(product, quantity);
    alert(`${quantity}x ${product.name} added to cart!`);
  };

  return (
    <div className="section-container bg-white py-5 text-left">
      <div className="container">
        
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb bg-transparent p-0">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item"><Link to={`/product?category=${product.category}`}>{product.category}</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{product.brand}</li>
          </ol>
        </nav>

        {/* Product Details Section */}
        <div className="row mb-5">
          {/* Gallery Column */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div className="border text-center p-4 rounded bg-light mb-3" style={{ height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img 
                src={activeImage} 
                alt={product.name} 
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
            {/* Gallery Thumbnails */}
            <div className="row row-space-10">
              {[product.image, '/assets/img/product/product-ipad-pro.png', '/assets/img/product/product-iphone.png'].map((imgUrl, idx) => (
                <div key={idx} className="col-3" style={{ cursor: 'pointer' }} onClick={() => setActiveImage(imgUrl)}>
                  <div className={`border p-2 rounded text-center bg-light ${activeImage === imgUrl ? 'border-primary' : ''}`} style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={imgUrl} alt="" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Column */}
          <div className="col-md-6">
            <h1 className="m-0 mb-2 font-weight-bold" style={{ fontSize: '24px', letterSpacing: 'normal' }}>{product.name}</h1>
            
            {/* Reviews summary */}
            <div className="d-flex align-items-center mb-3 text-warning">
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star-half-alt"></i>
              <span className="text-muted ml-2" style={{ fontSize: '13px' }}>(24 customer reviews)</span>
            </div>

            {/* Price */}
            <div className="d-flex align-items-center mb-4">
              <h3 className="text-primary font-weight-bold m-0 mr-3" style={{ fontSize: '28px' }}>
                ${product.price.toFixed(2)}
              </h3>
              {product.originalPrice && (
                <span className="text-muted text-decoration-line-through" style={{ textDecoration: 'line-through', fontSize: '18px' }}>
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="mb-4">
              <h5 className="font-weight-bold" style={{ fontSize: '14px' }}>Overview</h5>
              <p className="text-muted" style={{ fontSize: '14px', lineHeight: '1.6' }}>{product.description}</p>
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div className="d-flex align-items-center mb-4 pb-4 border-bottom">
              <div className="mr-4">
                <span className="d-block text-muted mb-1" style={{ fontSize: '12px' }}>Quantity</span>
                <div className="input-group" style={{ width: '120px' }}>
                  <div className="input-group-prepend">
                    <button 
                      className="btn btn-outline-secondary" 
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    >
                      <i className="fa fa-minus"></i>
                    </button>
                  </div>
                  <input 
                    type="text" 
                    className="form-control text-center" 
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      if (!isNaN(val) && val > 0) setQuantity(val);
                    }}
                  />
                  <div className="input-group-append">
                    <button 
                      className="btn btn-outline-secondary" 
                      onClick={() => setQuantity(prev => prev + 1)}
                    >
                      <i className="fa fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex-grow-1 pt-3">
                <button 
                  onClick={handleAdd}
                  className="btn btn-inverse btn-lg btn-block btn-theme"
                >
                  <i className="fa fa-shopping-cart mr-2"></i> Add to Shopping Cart
                </button>
              </div>
            </div>

            {/* Meta tags */}
            <div className="text-muted" style={{ fontSize: '13px' }}>
              <div className="mb-1"><strong>Brand:</strong> {product.brand}</div>
              <div className="mb-1"><strong>Category:</strong> {product.category}</div>
              <div><strong>Status:</strong> <span className="text-success font-weight-bold">In Stock</span></div>
            </div>
          </div>
        </div>

        {/* Informational Tabs */}
        <div className="row mb-5">
          <div className="col-12">
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <button 
                  className={`nav-link border-0 font-weight-bold bg-transparent ${activeTab === 'desc' ? 'active text-primary border-bottom border-primary' : 'text-muted'}`}
                  onClick={() => setActiveTab('desc')}
                >
                  Description
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link border-0 font-weight-bold bg-transparent ${activeTab === 'specs' ? 'active text-primary border-bottom border-primary' : 'text-muted'}`}
                  onClick={() => setActiveTab('specs')}
                >
                  Specifications
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link border-0 font-weight-bold bg-transparent ${activeTab === 'reviews' ? 'active text-primary border-bottom border-primary' : 'text-muted'}`}
                  onClick={() => setActiveTab('reviews')}
                >
                  Reviews (2)
                </button>
              </li>
            </ul>
            <div className="tab-content border border-top-0 p-4 rounded-bottom" style={{ minHeight: '150px' }}>
              {activeTab === 'desc' && (
                <div>
                  <h5 className="font-weight-bold mb-3" style={{ fontSize: '16px' }}>Product Description</h5>
                  <p className="text-muted">{product.description}</p>
                  <p className="text-muted">Designed for peak reliability and elegant operation, this item has passed premium quality standards and integrates seamless technology stack options.</p>
                </div>
              )}
              {activeTab === 'specs' && (
                <div>
                  <h5 className="font-weight-bold mb-3" style={{ fontSize: '16px' }}>Key Technical Specifications</h5>
                  <table className="table table-bordered text-muted" style={{ fontSize: '13px' }}>
                    <tbody>
                      <tr>
                        <td width="30%"><strong>Product Category</strong></td>
                        <td>{product.category}</td>
                      </tr>
                      <tr>
                        <td><strong>Brand Manufacturer</strong></td>
                        <td>{product.brand}</td>
                      </tr>
                      {product.features.map((feature, idx) => (
                        <tr key={idx}>
                          <td><strong>Feature {idx + 1}</strong></td>
                          <td>{feature}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {activeTab === 'reviews' && (
                <div>
                  <h5 className="font-weight-bold mb-4" style={{ fontSize: '16px' }}>Customer Reviews</h5>
                  <div className="media mb-4">
                    <img src="/assets/img/user/user-1.jpg" className="mr-3 rounded-circle" alt="..." style={{ width: '40px' }} />
                    <div className="media-body">
                      <h6 className="mt-0 font-weight-bold m-0">John Doe <span className="text-warning ml-2" style={{ fontSize: '12px' }}><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i></span></h6>
                      <small className="text-muted">October 14, 2025</small>
                      <p className="text-muted mt-2" style={{ fontSize: '13px' }}>Absolutely perfect! The screen is extremely vibrant, and the responsiveness exceeded all my expectations. Worth every single dollar.</p>
                    </div>
                  </div>
                  <div className="media">
                    <img src="/assets/img/user/user-1.jpg" className="mr-3 rounded-circle" alt="..." style={{ width: '40px' }} />
                    <div className="media-body">
                      <h6 className="mt-0 font-weight-bold m-0">Jane Smith <span className="text-warning ml-2" style={{ fontSize: '12px' }}><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star-half-alt"></i></span></h6>
                      <small className="text-muted">September 29, 2025</small>
                      <p className="text-muted mt-2" style={{ fontSize: '13px' }}>Very pleased with the purchase. The battery life is impressive. The customer care tracker also kept me updated on the delivery dates.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-5">
            <h4 className="section-title text-left clearfix border-bottom pb-2 mb-4">
              Related Products
              <small className="d-block text-muted">Check out these similar options from the store catalog</small>
            </h4>
            <div className="row">
              {relatedProducts.map(prod => (
                <div key={prod.id} className="col-lg-3 col-md-6 col-6">
                  <ProductItem product={prod} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ProductDetail;
