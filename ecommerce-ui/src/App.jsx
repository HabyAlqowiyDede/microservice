// src/App.jsx

import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { useAsync } from "./hooks/useAsync";
import { getCartDetail } from "./api/aggregate";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import CartPage from "./pages/CartPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductListPage from "./pages/ProductListPage";

export default function App() {
  // User aktif
  const [userId, setUserId] = useState(
    () => Number(localStorage.getItem("userId")) || 1,
  );

  // Mengambil isi keranjang
  const { data: cartData, reload: reloadCart } = useAsync(
    () => getCartDetail(userId),
    [userId],
  );

  // Mendengarkan perubahan keranjang
  useEffect(() => {
    window.addEventListener("cart-updated", reloadCart);

    return () => {
      window.removeEventListener("cart-updated", reloadCart);
    };
  }, [reloadCart]);

  // Menghitung total kuantitas
  const cartCount =
    cartData?.items?.reduce(
      (total, item) => total + Number(item.quantity || 0),
      0,
    ) ?? 0;

  function changeUser(value) {
    setUserId(value);
    localStorage.setItem("userId", String(value));
  }

  return (
    <>
      <ScrollToTop />
      <Navbar userId={userId} onUserChange={changeUser} cartCount={cartCount} />

      <main className="w-full">
        <Routes>
          <Route path="/" element={<ProductListPage />} />

          <Route
            path="/products/:id"
            element={<ProductDetailPage userId={userId} />}
          />

          <Route path="/cart" element={<CartPage userId={userId} />} />

          <Route path="*" element={<p>Halaman tidak ditemukan.</p>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
