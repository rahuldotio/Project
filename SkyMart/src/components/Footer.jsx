
const Footer = () => {
  return (
    <footer className="w-full bg-[#0b0b0b] border-t border-[#414141] py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-1">
        {/* Brand Name */}
        <a
          href="/"
          className="text-[#c6ff00] text-sm font-medium tracking-tight hover:text-[#d9ff66] transition-colors"
        >
          SkyMart
        </a>

        {/* Copyright */}
        <p className="text-[9px] text-[#555555] text-center font-normal">
          © 2025 SkyMart · Built with React + Redux + TanStack Query
        </p>
      </div>
    </footer>
  );
};

export default Footer;
