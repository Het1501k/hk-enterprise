import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { getWhatsAppLink } from "../utils/whatsapp";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);


  const closeMenu = () => {
    setMenuOpen(false);
  };


  const navClass = ({ isActive }) =>
    `font-semibold text-sm transition ${
      isActive
        ? "text-[#f26522]"
        : "text-slate-700 hover:text-[#f26522]"
    }`;


  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">

      <div className="shell">

        <div className="h-[76px] flex items-center justify-between gap-5">

          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 shrink-0"
          >

            <div className="w-11 h-11 bg-[#111827] rounded-lg flex items-center justify-center text-[#f26522] font-black text-xl">
              HK
            </div>

            <div>

              <div className="font-extrabold text-xl text-slate-900 leading-none">
                HK ENTERPRISE
              </div>

              <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">
                Ultrasonic & Non-Woven Machinery
              </div>

            </div>

          </Link>


          {/* DESKTOP NAVIGATION */}
          <nav className="hidden xl:flex items-center gap-6">

            <NavLink
              to="/"
              className={navClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={navClass}
            >
              About
            </NavLink>

            <NavLink
              to="/products"
              className={navClass}
            >
              Products
            </NavLink>

            <NavLink
              to="/applications"
              className={navClass}
            >
              Applications
            </NavLink>

            <NavLink
              to="/spare-parts"
              className={navClass}
            >
              Spare Parts
            </NavLink>

            <NavLink
              to="/contact"
              className={navClass}
            >
              Contact
            </NavLink>

          </nav>


          {/* DESKTOP ACTIONS */}
          <div className="hidden xl:flex items-center gap-3">

            {/* DOWNLOAD CATALOGUE */}
            <a
              href="/HK-Enterprise-Catalogue.pdf"
              download="HK-Enterprise-Catalogue.pdf"
              className="flex items-center gap-2 border border-slate-300 text-slate-700 hover:border-[#f26522] hover:text-[#f26522] px-4 py-3 rounded-lg text-sm font-bold transition"
            >

              <span className="material-symbols-outlined text-lg">
                download
              </span>

              Catalogue

            </a>


            {/* GET QUOTE */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#f26522] hover:bg-[#db571c] text-white px-5 py-3 rounded-lg text-sm font-bold transition"
            >

              <span className="material-symbols-outlined text-lg">
                chat
              </span>

              Get Quote

            </a>

          </div>


          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden flex items-center justify-center w-11 h-11 border border-slate-200 rounded-lg text-slate-900"
            aria-label="Toggle navigation menu"
          >

            <span className="material-symbols-outlined">

              {menuOpen ? "close" : "menu"}

            </span>

          </button>

        </div>


        {/* MOBILE MENU */}
        {menuOpen && (

          <div className="xl:hidden border-t border-slate-200 py-5">

            <nav className="flex flex-col">


              <NavLink
                to="/"
                onClick={closeMenu}
                className="py-3 font-semibold text-slate-700 border-b border-slate-100"
              >
                Home
              </NavLink>


              <NavLink
                to="/about"
                onClick={closeMenu}
                className="py-3 font-semibold text-slate-700 border-b border-slate-100"
              >
                About Us
              </NavLink>


              <NavLink
                to="/products"
                onClick={closeMenu}
                className="py-3 font-semibold text-slate-700 border-b border-slate-100"
              >
                Products
              </NavLink>


              <NavLink
                to="/applications"
                onClick={closeMenu}
                className="py-3 font-semibold text-slate-700 border-b border-slate-100"
              >
                Applications
              </NavLink>


              <NavLink
                to="/spare-parts"
                onClick={closeMenu}
                className="py-3 font-semibold text-slate-700 border-b border-slate-100"
              >
                Spare Parts
              </NavLink>


              <NavLink
                to="/contact"
                onClick={closeMenu}
                className="py-3 font-semibold text-slate-700"
              >
                Contact Us
              </NavLink>

            </nav>


            {/* MOBILE ACTION BUTTONS */}
            <div className="grid gap-3 mt-5">


              {/* DOWNLOAD CATALOGUE */}
              <a
                href="/HK-Enterprise-Catalogue.pdf"
                download="HK-Enterprise-Catalogue.pdf"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 border-2 border-[#f26522] text-[#f26522] px-5 py-3 rounded-lg font-bold"
              >

                <span className="material-symbols-outlined">
                  download
                </span>

                Download Catalogue

              </a>


              {/* WHATSAPP */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-bold"
              >

                <span className="material-symbols-outlined">
                  chat
                </span>

                Get Quote on WhatsApp

              </a>

            </div>

          </div>

        )}

      </div>

    </header>
  );
}