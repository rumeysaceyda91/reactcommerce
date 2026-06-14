import React, { useState, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

function ThemePanel() {
  const [expanded, setExpanded] = useState(false);
  const { activeTheme, changeTheme } = useContext(ShopContext);

  const themes = [
    { name: 'red', color: 'bg-red', file: '/assets/css/e-commerce/theme/red.min.css', title: 'Red' },
    { name: 'pink', color: 'bg-pink', file: '/assets/css/e-commerce/theme/pink.min.css', title: 'Pink' },
    { name: 'orange', color: 'bg-orange', file: '/assets/css/e-commerce/theme/orange.min.css', title: 'Orange' },
    { name: 'yellow', color: 'bg-yellow', file: '/assets/css/e-commerce/theme/yellow.min.css', title: 'Yellow' },
    { name: 'lime', color: 'bg-lime', file: '/assets/css/e-commerce/theme/lime.min.css', title: 'Lime' },
    { name: 'green', color: 'bg-green', file: '/assets/css/e-commerce/theme/green.min.css', title: 'Green' },
    { name: 'default', color: 'bg-teal', file: '', title: 'Default (Teal)' },
    { name: 'aqua', color: 'bg-aqua', file: '/assets/css/e-commerce/theme/aqua.min.css', title: 'Aqua' },
    { name: 'blue', color: 'bg-blue', file: '/assets/css/e-commerce/theme/blue.min.css', title: 'Blue' },
    { name: 'purple', color: 'bg-purple', file: '/assets/css/e-commerce/theme/purple.min.css', title: 'Purple' },
    { name: 'indigo', color: 'bg-indigo', file: '/assets/css/e-commerce/theme/indigo.min.css', title: 'Indigo' },
    { name: 'black', color: 'bg-black', file: '/assets/css/e-commerce/theme/black.min.css', title: 'Black' },
  ];

  return (
    <div className={`theme-panel ${expanded ? 'active' : ''}`} style={{ transition: 'all 0.3s ease' }}>
      <a 
        href="#theme" 
        onClick={(e) => { e.preventDefault(); setExpanded(!expanded); }} 
        className="theme-collapse-btn"
      >
        <i className="fa fa-cog"></i>
      </a>
      <div className="theme-panel-content">
        <ul className="theme-list clearfix m-0 p-0" style={{ listStyle: 'none' }}>
          {themes.map((t, idx) => (
            <li key={idx} className={activeTheme === t.name ? 'active' : ''} style={{ display: 'inline-block', margin: '3px' }}>
              <a 
                href="#change-theme" 
                className={`theme-selector ${t.color}`} 
                onClick={(e) => { 
                  e.preventDefault(); 
                  changeTheme(t.name, t.file); 
                }} 
                title={t.title}
                style={{
                  display: 'block',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: activeTheme === t.name ? '2px solid #fff' : 'none',
                  boxShadow: '0 0 3px rgba(0,0,0,0.3)'
                }}
              >
                &nbsp;
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ThemePanel;
