export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#FAF8F5]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <h2 className="font-display text-lg font-semibold tracking-wide text-[#173F35]">
          ✿ Huahua
        </h2>

        <p className="text-[10px] tracking-wide text-stone-400">
          © {new Date().getFullYear()} Ecommerce
        </p>
      </div>
    </footer>
  );
}
