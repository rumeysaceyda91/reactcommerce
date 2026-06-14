import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import CheckoutHeader from '../components/CheckoutHeader';

function CheckoutInfo() {
  const { shippingInfo, setShippingInfo } = useContext(ShopContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ ...shippingInfo });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShippingInfo(formData);
    navigate('/checkout/payment');
  };

  return (
    <div className="section-container bg-white py-5 text-left" id="checkout-info">
      <div className="container">
        <div className="checkout">
          <CheckoutHeader step={2} />

          <div className="checkout-body">
            <h4 className="font-weight-bold mb-4" style={{ fontSize: '18px' }}>Shipping Address</h4>
            
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>First Name <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    required 
                    name="firstName" 
                    className="form-control" 
                    value={formData.firstName || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Last Name <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    required 
                    name="lastName" 
                    className="form-control" 
                    value={formData.lastName || ''}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="font-weight-bold" style={{ fontSize: '13px' }}>Address <span className="text-danger">*</span></label>
                <input 
                  type="text" 
                  required 
                  name="address" 
                  className="form-control" 
                  placeholder="Street Address, P.O. Box, Company Name" 
                  value={formData.address || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Town / City <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    required 
                    name="city" 
                    className="form-control" 
                    value={formData.city || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>State</label>
                  <input 
                    type="text" 
                    name="state" 
                    className="form-control" 
                    value={formData.state || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-3 mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Postcode / Zip <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    required 
                    name="zip" 
                    className="form-control" 
                    value={formData.zip || ''}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="font-weight-bold" style={{ fontSize: '13px' }}>Country</label>
                <select 
                  name="country" 
                  className="form-control"
                  value={formData.country || 'United States'}
                  onChange={handleChange}
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Germany">Germany</option>
                  <option value="France">France</option>
                </select>
              </div>

              <div className="checkout-footer d-flex justify-content-between align-items-center border-top pt-4 mt-4">
                <Link to="/checkout/cart" className="btn btn-white btn-lg btn-theme border">
                  BACK TO CART
                </Link>
                <button type="submit" className="btn btn-inverse btn-lg btn-theme" style={{ minWidth: '200px' }}>
                  CONTINUE TO PAYMENT
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CheckoutInfo;
