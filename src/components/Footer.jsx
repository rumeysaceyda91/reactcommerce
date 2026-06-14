import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
      {/* Policy segment that is present above footer in most templates */}
      <div id="policy" className="section-container bg-white">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-4 mb-4 mb-md-0">
              <div className="policy">
                <div className="policy-icon"><i className="fa fa-truck"></i></div>
                <div className="policy-info">
                  <h4>Free Delivery Over $100</h4>
                  <p>Order today and receive free standard shipping for purchases over $100.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 mb-4 mb-md-0">
              <div className="policy">
                <div className="policy-icon"><i className="fa fa-umbrella"></i></div>
                <div className="policy-info">
                  <h4>1 Year Warranty For Phones</h4>
                  <p>All phone devices are covered under our extensive 1-year product warranty.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4">
              <div className="policy">
                <div className="policy-icon"><i className="fa fa-user-md"></i></div>
                <div className="policy-info">
                  <h4>6 Month Warranty For Accessories</h4>
                  <p>Cables, chargers, and tablets accessories include a 6-month swap policy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter subscribe segment */}
      <div id="subscribe" className="section-container">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="subscription">
                <div className="subscription-intro">
                  <h4>LET'S STAY IN TOUCH</h4>
                  <p>Get updates on sales specials, promotions, and new product announcements</p>
                </div>
                <div className="subscription-form">
                  <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
                    <div className="input-group">
                      <input type="email" required className="form-control" placeholder="Enter Email Address" />
                      <div className="input-group-append">
                        <button type="submit" className="btn btn-inverse"><i className="fa fa-angle-right"></i></button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="social">
                <div className="social-intro">
                  <h4>FOLLOW US</h4>
                  <p>Connect with us on social media for exclusive announcements!</p>
                </div>
                <div className="social-list">
                  <a href="#"><i className="fab fa-facebook"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                  <a href="#"><i className="fab fa-dribbble"></i></a>
                  <a href="#"><i className="fab fa-google-plus"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div id="footer" className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <h4 className="footer-header">ABOUT US</h4>
              <p>
                Color Admin is a premium, responsive e-commerce web platform offering state-of-the-art tech gadgets, mobile phones, and computers at the best market prices.
              </p>
              <p className="mb-lg-4 mb-0">
                Our mission is to combine visual elegance with top-tier user experiences to make online shopping seamless and enjoyable.
              </p>
            </div>
            <div className="col-lg-3">
              <h4 className="footer-header">RELATED LINKS</h4>
              <ul className="fa-ul mb-lg-4 mb-0">
                <li><i className="fa fa-li fa-angle-right"></i> <Link to="/about">About Us</Link></li>
                <li><i className="fa fa-li fa-angle-right"></i> <Link to="/faq">Frequently Asked Questions</Link></li>
                <li><i className="fa fa-li fa-angle-right"></i> <Link to="/contact">Contact Support</Link></li>
                <li><i className="fa fa-li fa-angle-right"></i> <a href="#">Terms of Use</a></li>
                <li><i className="fa fa-li fa-angle-right"></i> <a href="#">Careers</a></li>
                <li><i className="fa fa-li fa-angle-right"></i> <a href="#">Payment Method</a></li>
                <li><i className="fa fa-li fa-angle-right"></i> <a href="#">Privacy & Policy</a></li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h4 className="footer-header">LATEST PRODUCTS</h4>
              <ul className="list-unstyled list-product mb-lg-4 mb-0">
                <li>
                  <div className="image">
                    <img src="/assets/img/product/product-iphone.png" alt="" style={{ maxWidth: '30px' }} />
                  </div>
                  <div className="info">
                    <h4 className="info-title"><Link to="/product/iphone-6s-plus">iPhone 6s Plus</Link></h4>
                    <div className="price">$649.00</div>
                  </div>
                </li>
                <li>
                  <div className="image">
                    <img src="/assets/img/product/product-samsung-note5.png" alt="" style={{ maxWidth: '30px' }} />
                  </div>
                  <div className="info">
                    <h4 className="info-title"><Link to="/product/samsung-note5-black">Galaxy Note 5</Link></h4>
                    <div className="price">$599.00</div>
                  </div>
                </li>
                <li>
                  <div className="image">
                    <img src="/assets/img/product/product-ipad-pro.png" alt="" style={{ maxWidth: '30px' }} />
                  </div>
                  <div className="info">
                    <h4 className="info-title"><Link to="/product/ipad-pro-97">iPad Pro 9.7</Link></h4>
                    <div className="price">$599.00</div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h4 className="footer-header">OUR CONTACT</h4>
              <address className="mb-lg-4 mb-0">
                <strong>Color Admin Store, Inc.</strong><br />
                1355 Market Street, Suite 900<br />
                San Francisco, CA 94103<br /><br />
                <abbr title="Phone">Phone:</abbr> (123) 456-7890<br />
                <abbr title="Fax">Fax:</abbr> (123) 456-7891<br />
                <abbr title="Email">Email:</abbr> <a href="mailto:sales@myshop.com">sales@myshop.com</a><br />
                <abbr title="Skype">Skype:</abbr> <a href="skype:myshop">myshop_support</a>
              </address>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
