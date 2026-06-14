import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

function MyAccount() {
  const { shippingInfo } = useContext(ShopContext);

  const mockOrders = [
    { id: 'CA-7492841', date: '2026-05-15', items: '21.5-inch iMac Standard', total: 1299.00, status: 'Delivered' },
    { id: 'CA-3849102', date: '2026-03-24', items: 'iPad Pro Wi-Fi 128GB - Silver', total: 699.00, status: 'Delivered' }
  ];

  return (
    <div className="section-container bg-white py-5 text-left" id="my-account">
      <div className="container">
        <h4 className="section-title border-bottom pb-2 mb-4">
          My Account
          <small className="d-block text-muted">Manage your profile information and view previous orders history.</small>
        </h4>

        <div className="row">
          {/* Profile Details Sidebar */}
          <div className="col-md-4 mb-4 mb-md-0">
            <div className="card border p-4 text-center bg-light">
              <img 
                src="/assets/img/user/user-1.jpg" 
                className="rounded-circle mx-auto mb-3 border shadow-sm" 
                alt="Profile Avatar" 
                style={{ width: '100px', height: '100px' }}
              />
              <h5 className="font-weight-bold mb-1">
                {shippingInfo.firstName || 'John'} {shippingInfo.lastName || 'Doe'}
              </h5>
              <p className="text-muted mb-3" style={{ fontSize: '13px' }}>john.doe@gmail.com</p>
              <button className="btn btn-outline-primary btn-sm btn-block mb-2">Edit Profile</button>
              <button className="btn btn-outline-danger btn-sm btn-block">Sign Out</button>
            </div>
            
            <div className="card border p-3 mt-3">
              <h6 className="font-weight-bold border-bottom pb-2 mb-2" style={{ fontSize: '14px' }}>Saved Address</h6>
              <div className="text-muted" style={{ fontSize: '13px', lineHeight: '1.6' }}>
                <div>{shippingInfo.address || '1355 Market Street, Suite 900'}</div>
                <div>{shippingInfo.city || 'San Francisco'}{shippingInfo.state ? `, ${shippingInfo.state}` : ''} {shippingInfo.zip || '94103'}</div>
                <div>{shippingInfo.country || 'United States'}</div>
              </div>
            </div>
          </div>

          {/* Orders History Grid */}
          <div className="col-md-8">
            <div className="card border p-4">
              <h5 className="font-weight-bold mb-3 border-bottom pb-2" style={{ fontSize: '16px' }}>Order History</h5>
              
              {mockOrders.length === 0 ? (
                <p className="text-muted py-3">No orders found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped" style={{ fontSize: '13px' }}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Product Items</th>
                        <th className="text-right">Total Amount</th>
                        <th className="text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="font-weight-bold text-primary">{order.id}</td>
                          <td>{order.date}</td>
                          <td>{order.items}</td>
                          <td className="text-right font-weight-bold">${order.total.toFixed(2)}</td>
                          <td className="text-center">
                            <span className="badge badge-success px-2 py-1">{order.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default MyAccount;
