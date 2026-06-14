import React from 'react';
import { Link } from 'react-router-dom';

function CheckoutHeader({ step }) {
  const steps = [
    { num: 1, title: 'Delivery Options', desc: 'Verify your cart selections.', link: '/checkout/cart' },
    { num: 2, title: 'Shipping Address', desc: 'Add shipping details.', link: '/checkout/info' },
    { num: 3, title: 'Payment', desc: 'Enter card credentials.', link: '/checkout/payment' },
    { num: 4, title: 'Complete Payment', desc: 'Order success summary.', link: '/checkout/complete' }
  ];

  return (
    <div className="checkout-header mb-4 border-bottom pb-4">
      <div className="row">
        {steps.map((s) => (
          <div key={s.num} className="col-lg-3 col-md-6 mb-3 mb-lg-0 text-left">
            <div className={`step ${step === s.num ? 'active bg-light border-primary' : ''} p-2 rounded`} style={{ border: step === s.num ? '2px solid' : '1px solid #eee' }}>
              <Link to={s.num < step ? s.link : '#'} onClick={(e) => s.num >= step && e.preventDefault()} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="d-flex align-items-center">
                  <div 
                    className={`number ${step === s.num ? 'bg-primary text-white' : 'bg-secondary text-white'} rounded-circle d-flex align-items-center justify-content-center mr-3`}
                    style={{ width: '30px', height: '30px', fontWeight: 'bold' }}
                  >
                    {s.num}
                  </div>
                  <div className="info">
                    <div className="title font-weight-bold" style={{ fontSize: '13px' }}>{s.title}</div>
                    <div className="desc text-muted" style={{ fontSize: '11px' }}>{s.desc}</div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CheckoutHeader;
