export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold text-green-700">
            Aastha Enterprise
          </h1>
        </div>

        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><a href="#about" className="hover:text-green-700">About</a></li>
          <li><a href="#services" className="hover:text-green-700">Services</a></li>
          <li><a href="#projects" className="hover:text-green-700">Projects</a></li>
          <li><a href="#investors" className="hover:text-green-700">Investors</a></li>
          <li><a href="#contact" className="hover:text-green-700">Contact</a></li>
        </ul>

        <a
          href="tel:9663282645"
          className="hidden md:block bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
        >
          Call Now
        </a>
      </nav>
    </header>
  );
}