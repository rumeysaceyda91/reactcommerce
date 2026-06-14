import React, { useState } from 'react';

function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}, your message has been sent successfully. We will get back to you shortly!`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="section-container bg-white py-5 text-left" id="contact-us">
      <div className="container">
        <h4 className="section-title border-bottom pb-2 mb-4">
          Contact Us
          <small className="d-block text-muted">We want to hear from you! Get in touch with our team for questions or support.</small>
        </h4>

        <div className="row">
          {/* Message Form Column */}
          <div className="col-md-7 mb-4 mb-md-0">
            <div className="card p-4 border bg-light">
              <h5 className="font-weight-bold mb-3" style={{ fontSize: '16px' }}>Feedback Form</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Name <span className="text-danger">*</span></label>
                  <input 
                    type="text" 
                    required 
                    name="name" 
                    className="form-control" 
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Email <span className="text-danger">*</span></label>
                  <input 
                    type="email" 
                    required 
                    name="email" 
                    className="form-control" 
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    className="form-control" 
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-4">
                  <label className="font-weight-bold" style={{ fontSize: '13px' }}>Message <span className="text-danger">*</span></label>
                  <textarea 
                    required 
                    name="message" 
                    rows="6" 
                    className="form-control" 
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-inverse btn-lg btn-theme width-200">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="col-md-5">
            <div className="card p-4 border mb-4">
              <h5 className="font-weight-bold mb-3 border-bottom pb-2" style={{ fontSize: '16px' }}>Our Office</h5>
              <address className="text-muted" style={{ fontSize: '14px', lineHeight: '1.8' }}>
                <strong>Color Admin Store, Inc.</strong><br />
                1355 Market Street, Suite 900<br />
                San Francisco, CA 94103<br /><br />
                <i className="fa fa-phone mr-2 text-primary"></i> (123) 456-7890<br />
                <i className="fa fa-fax mr-2 text-primary"></i> (123) 456-7891<br />
                <i className="fa fa-envelope mr-2 text-primary"></i> <a href="mailto:sales@myshop.com">sales@myshop.com</a><br />
                <i className="fab fa-skype mr-2 text-primary"></i> <a href="skype:myshop">myshop_support</a>
              </address>
            </div>
            
            {/* Map Mockup */}
            <div className="card border overflow-hidden p-0" style={{ height: '220px' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0827258380315!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807cdcfdfbff%3A0xe9f79e9545ec774f!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1623821038102!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ContactUs;
