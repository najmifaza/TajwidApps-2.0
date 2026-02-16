import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, PlayCircle } from 'lucide-react';
import { materiData } from '../../data/materiData';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-white shadow-lg' : 'bg-transparent'
      } text-gray-800`}
    >
      <div className="container mx-auto px-4 xl:px-0 flex items-center justify-between relative h-20">
        <Link to="/" onClick={closeMobileMenu} className="flex items-center">
          <img src="/assets/img/logo.png" alt="Logo" className="h-8 w-auto" />
        </Link>

        <nav
          className={`
            ${isMobileMenuOpen ? 'flex' : 'hidden'}
            fixed top-0 left-0 w-full h-full bg-white flex-col items-center justify-center 
            lg:relative lg:flex lg:flex-row lg:h-auto lg:w-auto lg:bg-transparent lg:justify-end
          `}
        >
          <ul className="flex flex-col lg:flex-row items-center gap-y-6 lg:gap-x-8 text-lg lg:text-base">
            <li><Link to="/#hero" onClick={closeMobileMenu} className="hover:text-green-600 transition-colors">Home</Link></li>
            <li><Link to="/#kurikulum" onClick={closeMobileMenu} className="hover:text-green-600 transition-colors">Kurikulum</Link></li>
            <li><Link to="/#testimonials" onClick={closeMobileMenu} className="hover:text-green-600 transition-colors">Testimonials</Link></li>
            <li className="relative">
              <button
                onClick={toggleDropdown}
                className="flex items-center hover:text-green-600 transition-colors"
              >
                Materi <ChevronDown size={16} className={`ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isDropdownOpen && (
                <ul className="lg:absolute lg:top-full lg:left-0 mt-2 w-60 bg-white shadow-xl rounded-lg py-2 max-h-60 overflow-y-auto">
                  {materiData.map((materi) => (
                    <li key={materi.id}>
                      <Link
                        to={`/materi/${materi.slug}`}
                        onClick={closeMobileMenu}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600"
                      >
                        {materi.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li><Link to="/#contact" onClick={closeMobileMenu} className="hover:text-green-600 transition-colors">Contact</Link></li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
            <Link to="/materi-tajwid" className="hidden lg:flex items-center bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors">
                <PlayCircle size={20} className="mr-2" />
                Mulai Belajar
            </Link>
            <button
                className="lg:hidden z-50"
                onClick={toggleMobileMenu}
            >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
