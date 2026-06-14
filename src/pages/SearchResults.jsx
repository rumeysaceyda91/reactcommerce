import React, { useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductItem from '../components/ProductItem';

function SearchResults() {
  const { products } = useContext(ShopContext);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = products.filter(product => {
    const term = query.toLowerCase();
    return (
      product.name.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  });

  return (
    <div className="section-container bg-white py-5 text-left" id="search-results">
      <div className="container">
        
        <h4 className="section-title border-bottom pb-2 mb-4">
          Search Results
          <small className="d-block text-muted">Showing matches for query: <strong className="text-primary">"{query}"</strong></small>
        </h4>

        {results.length === 0 ? (
          <div className="text-center py-5">
            <i className="fa fa-search fa-4x text-muted mb-3"></i>
            <h4>No Matches Found</h4>
            <p className="text-muted">We couldn't find any items matching your search query. Try other keywords or browse our catalog.</p>
            <div className="d-flex justify-content-center gap-2">
              <Link to="/product" className="btn btn-primary btn-theme mr-2">Browse Store</Link>
              <Link to="/" className="btn btn-default border btn-theme">Go Home</Link>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-muted mb-4">Found {results.length} matching products:</p>
            <div className="row">
              {results.map((product) => (
                <div key={product.id} className="col-lg-3 col-md-6 col-12">
                  <ProductItem product={product} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default SearchResults;
