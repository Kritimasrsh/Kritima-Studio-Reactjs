
import {
  Menu,
  Search,
  ShoppingBag,
  UserRound
} from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">

      <div className="nav-left">
        <button className="nav-icon menu-button" aria-label="Menu">
          <Menu size={23} strokeWidth={1.5} />
        </button>
      </div>

      <a href="/" className="brand-logo">
        KRITIMA STUDIO
      </a>

      <div className="nav-actions">

        <button className="nav-icon" aria-label="Search">
          <Search size={22} strokeWidth={1.5} />
        </button>

        <button className="nav-icon" aria-label="Shopping bag">
          <ShoppingBag size={22} strokeWidth={1.5} />
        </button>

        <button className="nav-icon" aria-label="Account">
          <UserRound size={22} strokeWidth={1.5} />
        </button>

      </div>

    </header>
  );
}

export default Navbar;
