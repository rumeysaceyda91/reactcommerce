import React from 'react';

function FooterCopyright() {
  return (
    <div id="footer-copyright" className="footer-copyright">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div className="payment-method mb-2 mb-md-0">
          <img src="/assets/img/payment/payment-method.png" alt="Payment Methods" />
        </div>
        <div className="copyright text-muted" style={{ fontSize: '12px' }}>
          Copyright &copy; {new Date().getFullYear()} SeanTheme / React Transformed. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default FooterCopyright;
