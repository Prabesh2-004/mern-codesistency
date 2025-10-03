import { SquarePlus } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-screen">
      <div className=" p-5 px-52 flex justify-between items-center">
        <Link to="/" className="text-3xl">
          Lists Holder
        </Link>
        <Link to="/create" className="p-3 hover:bg-black rounded-2xl">
          <SquarePlus className="w-8 h-8" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
