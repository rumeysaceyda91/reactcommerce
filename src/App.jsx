import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import TopHeader from './components/TopHeader';
import Header from './components/Header';
import Footer from './components/Footer';
import FooterCopyright from './components/FooterCopyright';
import ThemePanel from './components/ThemePanel';
import routes from './config/page-route';

function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <div id="page-container" className="fade show">
          <TopHeader />
          <Header />
          
          <div className="main-content-routes">
            <Routes>
              {routes.map((route, index) => (
                <Route 
                  key={index} 
                  path={route.path} 
                  element={route.element} 
                />
              ))}
            </Routes>
          </div>
          
          <Footer />
          <FooterCopyright />
          <ThemePanel />
        </div>
      </ShopProvider>
    </BrowserRouter>
  );
}

export default App;
