import React from "react";
import { Link, useLocation } from "react-router-dom";
const menuContent = [
  {
    name: "Home",
    activeClass: "sf-with-ul",
    menuClass: "two-columns current-menu-item",
    dropDownItems: [
      { name: "Home Default", routerPath: "/home-default" },
      { name: "Home Studio", routerPath: "/home-studio" },
      { name: "Home Agency", routerPath: "/home-agency" },
      { name: "Home Minimal", routerPath: "/home-minimal" },
      { name: "Home Dark", routerPath: "/home-dark" },
      { name: "Home Freelancer", routerPath: "/home-freelancer" },
      { name: "Home Trending", routerPath: "/home-trending" },
      { name: "Home Modern", routerPath: "/home-modern" },
    ],
  },
  {
    name: "Portfolio",
    activeClass: "",
    menuClass: "",
    dropDownItems: [
      { name: "Works Grid", routerPath: "/works-grid" },
      { name: "Works Masonry", routerPath: "/works-masonry" },
      { name: "Works Listing", routerPath: "/works-listing" },
      { name: "Works Carousel", routerPath: "/works-carousel" },
      { name: "Works Showcase", routerPath: "/works-showcase" },
    ],
  },
  {
    name: "Blog",
    activeClass: "",
    menuClass: "",
    dropDownItems: [
      { name: "Blog Grid", routerPath: "/blog-grid" },
      { name: "Blog Masonry", routerPath: "/blog-masonry" },
      { name: "Blog Sidebar", routerPath: "/blog-sidebar" },
      { name: "Blog Details", routerPath: "/blog-details" },
      { name: "Blog Details Sidebar", routerPath: "/blog-details-sidebar" },
    ],
  },
  {
    name: "Pages",
    activeClass: "",
    menuClass: "two-columns",
    dropDownItems: [
      { name: "About Us", routerPath: "/about-us" },
      { name: "About Me", routerPath: "/about-me" },
      { name: "Services", routerPath: "/service" },
      { name: "Service Details", routerPath: "/service-details" },
      { name: "Pricing", routerPath: "/pricing" },
      { name: "Team", routerPath: "/team" },
      { name: "FAQ", routerPath: "/faq" },
      { name: "Contact", routerPath: "/contact" },
      { name: "Page 404", routerPath: "/404" },
      { name: "Coming Soon", routerPath: "/coming-soon" },
    ],
  },
];
const DropdownMenu = () => {
  const { pathname } = useLocation();
  return (
    <ul className="sf-menu">
      
      {menuContent.map((item, i) => {
        const isGroupActive = item.dropDownItems.some(
          (val) => val.routerPath === pathname
        );
        return (
          <li
            className={`menu-item-has-children ${item.menuClass}${isGroupActive ? " active current-menu-item" : ""
              }`}
            key={i}
          >
            
            <a
              href="#"
              className={`${item.activeClass}${isGroupActive ? " active" : ""}`}
            >
              
              <span>{item.name}</span>
            </a>
            <ul className="sub-menu mega">
              
              {item.dropDownItems.map((val, i) => (
                <li
                  className={val.routerPath === pathname ? "active" : ""}
                  key={i}
                >
                  
                  <Link
                    to={val.routerPath}
                    className={val.routerPath === pathname ? "active" : ""}
                  >
                    
                    <span>{val.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
};
export default DropdownMenu;
