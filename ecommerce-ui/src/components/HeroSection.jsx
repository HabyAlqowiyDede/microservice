export default function HeroSection() {
  return (
    <section className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-3">
      {/* Card Utama */}
      <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-l-2xl bg-[#173F35] p-5 text-[#F5F0E5] shadow-sm sm:min-h-[260px] sm:p-7 lg:col-span-2">
        <div>
          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#D9CDB7] sm:text-xs">
            SELAMAT DATANG
          </span>

          <h2 className="mt-4 max-w-md text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
            Temukan Produk Favoritmu.
          </h2>

          {/* <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#D9CDB7] sm:text-sm">
            Jelajahi berbagai pilihan produk berkualitas untuk memenuhi
            kebutuhanmu.
          </p> */}
        </div>

        <div className="mt-4 text-right text-3xl text-[#91AA91] sm:text-4xl">
          ✿
        </div>
      </div>

      {/* Dua Card Kecil */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-1 lg:grid-rows-2">
        {/* Information */}
        <div className="flex min-h-[145px] flex-col justify-between rounded-2xl border border-[#D9CDB7] bg-[#E6DDCA] p-4 sm:min-h-[155px] sm:p-5">
          <div className="text-xl text-[#315C49] sm:text-2xl">✿</div>

          <div>
            <h3 className="text-sm font-semibold text-[#173F35] sm:text-xl">
              Produk Berkualitas
            </h3>

            <p className="mt-1 text-[10px] leading-relaxed text-[#52675A] sm:text-sm">
              Pilihan produk untuk kebutuhanmu.
            </p>
          </div>
        </div>

        {/* Activity */}
        <div className="flex min-h-[145px] flex-col justify-between rounded-2xl border border-[#C8D6C5] bg-[#DCE5D9] p-4 sm:min-h-[155px] sm:p-5">
          <div className="text-xl text-[#315C49] sm:text-2xl">✿</div>

          <div>
            <h3 className="text-sm font-semibold text-[#173F35] sm:text-xl">
              Belanja Mudah
            </h3>

            <p className="mt-1 text-[10px] leading-relaxed text-[#52675A] sm:text-sm">
              Pilih produk dan masukkan ke keranjang.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
