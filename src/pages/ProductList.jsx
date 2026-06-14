import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductItem from '../components/ProductItem';

function ProductList() {
  const { products } = useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();

  // Selected filters in state
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [sortBy, setSortBy] = useState('popular'); // popular, price-low, price-high

  // Brands present in dataset
  const availableBrands = Array.from(new Set(products.map(p => p.brand)));

  // Sync state with URL params on load
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    } else {
      setSelectedCategory('All');
    }

    const brand = searchParams.get('brand');
    if (brand) {
      setSelectedBrands([brand]);
    } else {
      setSelectedBrands([]);
    }
  }, [searchParams]);

  // Brand checkbox handler
  const handleBrandChange = (brandName) => {
    setSelectedBrands(prev => {
      if (prev.includes(brandName)) {
        return prev.filter(b => b !== brandName);
      } else {
        return [...prev, brandName];
      }
    });
  };

  // Reset filters
  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrands([]);
    setMaxPrice(1500);
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredProducts = products.filter(product => {
    // Category check
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }
    // Brand check
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }
    // Price check
    if (product.price > maxPrice) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    // Default popular: sorting by ID or name
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="section-container bg-white py-5">
      <div className="container">
        <div className="row">
          
          {/* Sidebar Filter Panel */}
          <div className="col-lg-3 col-md-4 mb-4 mb-md-0 text-left">
            <div className="card p-3 border">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="m-0 font-weight-bold" style={{ fontSize: '16px' }}>Filter Results</h5>
                <button onClick={resetFilters} className="btn btn-link btn-sm p-0 text-danger" style={{ textDecoration: 'none' }}>
                  Reset All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-4">
                <h6 className="font-weight-bold border-bottom pb-2" style={{ fontSize: '14px' }}>Categories</h6>
                <ul className="list-unstyled">
                  {['All', 'Mobile Phone', 'Tablet', 'Desktop', 'Laptop', 'TV', 'Gadget'].map((cat, idx) => (
                    <li key={idx} className="my-1">
                      <a 
                        href={`#cat-${cat}`}
                        onClick={(e) => { e.preventDefault(); setSelectedCategory(cat); }}
                        className={selectedCategory === cat ? 'text-primary font-weight-bold' : 'text-dark'}
                        style={{ fontSize: '13px', textDecoration: 'none' }}
                      >
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Filter */}
              <div className="mb-4">
                <h6 className="font-weight-bold border-bottom pb-2" style={{ fontSize: '14px' }}>Price Range</h6>
                <div className="d-flex justify-content-between align-items-center mb-2" style={{ fontSize: '12px' }}>
                  <span>Min: $0</span>
                  <span className="font-weight-bold text-primary">Max: ${maxPrice}</span>
                </div>
                <input 
                  type="range" 
                  className="custom-range w-100" 
                  min="0" 
                  max="1500" 
                  step="50"
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>

              {/* Brands Filter */}
              <div>
                <h6 className="font-weight-bold border-bottom pb-2" style={{ fontSize: '14px' }}>Brands</h6>
                <div style={{ maxHeight: '180px', overflowY: 'auto' }}>
                  {availableBrands.map((brand, idx) => (
                    <div className="form-check my-1" key={idx}>
                      <input 
                        type="checkbox" 
                        className="form-check-input" 
                        id={`brand-${brand}`}
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandChange(brand)}
                      />
                      <label className="form-check-label" htmlFor={`brand-${brand}`} style={{ fontSize: '13px', cursor: 'pointer' }}>
                        {brand}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Main Products Grid */}
          <div className="col-lg-9 col-md-8 text-left">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
              <div>
                <h4 className="m-0 font-weight-bold text-dark" style={{ fontSize: '18px' }}>
                  {selectedCategory} Catalog
                </h4>
                <small className="text-muted">Showing {filteredProducts.length} items</small>
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2 text-muted" style={{ fontSize: '13px' }}>Sort By:</span>
                <select 
                  className="form-control form-control-sm"
                  style={{ width: '150px' }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popular">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-5">
                <i className="fa fa-exclamation-circle fa-3x text-muted mb-3"></i>
                <h5>No Products Found</h5>
                <p className="text-muted">Try clearing some filters to view products.</p>
                <button className="btn btn-primary btn-sm" onClick={resetFilters}>Reset Filters</button>
              </div>
            ) : (
              <div className="row">
                {filteredProducts.map(product => (
                  <div key={product.id} className="col-lg-4 col-md-6 col-12">
                    <ProductItem product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductList;
