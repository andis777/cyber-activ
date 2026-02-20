import { Link } from 'react-router-dom';
import { ArrowRight, Server, Printer, Headphones, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-[600px] flex items-center">
        {/* Tech Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0096FF" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Animated Lines */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0096FF]/30 to-transparent animate-pulse" />
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E31E24]/20 to-transparent animate-pulse delay-500" />
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#0096FF]/30 to-transparent animate-pulse delay-1000" />
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#0096FF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#E31E24]/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Комплексные{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0096FF] to-[#1E90FF]">
                ИТ-решения
              </span>{' '}
              для бизнеса
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              Поставки и интеграция отечественного ИТ-оборудования, программного обеспечения и офисной техники.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#0096FF] text-white font-medium rounded-lg hover:bg-[#0080E0] transition-all duration-300 shadow-lg shadow-[#0096FF]/25 hover:shadow-[#0096FF]/40"
              >
                Перейти в каталог
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/contacts"
                className="inline-flex items-center justify-center px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Company Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              О компании
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0096FF] to-[#E31E24] mx-auto mb-8 rounded-full" />
            <p className="text-lg text-gray-600 leading-relaxed">
              Наша компания специализируется на поставках и комплексной интеграции отечественного ИТ-оборудования и программного обеспечения, а также широкого спектра офисной техники. Мы предоставляем надежные и эффективные решения для компаний всех масштабов, помогая оптимизировать процессы управления информацией и поддерживать высокий уровень производительности труда сотрудников.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center mt-8 text-[#0096FF] font-medium hover:text-[#0080E0] transition-colors"
            >
              Подробнее о нас
              <ChevronRight className="ml-1 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Directions Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Наши направления
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0096FF] to-[#E31E24] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#0096FF]/30">
              <div className="w-14 h-14 bg-gradient-to-br from-[#0096FF]/10 to-[#0096FF]/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Server className="w-7 h-7 text-[#0096FF]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Интеграция отечественных ИТ-решений
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Современные сервера, рабочие станции, сетевое оборудование и ПО, соответствующее требованиям надежности и безопасности.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#E31E24]/30">
              <div className="w-14 h-14 bg-gradient-to-br from-[#E31E24]/10 to-[#E31E24]/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Printer className="w-7 h-7 text-[#E31E24]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Поставка офисной техники
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Принтеры, МФУ, сканеры, копировальные аппараты и сопутствующее оборудование для эффективной работы офиса.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#0096FF]/30">
              <div className="w-14 h-14 bg-gradient-to-br from-[#0096FF]/10 to-[#0096FF]/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Headphones className="w-7 h-7 text-[#0096FF]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Комплексная поддержка
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Установка, настройка, сопровождение, сервисное обслуживание. Полный цикл поддержки вашей инфраструктуры.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Готовы обсудить ваш проект?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Свяжитесь с нами для получения консультации и коммерческого предложения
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

export default Home;
