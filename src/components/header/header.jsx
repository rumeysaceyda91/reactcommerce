import React, { useContext, useState } from 'react';
import { PageSettings } from './../../config/page-settings.js';

const Header = () => {
	const [collapseMegaMenu, setCollapseMegaMenu] = useState(false);

	const toggleMegaMenu = () => {
		setCollapseMegaMenu(prev => !prev);
	};

	const {
		toggleMobileSidebar,
		toggleRightSidebar,
		toggleMobileRightSidebar,
		toggleMobileTopMenu,
		pageHeaderLanguageBar,
		pageHeaderMegaMenu,
		pageTwoSidebar,
		pageTopMenu,
		pageSidebar
	} = useContext(PageSettings);

	return (
			<div id="header" className="header navbar-default">
				<div className="navbar-header">
					{pageTwoSidebar && (
						<button type="button" className="navbar-toggle pull-left" onClick={toggleMobileRightSidebar}>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
						</button>
					)}
				
					{pageHeaderMegaMenu && (
						<button type="button" className="navbar-toggle pt-0 pb-0 mr-0" onClick={this.toggleMegaMenu}>
							<span className="fa-stack fa-lg text-inverse">
								<i className="far fa-square fa-stack-2x"></i>
								<i className="fa fa-cog fa-stack-1x"></i>
							</span>
						</button>
					)}
					{pageTopMenu && pageSidebar && (
					<button type="button" className="navbar-toggle pt-0 pb-0 mr-0 collapsed" onClick={toggleMobileTopMenu}>
						<span className="fa-stack fa-lg text-inverse">
							<i className="far fa-square fa-stack-2x"></i>
							<i className="fa fa-cog fa-stack-1x"></i>
						</span>
					</button>
					)}
					{!pageSidebar && pageTopMenu && (
						<button type="button" className="navbar-toggle" onClick={toggleMobileTopMenu}>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
						</button>
					)}
					{pageSidebar && (
						<button type="button" className="navbar-toggle" onClick={toggleMobileSidebar}>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
						</button>
					)}
				</div>
			</div>
	);
};

export default Header;
