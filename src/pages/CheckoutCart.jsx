import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import CheckoutHeader from '../components/CheckoutHeader';

function CheckoutCart() {
  const { cart, updateCartQty, removeFromCart, getCartSubtotal, getCartTotal } = useContext(ShopContext);
  const navigate = useNavigate();

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty. Please add products to checkout.');
      return;
    }
    navigate('/checkout/info');
  };

  return (
    <div className="section-container bg-white py-5 text-left" id="checkout-cart">
      <div className="container">
        <div className="checkout">
          <CheckoutHeader step={1} />
          
          <div className="checkout-body">
            {cart.length === 0 ? (
              <div className="text-center py-5 border rounded bg-light mb-4">
                <i className="fa fa-shopping-bag fa-4x text-muted mb-3"></i>
                <h4>Your Shopping Cart is Empty</h4>
                <p className="text-muted">Browse our store catalog to find top gadgets, tablets, and phones!</p>
                <Link to="/product" className="btn btn-primary btn-theme">Go Shopping</Link>
              </div>
            ) : (
              <div className="table-responsive mb-4">
                <table className="table table-cart">
                  <thead>
                    <tr>
                      <th width="50%">Product Name</th>
                      <th className="text-center" width="15%">Price</th>
                      <th className="text-center" width="20%">Quantity</th>
                      <th className="text-center" width="15%">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item, idx) => (
                      <tr key={idx} className="border-bottom">
                        <td className="cart-product d-flex align-items-center">
                          <div className="product-img mr-3 border rounded p-1 text-center" style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img src={item.product.image} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                          </div>
                          <div className="product-info">
                            <div className="title font-weight-bold" style={{ fontSize: '15px' }}>
                              <Link to={`/product/${item.product.id}`} className="text-dark">{item.product.name}</Link>
                            </div>
                            <div className="desc text-success mt-1" style={{ fontSize: '12px' }}>
                              Delivers within 3 days - Free Delivery
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.product.id)}
                              className="btn btn-link btn-sm text-danger p-0 mt-2" 
                              style={{ textDecoration: 'none', fontSize: '12px' }}
                            >
                              Remove Item
                            </button>
                          </div>
                        </td>
                        <td className="cart-price text-center align-middle" style={{ fontSize: '15px' }}>
                          ${item.product.price.toFixed(2)}
                        </td>
                        <td className="cart-qty text-center align-middle">
                          <div className="d-flex align-items-center justify-content-center">
                            <button 
                              className="btn btn-outline-secondary btn-sm mr-2"
                              onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                            >
                              <i className="fa fa-minus"></i>
                            </button>
                            <input 
                              type="text" 
                              className="form-control text-center form-control-sm" 
                              style={{ width: '50px' }}
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (!isNaN(val)) updateCartQty(item.product.id, val);
                              }}
                            />
                            <button 
                              className="btn btn-outline-secondary btn-sm ml-2"
                              onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                            >
                              <i className="fa fa-plus"></i>
                            </button>
                          </div>
                        </td>
                        <td className="cart-total text-center align-middle font-weight-bold" style={{ fontSize: '15px' }}>
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                    
                    {/* Summary row */}
                    <tr>
                      <td className="cart-summary border-0" colSpan="4">
                        <div className="summary-container d-flex flex-column align-items-end p-3 bg-light rounded mt-3">
                          <div className="summary-row d-flex justify-content-between mb-2" style={{ width: '250px' }}>
                            <div className="field text-muted">Cart Subtotal</div>
                            <div className="value font-weight-bold">${getCartSubtotal().toFixed(2)}</div>
                          </div>
                          <div className="summary-row d-flex justify-content-between text-success mb-2" style={{ width: '250px' }}>
                            <div className="field">Delivery Fees</div>
                            <div className="value font-weight-bold">
                              {getCartSubtotal() > 100 ? 'FREE' : '$10.00'}
                            </div>
                          </div>
                          <div className="summary-row d-flex justify-content-between total border-top pt-2 font-weight-bold text-primary" style={{ width: '250px', fontSize: '18px' }}>
                            <div className="field">Total</div>
                            <div className="value">${getCartTotal().toFixed(2)}</div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
          
          {/* Checkout Footer Actions */}
          <div className="checkout-footer d-flex justify-content-between align-items-center border-top pt-4">
            <Link to="/product" className="btn btn-white btn-lg btn-theme border">
              CONTINUE SHOPPING
            </Link>
            {cart.length > 0 && (
              <button onClick={handleCheckout} className="btn btn-inverse btn-lg btn-theme" style={{ minWidth: '200px' }}>
                PROCEED TO CHECKOUT
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default CheckoutCart;
