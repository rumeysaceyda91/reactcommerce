import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import TopMenuNavList from './top-menu-nav-list.jsx';
import menus from './menu.jsx';

const TopMenuNav = () => {
  const [active, setActive] = useState(-1);

  const [controlLeft, setControlLeft] = useState(false);
  const [controlRight, setControlRight] = useState(false);

  const [marginLeft, setMarginLeft] = useState(0);
  const [marginRight, setMarginRight] = useState(0);

  const [navWidth, setNavWidth] = useState(0);

  const topMenu = useRef(null);

  const handleExpand = (e, index) => {
    e.preventDefault();

    setActive(prev => (prev === index ? -1 : index));
  };

  useEffect(() => {
    if (!topMenu.current) return;

    const windowWidth = topMenu.current.offsetWidth - 128;

    let listFullWidth = 0;
    let listPrevWidth = 0;
    let listActive = false;

    document.querySelectorAll('.top-menu .nav > li').forEach((elm) => {
      listFullWidth += elm.offsetWidth;

      if (!listActive) {
        listPrevWidth += elm.offsetWidth;
      }

      if (elm.classList.contains('active')) {
        listActive = true;
      }
    });

    listPrevWidth = !listActive ? 0 : listPrevWidth;

    if (listPrevWidth >= windowWidth) {
      const finalScrollWidth =
        listPrevWidth - windowWidth + 128;

      if (!document.body.classList.contains('rtl-mode')) {
        setMarginLeft(finalScrollWidth);
        setMarginRight(0);
      } else {
        setMarginRight(finalScrollWidth);
        setMarginLeft(0);
      }
    }

    setNavWidth(listFullWidth);

    setControlLeft(
      listPrevWidth >= windowWidth &&
      listFullWidth >= windowWidth
    );

    setControlRight(
      listPrevWidth !== listFullWidth &&
      listFullWidth >= windowWidth
    );
  }, []);

  const onControlRight = (e) => {
    e.preventDefault();

    const containerWidth =
      document.querySelector('.top-menu').offsetWidth - 88;

    const widthLeft =
      navWidth + (-marginLeft) - containerWidth;

    let finalScrollWidth = 0;

    if (widthLeft <= containerWidth) {
      finalScrollWidth =
        widthLeft - (-marginLeft) + 128;

      setControlRight(false);
    } else {
      finalScrollWidth =
        containerWidth - (-marginLeft) - 128;
    }

    if (finalScrollWidth !== 0) {
      if (!document.body.classList.contains('rtl-mode')) {
        setMarginLeft(finalScrollWidth);
        setMarginRight(0);
      } else {
        setMarginLeft(0);
        setMarginRight(finalScrollWidth);
      }

      setControlLeft(true);
    }
  };

  const onControlLeft = (e) => {
    e.preventDefault();

    const widthLeft = marginLeft;

    const containerWidth =
      document.querySelector('.top-menu').offsetWidth;

    let finalScrollWidth = 0;

    if (widthLeft <= containerWidth) {
      finalScrollWidth = 0;

      setControlLeft(false);
    } else {
      finalScrollWidth =
        widthLeft - containerWidth - 88;

      setControlLeft(true);
    }

    if (!document.body.classList.contains('rtl-mode')) {
      setMarginLeft(finalScrollWidth);
      setMarginRight(0);
      setControlRight(true);
    } else {
      setMarginLeft(0);
      setMarginRight(finalScrollWidth);
      setControlRight(true);
    }
  };

  return (
    <ul
      ref={topMenu}
      className="nav"
      style={{
        marginLeft: `-${marginLeft}px`,
        marginRight: `-${marginRight}px`
      }}
    >
      {menus.map((menu, index) => (
        <TopMenuNavList
          key={index}
          data={menu}
          expand={(e) => handleExpand(e, index)}
          active={index === active}
        />
      ))}

      <li
        className={`menu-control menu-control-left ${
          controlLeft ? 'show' : ''
        }`}
      >
        <Link to="/" onClick={onControlLeft}>
          <i className="fa fa-angle-left"></i>
        </Link>
      </li>

      <li
        className={`menu-control menu-control-right ${
          controlRight ? 'show' : ''
        }`}
      >
        <Link to="/" onClick={onControlRight}>
          <i className="fa fa-angle-right"></i>
        </Link>
      </li>
    </ul>
  );
};

export default TopMenuNav;