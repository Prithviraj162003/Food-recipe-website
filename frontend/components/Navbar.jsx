import Link from 'next/link';
import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const linkStyles =
    "text-slate-700 hover:text-pink-600 transition duration-300 hover:scale-105";

  return (
    <nav className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-lg border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="logo"
            className="w-10 h-10 rounded-full object-cover group-hover:scale-110 transition duration-300"
          />
          <div>
            <h1 className="text-lg font-bold group-hover:text-pink-600 transition duration-300">
              DishHub
            </h1>
            <p className="text-xs text-slate-500">Delicious dishes, one place</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link href="/" className={linkStyles}>Home</Link>
          <Link href="/recipes" className={linkStyles}>Recipes</Link>
          <Link href="/about" className={linkStyles}>About</Link>
          <Link href="/contact" className={linkStyles}>Contact</Link>

          {!user ? (
            <Link
              href="/auth/login"
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transition duration-300 hover:scale-105"
            >
              Login
            </Link>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-slate-700">Hi, {user.name}</span>
              <button
                onClick={logout}
                className="px-5 py-2 bg-red-500 text-white rounded-full shadow hover:bg-red-600 hover:shadow-lg transition duration-300"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none active:scale-95 transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="#111827"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 animate-slide-down bg-white/70 backdrop-blur-md shadow-lg rounded-b-lg">
          <Link href="/" className="block py-2 hover:text-pink-600 transition">Home</Link>
          <Link href="/recipes" className="block py-2 hover:text-pink-600 transition">Recipes</Link>
          <Link href="/about" className="block py-2 hover:text-pink-600 transition">About</Link>
          <Link href="/contact" className="block py-2 hover:text-pink-600 transition">Contact</Link>

          {!user ? (
            <Link
              href="/auth/login"
              className="block py-2 font-semibold text-pink-600 hover:underline transition"
            >
              Login
            </Link>
          ) : (
            <>
              <span className="block py-2">Hi, {user.name}</span>
              <button
                onClick={logout}
                className="w-full text-left py-2 text-red-600 hover:underline transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
