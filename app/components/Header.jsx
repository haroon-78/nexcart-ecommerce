import React from "react";

import Logo from "./Logo";
import HeaderMenu from "./HeaderMenu";
import SearchBar from "./SearchBar";
import CartIcon from "./CartIcon";
import FavoriteButton from "./FavoriteButton";
import SignIn from "./SignIn";
import MobileMenu from "./MobileMenu";

function Header() {
  return (
    <header className="max-w-screen-xl mx-auto px-4 bg-white py-5 border-b border-b-black/20">
      <div className="flex items-center justify-between">
        <div className="w-auto md:w-1/3 flex items-center gap-5 justify-start md:gap-0">
          <MobileMenu/>
          <Logo />
        </div>
        
        <HeaderMenu />

        <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
          <SearchBar />
          <CartIcon />
          <FavoriteButton />
          <SignIn/>
        </div>
      </div>
    </header>
  );
}

export default Header;