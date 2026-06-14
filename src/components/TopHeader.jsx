import React, { useState } from 'react';

function TopHeader() {
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState({ name: 'English', img: '/assets/img/flag/flag-english.png' });

  const languages = [
    { name: 'English', img: '/assets/img/flag/flag-english.png' },
    { name: 'German', img: '/assets/img/flag/flag-german.png' },
    { name: 'Spanish', img: '/assets/img/flag/flag-spanish.png' },
    { name: 'French', img: '/assets/img/flag/flag-french.png' },
    { name: 'Chinese', img: '/assets/img/flag/flag-chinese.png' },
  ];

  return (
    <div id="top-nav" className="top-nav">
      <div className="container">
        <div className="collapse navbar-collapse d-flex justify-content-between align-items-center">
          <ul className="nav navbar-nav flex-row">
            <li className={`dropdown dropdown-hover mr-3 ${langOpen ? 'show' : ''}`} style={{ position: 'relative' }}>
              <a 
                href="#lang" 
                onClick={(e) => { e.preventDefault(); setLangOpen(!langOpen); }} 
                data-toggle="dropdown" 
                className="d-flex align-items-center"
              >
                <img src={selectedLang.img} className="flag-img mr-1" alt="" /> {selectedLang.name} <b className="caret ml-1"></b>
              </a>
              <ul className={`dropdown-menu ${langOpen ? 'show' : ''}`} style={{ display: langOpen ? 'block' : 'none', position: 'absolute', top: '100%', left: 0, zIndex: 1000 }}>
                {languages.map((lang, idx) => (
                  <li key={idx}>
                    <a 
                      href="#lang-select" 
                      className="dropdown-item d-flex align-items-center" 
                      onClick={(e) => { 
                        e.preventDefault(); 
                        setSelectedLang(lang); 
                        setLangOpen(false); 
                      }}
                    >
                      <img src={lang.img} className="flag-img mr-2" alt="" /> {lang.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li className="mr-3"><a href="#">Customer Care</a></li>
            <li><a href="#">Order Tracker</a></li>
          </ul>
          
          <ul className="nav navbar-nav navbar-right flex-row align-items-center">
            <li className="mr-3"><a href="#">Career</a></li>
            <li className="mr-3"><a href="#">Our Forum</a></li>
            <li className="mr-3"><a href="#">Newsletter</a></li>
            <li className="mr-2"><a href="#"><i className="fab fa-facebook-f f-s-14"></i></a></li>
            <li className="mr-2"><a href="#"><i className="fab fa-twitter f-s-14"></i></a></li>
            <li className="mr-2"><a href="#"><i className="fab fa-instagram f-s-14"></i></a></li>
            <li className="mr-2"><a href="#"><i className="fab fa-dribbble f-s-14"></i></a></li>
            <li><a href="#"><i className="fab fa-google f-s-14"></i></a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TopHeader;
