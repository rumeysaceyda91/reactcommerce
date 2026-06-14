import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

function Header() {
  const { cart, getCartSubtotal, removeFromCart } = useContext(ShopContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null); // 'store', 'acc', 'pages', 'cart'

  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal('');
    }
  };

  const toggleDropdown = (name) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  return (
    <div id="header" className="header">
      <div className="container">
        <div className="header-container d-flex align-items-center justify-content-between position-relative">
          {/* Mobile toggle button */}
          <button 
            type="button" 
            className={`navbar-toggle collapsed ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>

          {/* Logo */}
          <div className="header-logo">
            <Link to="/">
              <span className="brand-logo"></span>
              <span className="brand-text">
                <span className="text-primary">Color</span>Admin
                <small>e-commerce frontend theme</small>
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className={`header-nav ${mobileMenuOpen ? 'show' : ''}`}>
            <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`} id="navbar-collapse">
              <ul className="nav">
                <li><Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
                
                {/* Store Dropdown */}
                <li className={`dropdown dropdown-full-width dropdown-hover ${activeDropdown === 'store' ? 'show' : ''}`}>
                  <a href="#store" onClick={(e) => { e.preventDefault(); toggleDropdown('store'); }}>
                    Our Store <b className="caret"></b>
                    <span className="arrow top"></span>
                  </a>
                  <div className={`dropdown-menu p-0 ${activeDropdown === 'store' ? 'show' : ''}`} style={{ display: activeDropdown === 'store' ? 'block' : 'none' }}>
                    <div className="dropdown-menu-container">
                      <div className="dropdown-menu-sidebar">
                        <h4 className="title">Shop By Categories</h4>
                        <ul className="dropdown-menu-list">
                          <li><Link to="/product?category=Mobile Phone" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Mobile Phone</Link></li>
                          <li><Link to="/product?category=Tablet" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Tablet</Link></li>
                          <li><Link to="/product?category=Laptop" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Laptop</Link></li>
                          <li><Link to="/product?category=Desktop" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Desktop</Link></li>
                          <li><Link to="/product?category=TV" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>TV</Link></li>
                          <li><Link to="/product?category=Gadget" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Gadget</Link></li>
                        </ul>
                      </div>
                      <div className="dropdown-menu-content">
                        <h4 className="title">Shop By Popular Phone</h4>
                        <div className="row">
                          <div className="col-lg-3">
                            <ul className="dropdown-menu-list">
                              <li><Link to="/product/iphone-6s-16" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> iPhone 6s</Link></li>
                              <li><Link to="/product/iphone-6s-plus" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> iPhone 6s Plus</Link></li>
                              <li><Link to="/product/iphone-se-32" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> iPhone SE</Link></li>
                            </ul>
                          </div>
                          <div className="col-lg-3">
                            <ul className="dropdown-menu-list">
                              <li><Link to="/product/samsung-s7-edge" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> Galaxy S7 Edge</Link></li>
                              <li><Link to="/product/samsung-note5-black" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> Galaxy Note 5</Link></li>
                            </ul>
                          </div>
                          <div className="col-lg-3">
                            <ul className="dropdown-menu-list">
                              <li><Link to="/product/lumia-532-orange" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> Lumia 531</Link></li>
                            </ul>
                          </div>
                          <div className="col-lg-3">
                            <ul className="dropdown-menu-list">
                              <li><Link to="/product/sony-xperia-z" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><i className="fa fa-fw fa-angle-right text-muted"></i> Xperia Z</Link></li>
                            </ul>
                          </div>
                        </div>
                        <h4 className="title">Shop By Brand</h4>
                        <ul className="dropdown-brand-list m-b-0">
                          <li><Link to="/product?brand=Apple" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-apple.png" alt="Apple" /></Link></li>
                          <li><Link to="/product?brand=Samsung" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-samsung.png" alt="Samsung" /></Link></li>
                          <li><Link to="/product?brand=HTC" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-htc.png" alt="HTC" /></Link></li>
                          <li><Link to="/product?brand=Microsoft" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-microsoft.png" alt="Microsoft" /></Link></li>
                          <li><Link to="/product?brand=Nokia" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-nokia.png" alt="Nokia" /></Link></li>
                          <li><Link to="/product?brand=BlackBerry" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-blackberry.png" alt="Blackberry" /></Link></li>
                          <li><Link to="/product?brand=Sony" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}><img src="/assets/img/brand/brand-sony.png" alt="Sony" /></Link></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>

                {/* Accessories Dropdown */}
                <li className={`dropdown dropdown-hover ${activeDropdown === 'acc' ? 'show' : ''}`}>
                  <a href="#acc" onClick={(e) => { e.preventDefault(); toggleDropdown('acc'); }}>
                    Accessories <b className="caret"></b>
                    <span className="arrow top"></span>
                  </a>
                  <div className={`dropdown-menu ${activeDropdown === 'acc' ? 'show' : ''}`} style={{ display: activeDropdown === 'acc' ? 'block' : 'none' }}>
                    <Link className="dropdown-item" to="/product?category=Mobile Phone" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Mobile Phone</Link>
                    <Link className="dropdown-item" to="/product?category=Tablet" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Tablet</Link>
                    <Link className="dropdown-item" to="/product?category=TV" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>TV</Link>
                    <Link className="dropdown-item" to="/product?category=Desktop" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Desktop</Link>
                    <Link className="dropdown-item" to="/product?category=Laptop" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Laptop</Link>
                    <Link className="dropdown-item" to="/product?category=Gadget" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Gadgets</Link>
                  </div>
                </li>

                <li><Link to="/product?arrival=new" onClick={() => setMobileMenuOpen(false)}>New Arrival</Link></li>

                {/* Pages Dropdown */}
                <li className={`dropdown dropdown-hover ${activeDropdown === 'pages' ? 'show' : ''}`}>
                  <a href="#pages" onClick={(e) => { e.preventDefault(); toggleDropdown('pages'); }}>
                    Pages <b className="caret"></b>
                    <span className="arrow top"></span>
                  </a>
                  <div className={`dropdown-menu ${activeDropdown === 'pages' ? 'show' : ''}`} style={{ display: activeDropdown === 'pages' ? 'block' : 'none' }}>
                    <Link className="dropdown-item" to="/" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Home</Link>
                    <Link className="dropdown-item" to="/product" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Product Page</Link>
                    <Link className="dropdown-item" to="/product/iphone-6s-plus" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Product Details Page</Link>
                    <Link className="dropdown-item" to="/checkout/cart" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Checkout Cart</Link>
                    <Link className="dropdown-item" to="/checkout/info" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Checkout Shipping</Link>
                    <Link className="dropdown-item" to="/checkout/payment" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Checkout Payment</Link>
                    <Link className="dropdown-item" to="/checkout/complete" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Checkout Complete</Link>
                    <Link className="dropdown-item" to="/account" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>My Account</Link>
                    <Link className="dropdown-item" to="/contact" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>Contact Us</Link>
                    <Link className="dropdown-item" to="/about" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>About Us</Link>
                    <Link className="dropdown-item" to="/faq" onClick={() => { setActiveDropdown(null); setMobileMenuOpen(false); }}>FAQ</Link>
                  </div>
                </li>

                {/* Search Menu Trigger */}
                <li className={`dropdown dropdown-hover ${searchOpen ? 'show' : ''}`}>
                  <a href="#search" onClick={(e) => { e.preventDefault(); setSearchOpen(!searchOpen); }}>
                    <i className="fa fa-search search-btn"></i>
                    <span className="arrow top"></span>
                  </a>
                  <div className={`dropdown-menu p-15 ${searchOpen ? 'show' : ''}`} style={{ display: searchOpen ? 'block' : 'none', minWidth: '250px', position: 'absolute', right: 0 }}>
                    <form onSubmit={handleSearchSubmit}>
                      <div className="input-group">
                        <input 
                          type="text" 
                          placeholder="Search products..." 
                          className="form-control bg-silver-lighter" 
                          value={searchVal}
                          onChange={(e) => setSearchVal(e.target.value)}
                        />
                        <div className="input-group-append">
                          <button className="btn btn-inverse" type="submit"><i class="fa fa-search"></i></button>
                        </div>
                      </div>
                    </form>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Header Controls (Cart dropdown & Login) */}
          <div className="header-nav">
            <ul className="nav pull-right flex-row align-items-center">
              {/* Shopping Bag Dropdown */}
              <li className={`dropdown dropdown-hover mr-2 ${activeDropdown === 'cart' ? 'show' : ''}`}>
                <a href="#cart" className="header-cart d-flex align-items-center" onClick={(e) => { e.preventDefault(); toggleDropdown('cart'); }}>
                  <i className="fa fa-shopping-bag"></i>
                  <span className="total">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  <span className="arrow top"></span>
                </a>
                <div 
                  className={`dropdown-menu dropdown-menu-cart p-0 ${activeDropdown === 'cart' ? 'show' : ''}`} 
                  style={{ display: activeDropdown === 'cart' ? 'block' : 'none', position: 'absolute', right: 0, width: '300px', zIndex: 1050 }}
                >
                  <div className="cart-header">
                    <h4 className="cart-title">Shopping Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h4>
                  </div>
                  <div className="cart-body" style={{ maxHeight: '250px', overflowY: 'auto' }}>
                    {cart.length === 0 ? (
                      <p className="text-center p-15 m-0 text-muted">Your cart is empty.</p>
                    ) : (
                      <ul className="cart-item">
                        {cart.map((item, idx) => (
                          <li key={idx} className="d-flex align-items-center justify-content-between p-2" style={{ borderBottom: '1px solid #eee' }}>
                            <div className="cart-item-image" style={{ width: '40px' }}><img src={item.product.image} alt="" style={{ maxWidth: '100%' }} /></div>
                            <div className="cart-item-info flex-grow-1 px-2">
                              <h4 className="m-0" style={{ fontSize: '12px', fontWeight: 'bold' }}>{item.product.name}</h4>
                              <p className="price m-0 text-primary" style={{ fontSize: '11px' }}>{item.quantity} x ${item.product.price.toFixed(2)}</p>
                            </div>
                            <div className="cart-item-close">
                              <a 
                                href="#remove" 
                                onClick={(e) => { e.preventDefault(); removeFromCart(item.product.id); }} 
                                style={{ fontSize: '18px', color: '#999', cursor: 'pointer' }}
                              >
                                &times;
                              </a>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {cart.length > 0 && (
                    <div className="cart-footer">
                      <div className="d-flex justify-content-between mb-2 px-3 pt-2 font-weight-bold">
                        <span>Subtotal:</span>
                        <span>${getCartSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="row row-space-10 px-3 pb-3">
                        <div className="col-6">
                          <Link to="/checkout/cart" className="btn btn-default btn-theme btn-block" onClick={() => setActiveDropdown(null)}>View Cart</Link>
                        </div>
                        <div className="col-6">
                          <Link to="/checkout/info" className="btn btn-inverse btn-theme btn-block" onClick={() => setActiveDropdown(null)}>Checkout</Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </li>
              
              <li className="divider"></li>
              
              {/* Account Link */}
              <li>
                <Link to="/account" className="d-flex align-items-center">
                  <img src="/assets/img/user/user-1.jpg" className="user-img rounded-circle mr-1" alt="" style={{ width: '28px', height: '28px' }} /> 
                  <span className="d-none d-xl-inline">My Account</span>
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Header;
