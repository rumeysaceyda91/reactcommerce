import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import CheckoutHeader from '../components/CheckoutHeader';

function CheckoutComplete() {
  const { shippingInfo } = useContext(ShopContext);

  // Generate a random order reference
  const orderRef = 'CA-' + Math.floor(1000000 + Math.random() * 9000000);

  return (
    <div className="section-container bg-white py-5 text-left" id="checkout-complete">
      <div className="container">
        <div className="checkout">
          <CheckoutHeader step={4} />

          <div className="checkout-body text-center py-5">
            <div className="mb-4">
              <span className="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-circle" style={{ width: '80px', height: '80px' }}>
                <i className="fa fa-check fa-3x"></i>
              </span>
            </div>
            
            <h2 className="font-weight-bold text-success mb-2" style={{ fontSize: '26px' }}>
              Thank You for Your Order!
            </h2>
            <p className="text-muted mb-4" style={{ fontSize: '15px' }}>
              Your payment has been successfully processed and your order is being prepared.
            </p>

            <div className="card mx-auto p-4 border text-left mb-4" style={{ maxWidth: '600px', bg: '#f9f9f9' }}>
              <h5 className="font-weight-bold mb-3 border-bottom pb-2" style={{ fontSize: '16px' }}>Receipt Summary</h5>
              <div className="row mb-2" style={{ fontSize: '13px' }}>
                <div className="col-5 text-muted">Order Reference:</div>
                <div className="col-7 font-weight-bold text-primary">{orderRef}</div>
              </div>
              <div className="row mb-2" style={{ fontSize: '13px' }}>
                <div className="col-5 text-muted">Delivery Address:</div>
                <div className="col-7 text-dark">
                  {shippingInfo.firstName || 'John'} {shippingInfo.lastName || 'Doe'}<br />
                  {shippingInfo.address || '1355 Market Street'}<br />
                  {shippingInfo.city || 'San Francisco'}, {shippingInfo.zip || '94103'}<br />
                  {shippingInfo.country || 'United States'}
                </div>
              </div>
              <div className="row mb-2" style={{ fontSize: '13px' }}>
                <div className="col-5 text-muted">Status:</div>
                <div className="col-7 text-success font-weight-bold">Processing (Preparing for Shipment)</div>
              </div>
            </div>

            <div className="d-flex justify-content-center gap-3">
              <Link to="/product" className="btn btn-inverse btn-lg btn-theme mr-3">
                CONTINUE SHOPPING
              </Link>
              <Link to="/account" className="btn btn-default btn-lg border btn-theme">
                VIEW ORDER HISTORY
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CheckoutComplete;
