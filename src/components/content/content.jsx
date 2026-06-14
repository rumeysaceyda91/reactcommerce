import React, { useContext, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import routes from './../../config/page-route';
import { PageSettings } from './../../config/page-settings';

function Content() {
	const location = useLocation();

	const {
		pageContentFullWidth,
		pageContentClass,
		pageContentInverseMode
	} = useContext(PageSettings);

	useEffect(() => {
		const currentRoute = routes.find(
			(route) => route.path === location.pathname
		);

		document.title = currentRoute?.title
			? `Color Admin | ${currentRoute.title}`
			: 'Color Admin | React App';
	}, [location.pathname]);

	return (
		<div
			className={`
				content
				${pageContentFullWidth ? 'content-full-width' : ''}
				${pageContentInverseMode ? 'content-inverse-mode' : ''}
				${pageContentClass || ''}
			`}
		>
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
	);
}

export default Content;