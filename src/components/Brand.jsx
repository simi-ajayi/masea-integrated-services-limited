import { Link } from 'react-router-dom';
import logo from '../assets/logo-mark.png';

function Brand({ light, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-3" aria-label="MASEA Integrated Services Limited, home">
      <img src={logo} alt="" width="48" height="48" className="h-12 w-12" />
      <span className="leading-tight">
        <span className={`block text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>MASEA</span>
        <span className={`block text-xs sm:text-sm ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          Integrated Services Limited
        </span>
      </span>
    </Link>
  );
}

export default Brand;
