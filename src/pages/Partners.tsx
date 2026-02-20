import { Link } from 'react-router-dom';
import { ArrowRight, Handshake, Building } from 'lucide-react';

const Partners = () => {
  // Placeholder partners - will be replaced with actual logos
  const partners = [
    { id: 1, name: 'Партнер 1' },
    { id: 2, name: 'Партнер 2' },
    { id: 3, name: 'Партнер 3' },
    { id: 4, name: 'Партнер 4' },
    { id: 5, name: 'Партнер 5' },
    { id: 6, name: 'Партнер 6' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse">
                <path d="M25 0 L50 14.4 L50 43.4 L25 43.4 L0 28.9 L0 14.4 Z"
                      stroke="#0096FF" strokeWidth="0.5" fill="none"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Наши{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0096FF] to-[#1E90FF]">
                партнеры
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Мы сотрудничаем с ведущими отечественными производителями ИТ-оборудования и программного обеспечения.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
              <div className="w-14 h-14 bg-[#0096FF]/10 rounded-xl flex items-center justify-center mb-6">
                <Handshake className="w-7 h-7 text-[#0096FF]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Официальные статусы
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Компания «Кибер Актив» имеет официальные партнерские статусы ведущих российских производителей, что гарантирует подлинность продукции и техническую поддержку.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100">
              <div className="w-14 h-14 bg-[#E31E24]/10 rounded-xl flex items-center justify-center mb-6">
                <Building className="w-7 h-7 text-[#E31E24]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Прямые поставки
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Прямые договоры с производителями позволяют нам предлагать конкурентные цены, оперативные сроки поставки и расширенную гарантию на оборудование.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Производители и вендоры
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0096FF] to-[#E31E24] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="group aspect-square bg-white rounded-2xl border border-gray-100 flex items-center justify-center p-6 hover:shadow-lg hover:border-[#0096FF]/30 transition-all duration-300 cursor-pointer"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#0096FF]/10 transition-colors">
                    <Building className="w-8 h-8 text-gray-400 group-hover:text-[#0096FF] transition-colors" />
                  </div>
                  <span className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                    {partner.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-500 mt-8 text-sm">
            Логотипы партнеров будут добавлены в ближайшее время
          </p>
        </div>
      </section>

      {/* Become Partner CTA */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Хотите стать партнером?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Мы открыты к сотрудничеству с производителями и дистрибьюторами ИТ-оборудования
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#0096FF] text-white font-medium rounded-lg hover:bg-[#0080E0] transition-all duration-300 shadow-lg shadow-[#0096FF]/25"
          >
            Связаться с нами
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Partners;
