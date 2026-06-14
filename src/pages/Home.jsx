import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductItem from '../components/ProductItem';

function Home() {
  const { products } = useContext(ShopContext);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: 'iMac',
      desc: 'The vision is brighter than ever.',
      price: '$2299.00',
      cover: '/assets/img/slider/slider-1-cover.jpg',
      prodImg: '/assets/img/slider/slider-1-product.png',
      link: '/product/imac-21-retina'
    },
    {
      title: 'iPhone X',
      desc: 'Say hello to the future.',
      price: '$1149.00',
      cover: '/assets/img/slider/slider-2-cover.jpg',
      prodImg: '/assets/img/slider/slider-2-product.png',
      link: '/product/iphone-6s-plus' // fallback details page
    },
    {
      title: 'Macbook Air',
      desc: 'Thin.Light.Powerful.\nAnd ready for anything',
      price: '$999.00',
      cover: '/assets/img/slider/slider-3-cover.jpg',
      prodImg: '', // none on third slide
      link: '/product/macbook-pro-retina'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = (e) => {
    e.preventDefault();
    setActiveSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = (e) => {
    e.preventDefault();
    setActiveSlide(prev => (prev + 1) % slides.length);
  };

  // Filter products for sections
  const trendingProducts = products.slice(0, 6);
  const phoneProducts = products.filter(p => p.category === 'Mobile Phone').slice(0, 6);
  const tabletProducts = products.filter(p => p.category === 'Tablet').slice(0, 6);

  return (
    <div>
      {/* Slider Carousel */}
      <div id="slider" className="section-container p-0 bg-black-darker position-relative" style={{ height: '450px', overflow: 'hidden' }}>
        {slides.map((slide, idx) => (
          <div 
            key={idx}
            className={`carousel-item position-absolute w-100 h-100 ${idx === activeSlide ? 'active d-flex' : 'd-none'}`} 
            style={{ 
              backgroundImage: `url(${slide.cover})`, 
              backgroundPosition: 'center 0', 
              backgroundSize: 'cover', 
              backgroundRepeat: 'no-repeat',
              transition: 'opacity 0.6s ease',
              opacity: idx === activeSlide ? 1 : 0,
              zIndex: idx === activeSlide ? 1 : 0
            }}
          >
            {slide.prodImg && (
              <div className="container position-relative h-100 d-none d-md-block">
                <img 
                  src={slide.prodImg} 
                  className="product-img right bottom position-absolute" 
                  alt="" 
                  style={{ right: '50px', bottom: '0', maxHeight: '90%', objectFit: 'contain' }}
                />
              </div>
            )}
            <div className="carousel-caption carousel-caption-left text-left w-100" style={{ zIndex: 10 }}>
              <div className="container">
                <h3 className="title m-b-5 animated fadeInLeft">{slide.title}</h3>
                <p className="m-b-15 animated fadeInLeft" style={{ whiteSpace: 'pre-line' }}>{slide.desc}</p>
                <div className="price m-b-30 animated fadeInLeft"><small>from</small> <span>{slide.price}</span></div>
                <Link to={slide.link} className="btn btn-outline btn-lg animated fadeInUp">Buy Now</Link>
              </div>
            </div>
          </div>
        ))}
        {/* Controls */}
        <a className="carousel-control-prev" href="#prev" onClick={prevSlide} style={{ zIndex: 5 }}> 
          <i className="fa fa-angle-left"></i> 
        </a>
        <a className="carousel-control-next" href="#next" onClick={nextSlide} style={{ zIndex: 5 }}> 
          <i className="fa fa-angle-right"></i> 
        </a>
      </div>

      {/* Promotions Section */}
      <div id="promotions" className="section-container bg-white">
        <div className="container">
          <h4 className="section-title clearfix text-left">
            <Link to="/product" className="pull-right text-primary" style={{ fontSize: '14px' }}>SHOW ALL</Link>
            Exclusive promotions
            <small className="d-block text-muted">Limited time offer on select electronics!</small>
          </h4>
          <div className="row row-space-10">
            <div className="col-lg-6">
              <div className="promotion promotion-lg bg-black-darker text-left p-4 rounded text-white d-flex align-items-center justify-content-between" style={{ minHeight: '260px', backgroundImage: 'url(/assets/img/product/product-iphone-se.png)', backgroundRepeat: 'no-repeat', backgroundPosition: 'right bottom', backgroundSize: 'contain' }}>
                <div className="promotion-caption w-50">
                  <h4 className="promotion-title font-weight-bold">iPhone SE</h4>
                  <div className="promotion-price text-warning mb-2"><small>from</small> $299.00</div>
                  <p className="promotion-desc mb-3" style={{ fontSize: '13px' }}>A big step for small. A beloved design. Now with more to love.</p>
                  <Link to="/product/iphone-se-32" className="btn btn-warning btn-sm">View Details</Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="promotion bg-blue text-white p-3 rounded mb-2 d-flex flex-column justify-content-between" style={{ minHeight: '125px' }}>
                <div>
                  <h4 className="promotion-title m-0">Apple Watch</h4>
                  <div className="promotion-price text-warning"><small>from</small> $299.00</div>
                </div>
                <Link to="/product/apple-watch-steel" className="text-white font-weight-bold" style={{ fontSize: '12px' }}>View More &rarr;</Link>
              </div>
              <div className="promotion bg-light text-dark p-3 rounded d-flex flex-column justify-content-between" style={{ minHeight: '125px' }}>
                <div>
                  <h4 className="promotion-title m-0">Mac Mini</h4>
                  <div className="promotion-price text-primary"><small>from</small> $199.00</div>
                </div>
                <Link to="/product?q=mini" className="text-primary font-weight-bold" style={{ fontSize: '12px' }}>View More &rarr;</Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="promotion bg-light text-dark p-3 rounded mb-2 d-flex flex-column justify-content-between" style={{ minHeight: '125px' }}>
                <div>
                  <h4 className="promotion-title m-0">Apple Accessories</h4>
                  <div className="promotion-price text-primary"><small>from</small> $99.00</div>
                </div>
                <Link to="/product?category=Gadget" className="text-primary font-weight-bold" style={{ fontSize: '12px' }}>View More &rarr;</Link>
              </div>
              <div className="promotion bg-dark text-white p-3 rounded d-flex flex-column justify-content-between" style={{ minHeight: '125px' }}>
                <div>
                  <h4 className="promotion-title m-0">Mac Pro</h4>
                  <div className="promotion-price text-warning"><small>from</small> $1,299.00</div>
                </div>
                <Link to="/product?q=pro" className="text-warning font-weight-bold" style={{ fontSize: '12px' }}>View More &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Items */}
      <div id="trending-items" className="section-container bg-light py-5">
        <div className="container">
          <h4 className="section-title text-left clearfix">
            Trending Items
            <small className="d-block text-muted">Shop and get your favourite items at amazing prices!</small>
          </h4>
          <div className="row row-space-10">
            {trendingProducts.map((product) => (
              <div key={product.id} className="col-lg-2 col-md-4 col-6">
                <ProductItem product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile list with sidebar */}
      <div id="mobile-list" className="section-container bg-white py-5">
        <div className="container">
          <h4 className="section-title text-left clearfix">
            <Link to="/product?category=Mobile Phone" className="pull-right text-primary" style={{ fontSize: '14px' }}>SHOW ALL</Link>
            Mobile Phones
            <small className="d-block text-muted">Shop and get your favourite phone at amazing prices!</small>
          </h4>
          <div className="category-container">
            <div className="category-sidebar">
              <ul className="category-list text-left">
                <li className="list-header">Top Brands</li>
                <li><Link to="/product?brand=Apple">Apple</Link></li>
                <li><Link to="/product?brand=Samsung">Samsung</Link></li>
                <li><Link to="/product?brand=Sony">Sony</Link></li>
                <li><Link to="/product?brand=Microsoft">Microsoft</Link></li>
                <li><Link to="/product?brand=Asus">Asus</Link></li>
                <li><Link to="/product">All Brands</Link></li>
              </ul>
            </div>
            <div className="category-detail">
              <div className="row">
                {phoneProducts.map(product => (
                  <div key={product.id} className="col-lg-4 col-md-6 col-12">
                    <ProductItem product={product} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet list with sidebar */}
      <div id="tablet-list" className="section-container bg-light py-5">
        <div className="container">
          <h4 className="section-title text-left clearfix">
            <Link to="/product?category=Tablet" className="pull-right text-primary" style={{ fontSize: '14px' }}>SHOW ALL</Link>
            Tablets
            <small className="d-block text-muted">Shop and get your favourite tablet at amazing prices!</small>
          </h4>
          <div className="category-container">
            <div className="category-sidebar">
              <ul className="category-list text-left">
                <li className="list-header">Top Brands</li>
                <li><Link to="/product?brand=Apple">Apple</Link></li>
                <li><Link to="/product?brand=Samsung">Samsung</Link></li>
                <li><Link to="/product?brand=Sony">Sony</Link></li>
                <li><Link to="/product?brand=HP">HP</Link></li>
                <li><Link to="/product?brand=Huawei">Huawei</Link></li>
                <li><Link to="/product">All Brands</Link></li>
              </ul>
            </div>
            <div className="category-detail">
              <div className="row">
                {tabletProducts.map(product => (
                  <div key={product.id} className="col-lg-4 col-md-6 col-12">
                    <ProductItem product={product} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
