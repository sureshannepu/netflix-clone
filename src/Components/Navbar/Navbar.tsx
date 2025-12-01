import logo from "../../assets/logo.png";
import search from "../../assets/search_icon.svg";
import notification from "../../assets/bell_icon.svg";
import profile from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";

import { useEffect, useRef } from "react";
import { logout } from "../../firebase";

const Navbar = () => {
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;

      if (window.scrollY >= 80) {
        navRef.current.classList.add("bg-[#141414]");
      } else {
        navRef.current.classList.remove("bg-[#141414]");
      }
    };

    window.addEventListener("scroll", handleScroll);

    // cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div ref={navRef} className="w-full py-5 px-[6%] flex justify-between fixed text-sm text-[#e5e5e5] bg-gradient-to-b from-black/70 to-transparent z-10 transition-colors duration-300">
      <div className="flex items-center gap-[50px]">
        <img src={logo} alt="" className="w-[90px]" />

        <ul className="hidden md:flex gap-5 list-none">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">Tv Shows</li>
          <li className="cursor-pointer">Movies</li>
          <li className="cursor-pointer">New & Popular</li>
          <li className="cursor-pointer">My List</li>
          <li className="cursor-pointer">Browse by Language</li>
        </ul>
      </div>

      <div className="flex gap-5 items-center">
        <img src={search} alt="" className="w-5 cursor-pointer" />
        <p>Children</p>
        <img src={notification} alt="" className="w-5 cursor-pointer" />
        <div className="flex items-center gap-2.5 cursor-pointer relative group">
          <img src={profile} alt="" className="w-[35px] rounded" />
          <img src={caret_icon} alt="" />
          <div className="absolute top-full right-0 w-max bg-[#191919] py-[18px] px-[22px] rounded-sm underline z-10 hidden group-hover:block">
            <p onClick={() => logout()} className="cursor-pointer text-[13px]">Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
