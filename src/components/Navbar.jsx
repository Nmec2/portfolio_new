import { Link } from "react-router-dom";
import { useState } from "react";
export default function Navbar() {
const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className="bg-white shadow fixed w-full z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold ">ilias.dev</h1>

          {/* Hamburger + Toggle Mobile */}
          <div className="flex items-center gap-4 sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700  focus:outline-none text-2xl"
            >
              ☰
            </button>
          </div>

          {/* Menu Desktop */}
          <ul className="hidden sm:flex gap-6 items-center">
            <li><Link to="/" className="text-white hover:text-blue-500">Accueil</Link></li>
            <li><Link to="/projects" className="hover:text-blue-500">Projets</Link></li>
            <li><Link to="/contact" className="hover:text-blue-500">Contact</Link></li>
          </ul>
        </div>

        {/* Menu Mobile Fullscreen */}
        <div
          className={`fixed top-0 left-0 w-full h-full bg-white  flex flex-col items-center justify-center text-xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          } sm:hidden`}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-3xl text-gray-700 "
          >
            ×
          </button>
          <ul className="flex flex-col gap-6 items-center">
            <li>
              <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-blue-500 ">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/projects" onClick={() => setIsOpen(false)} className="text-white hover:text-blue-500">
                Projets
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-blue-500">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
