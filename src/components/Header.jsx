import { useLocation } from "react-router-dom";
import { disablePageScroll, enablePageScroll } from "scroll-lock";

import { yourlogo } from "../assets";
import { navigation } from "../constants";
import Button from "./Button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import { useState } from "react";
import cart from "../assets/cart.svg";

const Header = ({ onTestRideClick }) => {
  const pathname = useLocation();
  const [openNavigation, setOpenNavigation] = useState(false);

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;

    enablePageScroll();
    setOpenNavigation(false);
  };

  const handleTestRideClick = (e) => {
    e.preventDefault();
    if (onTestRideClick) {
      onTestRideClick();
    }
  };

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 lg:bg-light-13/90 lg:backdrop-blur-sm ${
        openNavigation ? "bg-light-13" : "bg-light-13/90 backdrop-blur-sm"
      }`}
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 py-2">
        <a className="block w-[8rem] xl:mr-8" href="#features">
          <img src={yourlogo} width={150} height={32} alt="GOVV" />
        </a>

        <nav
          className={`${
            openNavigation ? "flex" : "hidden"
          } fixed top-[3.75rem] left-0 right-0 bottom-0 bg-light-13 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
        >
          <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.url}
                onClick={handleClick}
                className={`block relative font-code text-sm uppercase text-light-1 transition-colors hover:text-color-1 ${
                  item.onlyMobile ? "lg:hidden" : ""
                } px-4 py-2 lg:py-2 lg:-mr-0.25 lg:text-xs lg:font-semibold ${
                  item.url === pathname.hash
                    ? "z-2 lg:text-light-1"
                    : "lg:text-light-1/50"
                } lg:leading-5 lg:hover:text-light-1 xl:px-8`}
              >
                {item.title}
              </a>
            ))}
          </div>

          <HamburgerMenu />
        </nav>

        <a
          href="#contact"
          className="button hidden mr-8 text-light-1/50 transition-colors hover:text-light-1 lg:block text-sm"
        >
          Contact Us
        </a>
        <button className="hidden lg:flex items-center justify-center mr-4" aria-label="Cart">
          <img src={cart} alt="Cart" className="w-8 h-8" />
        </button>
        <Button className="hidden lg:flex py-2 px-4" onClick={handleTestRideClick}>
          Book Test Ride
        </Button>

        <Button
          className="ml-auto lg:hidden"
          px="px-3"
          onClick={toggleNavigation}
        >
          <MenuSvg openNavigation={openNavigation} />
        </Button>
      </div>
    </div>
  );
};

export default Header;