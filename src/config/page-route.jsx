import React from 'react';

import Home from '../pages/Home';
import ProductList from '../pages/ProductList';
import ProductDetail from '../pages/ProductDetail';
import CheckoutCart from '../pages/CheckoutCart';
import CheckoutInfo from '../pages/CheckoutInfo';
import CheckoutPayment from '../pages/CheckoutPayment';
import CheckoutComplete from '../pages/CheckoutComplete';
import MyAccount from '../pages/MyAccount';
import ContactUs from '../pages/ContactUs';
import AboutUs from '../pages/AboutUs';
import FAQ from '../pages/FAQ';
import SearchResults from '../pages/SearchResults';

const routes = [
  {
    path: '/',
    element: <Home />,
    title: 'E-Commerce Home'
  },
  {
    path: '/product',
    element: <ProductList />,
    title: 'Store Catalog'
  },
  {
    path: '/product/:id',
    element: <ProductDetail />,
    title: 'Product Details'
  },
  {
    path: '/checkout/cart',
    element: <CheckoutCart />,
    title: 'Checkout Cart'
  },
  {
    path: '/checkout/info',
    element: <CheckoutInfo />,
    title: 'Shipping Address'
  },
  {
    path: '/checkout/payment',
    element: <CheckoutPayment />,
    title: 'Billing & Payment'
  },
  {
    path: '/checkout/complete',
    element: <CheckoutComplete />,
    title: 'Order Completed'
  },
  {
    path: '/account',
    element: <MyAccount />,
    title: 'My Account'
  },
  {
    path: '/contact',
    element: <ContactUs />,
    title: 'Contact Us'
  },
  {
    path: '/about',
    element: <AboutUs />,
    title: 'About Us'
  },
  {
    path: '/faq',
    element: <FAQ />,
    title: 'FAQ'
  },
  {
    path: '/search',
    element: <SearchResults />,
    title: 'Search Results'
  }
];

export default routes;