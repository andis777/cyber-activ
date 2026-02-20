import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <span className="text-[#0096FF] font-bold text-sm">К</span>
                <span className="text-[#E31E24] font-bold text-sm">А</span>
              </div>
              <span className="text-lg font-semibold">Кибер Актив</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Комплексные ИТ-решения для бизнеса. Поставки и интеграция отечественного оборудования.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Навигация
            </h3>
            <ul className="space-y-2">
              {[
                { name: 'Главная', path: '/' },
                { name: 'О нас', path: '/about' },
                { name: 'Каталог', path: '/catalog' },
                { name: 'Партнеры', path: '/partners' },
                { name: 'Контакты', path: '/contacts' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Контакты
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="shrink-0 mt-0.5 text-[#0096FF]" />
                <span>129344, г. Москва, ул. Искры, д. 31, к. 1, эт 2</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="shrink-0 text-[#0096FF]" />
                <a href="tel:+79163255151" className="hover:text-white transition-colors">
                  +7 916 325 51 51
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="shrink-0 text-[#0096FF]" />
                <a href="mailto:torg@cyberaktiv.ru" className="hover:text-white transition-colors">
                  torg@cyberaktiv.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Кибер Актив. Все права защищены.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
