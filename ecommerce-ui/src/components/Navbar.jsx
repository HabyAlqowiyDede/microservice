// src/components/Navbar.jsx

import { NavLink } from "react-router-dom";

const USERS = [1, 2, 3, 4, 5];

const linkClass = ({ isActive }) =>
  `text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-200 ${
    isActive
      ? "text-emerald-800 underline decoration-emerald-600 decoration-2 underline-offset-[10px]"
      : "text-stone-500 hover:text-emerald-800"
  }`;

export default function Navbar({ userId, onUserChange, cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Navigasi kiri */}
        <nav className="flex items-center gap-5 sm:gap-8 unders">
          <NavLink to="/" end className={linkClass}>
            Produk
          </NavLink>
        </nav>

        {/* Logo tengah */}
        <NavLink
          to="/"
          className="font-display text-2xl uppercase tracking-[0.12em] text-stone-900 sm:text-[28px]"
        >
          Hua
          <span className="text-emerald-800 font-bold ">HUA</span>
        </NavLink>

        {/* Kanan: Pilih user & Icon Keranjang */}
        <div className="flex items-center justify-end gap-3 sm:gap-4">
          <label className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-stone-500">
            <span className="hidden sm:inline">User</span>

            <select
              value={userId}
              onChange={(e) => onUserChange(Number(e.target.value))}
              className="h-8 cursor-pointer rounded-lg border border-stone-300/90 bg-white px-2.5 text-xs font-semibold text-stone-800 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
            >
              {USERS.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>

          {/* Icon Keranjang di Sudut Kanan */}

          <NavLink
            to="/cart"
            aria-label={`Keranjang Belanja, ${cartCount} barang`}
            className={({ isActive }) =>
              `relative grid h-9 w-9 place-items-center rounded-lg border transition-colors duration-200 ${
                isActive
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-stone-300/90 bg-white text-stone-700 hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
              }`
            }
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full border-2 border-[#FAF8F5] bg-rose-600 px-1 text-[10px] font-bold leading-none text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </header>
  );
}
