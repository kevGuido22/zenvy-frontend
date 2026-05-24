import { NavLink } from "react-router";
import { ROUTE_PATHS } from "../../routes";
import { useAuthStore } from "../../store/useAuhtStore";
import { logout } from "../../services/authService";


const Navbar = () => {
  const { user, logout: deleteUser } = useAuthStore();

    const handleLogout = async () => {
        try{
            logout();
            deleteUser();
        }catch(error){
            console.error(error.response)
        }
    }

  return (
    <nav className="flex justify-between px-8 py-6 bg-white border-b border-gray-200 mb-12">
      <NavLink to={ROUTE_PATHS.HOME} className="text-2xl font-bold">
        ZENVY
      </NavLink>
      {user ? (
        <div className="flex gap-6 items-center">
            <span>{user.name}</span>
            <button onClick={handleLogout} className="text-gray-600 hover:text-red-500 text-sm transition cursor-pointer">Cerrar sesión</button>
        </div>
      ) : (
        <NavLink to={ROUTE_PATHS.LOGIN} className="px-4 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 text-sm font-medium hover:bg-zinc-100 transition-colors">
          Iniciar Sesión
        </NavLink>
      )}
    </nav>
  );
};

export default Navbar;
