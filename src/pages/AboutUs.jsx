import React from 'react';

function AboutUs() {
  return (
    <div className="section-container bg-white py-5 text-left" id="about-us">
      <div className="container">
        <h4 className="section-title border-bottom pb-2 mb-4">
          About Us
          <small className="d-block text-muted">Who we are, what we value, and how we bring premium tech to your hands.</small>
        </h4>

        {/* Introduction */}
        <div className="row mb-5">
          <div className="col-md-6 mb-4 mb-md-0">
            <h3 className="font-weight-bold mb-3" style={{ fontSize: '20px' }}>Our Story</h3>
            <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '14px' }}>
              Founded in 2019, Color Admin E-Commerce started with a simple belief: high-end electronics should be easily accessible through elegant, lightning-fast digital storefronts. We began as a small boutique supplier in San Francisco and have grown into a trusted online retailer.
            </p>
            <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '14px' }}>
              By merging stunning aesthetic designs with robust React single-page frameworks, we provide a delightful, lag-free shopping experience tailored for today's tech enthusiasts.
            </p>
          </div>
          <div className="col-md-6 d-flex align-items-center">
            <div className="border p-4 bg-light rounded text-center w-100 font-italic text-primary" style={{ fontSize: '18px', borderLeft: '5px solid #aa3bff !important' }}>
              "We don't just sell gadgets; we provide the gateways that connect people to their passions, careers, and loved ones."
            </div>
          </div>
        </div>

        {/* Mission and Values */}
        <div className="row mb-5 pt-4 border-top">
          <div className="col-md-4 mb-4 mb-md-0">
            <div className="card p-4 border text-center h-100 bg-light">
              <span className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3 mx-auto" style={{ width: '60px', height: '60px' }}>
                <i className="fa fa-gem fa-2x"></i>
              </span>
              <h5 className="font-weight-bold">Unmatched Quality</h5>
              <p className="text-muted mb-0" style={{ fontSize: '13px' }}>Every item in our mobile phone, tablet, and desktop catalog undergoes rigorous performance verification tests.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4 mb-md-0">
            <div className="card p-4 border text-center h-100 bg-light">
              <span className="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-circle mb-3 mx-auto" style={{ width: '60px', height: '60px' }}>
                <i className="fa fa-shipping-fast fa-2x"></i>
              </span>
              <h5 className="font-weight-bold">Swift Delivery</h5>
              <p className="text-muted mb-0" style={{ fontSize: '13px' }}>With multiple logistics centers, we guarantee dispatch within 24 hours and offer free shipping above $100.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 border text-center h-100 bg-light">
              <span className="d-inline-flex align-items-center justify-content-center bg-warning text-white rounded-circle mb-3 mx-auto" style={{ width: '60px', height: '60px' }}>
                <i className="fa fa-user-shield fa-2x"></i>
              </span>
              <h5 className="font-weight-bold">Secure Transactions</h5>
              <p className="text-muted mb-0" style={{ fontSize: '13px' }}>Your billing is encrypted via premium SSL layers and verified payment protocols for credit cards and PayPal.</p>
            </div>
          </div>
        </div>

        {/* Our Team */}
        <div className="pt-4 border-top">
          <h3 className="font-weight-bold mb-4" style={{ fontSize: '20px' }}>Leadership Team</h3>
          <div className="row">
            {[
              { name: 'John Doe', role: 'CEO & Founder', desc: 'Tech visionary with 15+ years in digital retail.', img: '/assets/img/user/user-1.jpg' },
              { name: 'Jane Smith', role: 'Chief Technical Officer', desc: 'React expert and software architect.', img: '/assets/img/user/user-1.jpg' },
              { name: 'Bob Johnson', role: 'Head of Operations', desc: 'Logistic specialist ensuring quick deliveries.', img: '/assets/img/user/user-1.jpg' },
            ].map((m, idx) => (
              <div key={idx} className="col-md-4 mb-3">
                <div className="card p-3 border d-flex flex-row align-items-center">
                  <img src={m.img} className="rounded-circle mr-3 border" alt="" style={{ width: '60px', height: '60px' }} />
                  <div>
                    <h6 className="font-weight-bold m-0">{m.name}</h6>
                    <small className="text-primary font-weight-bold">{m.role}</small>
                    <p className="text-muted mb-0 mt-1" style={{ fontSize: '12px' }}>{m.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default AboutUs;
