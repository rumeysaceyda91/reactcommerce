import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import CheckoutHeader from '../components/CheckoutHeader';

function CheckoutPayment() {
  const { shippingInfo, getCartSubtotal, getCartTotal, clearCart } = useContext(ShopContext);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryMonth: '01',
    expiryYear: '2026',
    cvv: ''
  });

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (paymentMethod === 'card') {
      if (!cardData.cardholderName || !cardData.cardNumber || !cardData.cvv) {
        alert('Please fill out all card fields.');
        return;
      }
    }
    // Success: clear cart and go to complete
    clearCart();
    navigate('/checkout/complete');
  };

  return (
    <div className="section-container bg-white py-5 text-left" id="checkout-payment">
      <div className="container">
        <div className="checkout">
          <CheckoutHeader step={3} />

          <div className="checkout-body">
            <div className="row">
              {/* Payment Form Column */}
              <div className="col-md-7 mb-4 mb-md-0">
                <h4 className="font-weight-bold mb-4" style={{ fontSize: '18px' }}>Payment Method</h4>
                
                <form onSubmit={handlePlaceOrder}>
                  {/* Payment Method Selector */}
                  <div className="mb-4">
                    <div className="form-check form-check-inline mr-4">
                      <input 
                        type="radio" 
                        className="form-check-input" 
                        name="paymentMethod" 
                        id="payCard" 
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                      />
                      <label className="form-check-label font-weight-bold" htmlFor="payCard" style={{ cursor: 'pointer' }}>
                        Credit / Debit Card
                      </label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input 
                        type="radio" 
                        className="form-check-input" 
                        name="paymentMethod" 
                        id="payPaypal" 
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                      />
                      <label className="form-check-label font-weight-bold" htmlFor="payPaypal" style={{ cursor: 'pointer' }}>
                        PayPal
                      </label>
                    </div>
                  </div>

                  {paymentMethod === 'card' ? (
                    <div>
                      <div className="mb-3">
                        <label className="font-weight-bold" style={{ fontSize: '13px' }}>Cardholder Name <span className="text-danger">*</span></label>
                        <input 
                          type="text" 
                          required 
                          name="cardholderName" 
                          className="form-control"
                          value={cardData.cardholderName}
                          onChange={handleCardChange}
                        />
                      </div>
                      <div className="mb-3">
                        <label className="font-weight-bold" style={{ fontSize: '13px' }}>Card Number <span className="text-danger">*</span></label>
                        <input 
                          type="text" 
                          required 
                          name="cardNumber" 
                          className="form-control" 
                          placeholder="0000 0000 0000 0000"
                          value={cardData.cardNumber}
                          onChange={handleCardChange}
                        />
                      </div>
                      <div className="row">
                        <div className="col-md-8 mb-3">
                          <label className="font-weight-bold" style={{ fontSize: '13px' }}>Expiration Date <span className="text-danger">*</span></label>
                          <div className="d-flex">
                            <select 
                              name="expiryMonth" 
                              className="form-control mr-2"
                              value={cardData.expiryMonth}
                              onChange={handleCardChange}
                            >
                              {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')).map(m => (
                                <option key={m} value={m}>{m}</option>
                              ))}
                            </select>
                            <select 
                              name="expiryYear" 
                              className="form-control"
                              value={cardData.expiryYear}
                              onChange={handleCardChange}
                            >
                              {Array.from({ length: 10 }, (_, i) => String(2026 + i)).map(y => (
                                <option key={y} value={y}>{y}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4 mb-3">
                          <label className="font-weight-bold" style={{ fontSize: '13px' }}>CVV/CVC <span className="text-danger">*</span></label>
                          <input 
                            type="password" 
                            required 
                            name="cvv" 
                            className="form-control" 
                            maxLength="4"
                            placeholder="***"
                            value={cardData.cvv}
                            onChange={handleCardChange}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="alert alert-info py-4 text-center">
                      <i className="fab fa-paypal fa-2x mb-2 text-primary"></i>
                      <p className="mb-0">You will be redirected to PayPal to secure your transaction after clicking "Place Order".</p>
                    </div>
                  )}

                  <div className="checkout-footer d-flex justify-content-between align-items-center border-top pt-4 mt-4">
                    <Link to="/checkout/info" className="btn btn-white btn-lg btn-theme border">
                      BACK
                    </Link>
                    <button type="submit" className="btn btn-inverse btn-lg btn-theme" style={{ minWidth: '200px' }}>
                      PLACE ORDER
                    </button>
                  </div>
                </form>
              </div>

              {/* Order Info Column */}
              <div className="col-md-5">
                <div className="card p-3 border bg-light">
                  <h5 className="font-weight-bold mb-3 border-bottom pb-2" style={{ fontSize: '15px' }}>Order Details</h5>
                  <div className="d-flex justify-content-between mb-2" style={{ fontSize: '13px' }}>
                    <span className="text-muted">Subtotal:</span>
                    <span className="font-weight-bold">${getCartSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2" style={{ fontSize: '13px' }}>
                    <span className="text-muted">Shipping:</span>
                    <span className="font-weight-bold text-success">
                      {getCartSubtotal() > 100 ? 'FREE' : '$10.00'}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-4 border-top pt-2 font-weight-bold text-primary" style={{ fontSize: '16px' }}>
                    <span>Total Amount:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>

                  <h5 className="font-weight-bold mb-3 border-bottom pb-2" style={{ fontSize: '15px' }}>Shipping To</h5>
                  <div className="text-muted" style={{ fontSize: '13px', lineHeight: '1.6' }}>
                    <div><strong>Name:</strong> {shippingInfo.firstName} {shippingInfo.lastName}</div>
                    <div><strong>Address:</strong> {shippingInfo.address}</div>
                    <div><strong>City:</strong> {shippingInfo.city}, {shippingInfo.state || ''} {shippingInfo.zip}</div>
                    <div><strong>Country:</strong> {shippingInfo.country}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CheckoutPayment;
