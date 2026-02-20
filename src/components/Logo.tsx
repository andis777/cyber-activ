import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      {/* Logo Circle */}
      <div className="relative w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:shadow-xl">
        {/* Glass effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm" />
        {/* Letters */}
        <div className="relative flex items-center font-bold text-lg tracking-tight">
          <span className="text-[#0096FF]">К</span>
          <span className="text-[#E31E24]">А</span>
        </div>
        {/* Subtle glow */}
        <div className="absolute inset-0 rounded-full ring-1 ring-gray-200/50" />
      </div>
      {/* Company name */}
      <div className="flex flex-col">
        <span className="text-lg font-semibold text-gray-900 leading-tight">Кибер Актив</span>
        <span className="text-xs text-gray-500 hidden sm:block">IT-интегратор</span>
      </div>
    </Link>
  );
};

export default Logo;
