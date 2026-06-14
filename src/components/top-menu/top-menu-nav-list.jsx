import React, { useState } from 'react';
import { Link, useMatch, useResolvedPath } from 'react-router-dom';

const TopMenuNavList = ({ data, expand, active }) => {
  const [openedIndex, setOpenedIndex] = useState(-1);

  const resolvedPath = useResolvedPath(data.path || '/');
  const match = useMatch({
    path: resolvedPath.pathname,
    end: data.exact ?? false
  });

  const handleExpand = (e, index) => {
    e.preventDefault();

    setOpenedIndex(prev => (prev === index ? -1 : index));
  };

  const icon =
    data.icon && <i className={data.icon}></i>;

  const img =
    data.img && (
      <div className="icon-img">
        <img src={data.img} alt="" />
      </div>
    );

  const caret =
    data.children && !data.badge && (
      <b className="caret"></b>
    );

  const label =
    data.label && (
      <span className="label label-theme m-l-5">
        {data.label}
      </span>
    );

  const badge =
    data.badge && (
      <span className="badge pull-right">
        {data.badge}
      </span>
    );

  const title =
    data.title && (
      <span>
        {data.title} {label}
      </span>
    );

  return (
    <li
      className={
        `${match ? 'active ' : ''}` +
        `${data.children ? 'has-sub ' : ''}`
      }
    >
      {data.children ? (
        <Link
          to={data.path}
          onClick={expand}
        >
          {img}
          {icon}
          {title}
          {caret}
          {badge}
        </Link>
      ) : (
        <Link to={data.path}>
          {img}
          {icon}
          {title}
          {caret}
          {badge}
        </Link>
      )}

      {data.children && (
        <ul
          className={`sub-menu ${
            active ? 'd-block' : ''
          }`}
        >
          {data.children.map((submenu, index) => (
            <TopMenuNavList
              key={index}
              data={submenu}
              expand={(e) =>
                handleExpand(e, index)
              }
              active={index === openedIndex}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default TopMenuNavList;