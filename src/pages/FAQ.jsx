import React, { useState } from 'react';

function FAQ() {
  const [activeIdx, setActiveIdx] = useState(0);

  const faqs = [
    {
      q: 'What payment methods do you accept?',
      a: 'We accept major credit cards (Visa, MasterCard, American Express, Discover) and PayPal. All transactions are securely processed and encrypted for your safety.'
    },
    {
      q: 'How long does shipping take?',
      a: 'Orders are typically dispatched within 24 hours. Standard shipping takes 3-5 business days. We offer free delivery on orders exceeding $100.'
    },
    {
      q: 'What is your warranty policy?',
      a: 'All mobile phone devices carry a 1-year hardware warranty. Accessories like cables, adapters, and speakers are covered by a 6-month swap policy.'
    },
    {
      q: 'Can I track my order?',
      a: 'Yes, once your order is dispatched, you will receive an email containing a carrier tracking link. You can also view status updates in the Order Tracker link at the top bar.'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day money-back guarantee for unused items returned in their original packaging. Please reach out to our Customer Care team to generate a return label.'
    }
  ];

  return (
    <div className="section-container bg-white py-5 text-left" id="faq">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h4 className="section-title border-bottom pb-2 mb-4">
          Frequently Asked Questions
          <small className="d-block text-muted">Find quick answers to common questions about checkout, delivery, and warranties.</small>
        </h4>

        <div className="accordion mt-4">
          {faqs.map((faq, idx) => (
            <div className="card border mb-3 rounded" key={idx}>
              <div 
                className="card-header bg-light p-3 d-flex justify-content-between align-items-center" 
                style={{ cursor: 'pointer', userSelect: 'none' }}
                onClick={() => setActiveIdx(activeIdx === idx ? -1 : idx)}
              >
                <h6 className="m-0 font-weight-bold text-dark" style={{ fontSize: '14px' }}>
                  {faq.q}
                </h6>
                <i className={`fa ${activeIdx === idx ? 'fa-minus text-primary' : 'fa-plus text-muted'}`}></i>
              </div>
              <div 
                className={`collapse ${activeIdx === idx ? 'show' : ''}`}
                style={{ display: activeIdx === idx ? 'block' : 'none' }}
              >
                <div className="card-body p-3 text-muted" style={{ fontSize: '13px', lineHeight: '1.6' }}>
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default FAQ;
