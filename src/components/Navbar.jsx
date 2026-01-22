import { Link, NavLink } from "react-router-dom";



const Navbar = () => {
  return (
    <header className="px-6 py-4 border-b border-gray-100 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
        
          <img src="/Link.png" alt="Blogify" className="absolute top-[18px] left-[352px] h-[28px] object-contain" />
        </Link>
        <nav className="hidden md:flex items-center gap-8  font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-600 font-semibold"
                  : "text-gray-700 hover:text-gray-900"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-600 font-semibold"
                  : "text-gray-700 hover:text-gray-900"
              }`
            }
          >
            Posts
          </NavLink>

          <Link
            to="/login"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
