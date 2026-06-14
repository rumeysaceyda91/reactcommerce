import React, { useContext } from 'react';
import TopMenuNav from './top-menu-nav.jsx';
import { PageSettings } from './../../config/page-settings.js';

const TopMenu = () => {
	const { pageMobileTopMenu } = useContext(PageSettings);

	return (
		<div
			id="top-menu"
			className={`top-menu ${pageMobileTopMenu ? 'd-block' : ''}`}
		>
			<TopMenuNav />
		</div>
	);
};

export default TopMenu;