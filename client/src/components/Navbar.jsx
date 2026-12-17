
import { useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Safety Guides", href: "#safety" },
    { name: "Disaster News", href: "#news" },
  ];

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-lg">
            <ShieldCheck className="text-white" size={25} />
          </div>
          <span className="text-2xl font-bold text-slate-900">
            Res<span className="text-orange-500">Q</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 hover:text-orange-500 font-medium transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a href="/login" className="font-medium text-slate-700">
            Login
          </a>
          <a
            href="/register"
            className="bg-orange-500 text-white px-5 py-2.5 rounded-lg hover:bg-orange-600 transition font-medium"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-800"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-700 font-medium"
            >
              {link.name}
            </a>
          ))}

          <a href="/login" className="text-slate-700 font-medium">
            Login
          </a>

          <a
            href="/register"
            className="bg-orange-500 text-white text-center py-2.5 rounded-lg"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
