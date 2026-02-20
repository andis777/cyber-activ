import { Link } from 'react-router-dom';
import {
  CheckCircle,
  Target,
  Shield,
  Cpu,
  Users,
  Award,
  ArrowRight,
  Building2,
  Briefcase,
  Clock
} from 'lucide-react';

const About = () => {
  const milestones = [
    {
      year: '2020',
      title: 'Основание компании',
      description: 'Начало деятельности в сфере ИТ-интеграции'
    },
    {
      year: '2021',
      title: 'Расширение партнерской сети',
      description: 'Заключены договоры с ведущими отечественными производителями'
    },
    {
      year: '2022',
      title: 'Комплексные проекты',
      description: 'Реализация крупных интеграционных проектов'
    },
    {
      year: '2023',
      title: 'Сертификация',
      description: 'Получение статусов официального партнера'
    },
    {
      year: '2024',
      title: 'Развитие сервиса',
      description: 'Расширение спектра сервисных услуг'
    }
  ];

  const capabilities = [
    {
      icon: Building2,
      title: 'С чем работаем',
      items: [
        'Государственные организации',
        'Корпоративный сектор',
        'Образовательные учреждения',
        'Медицинские организации'
      ]
    },
    {
      icon: Briefcase,
      title: 'Реализованные проекты',
      items: [
        'Модернизация ИТ-инфраструктуры',
        'Развертывание серверных решений',
        'Внедрение систем документооборота',
        'Оснащение офисных пространств'
      ]
    },
    {
      icon: Target,
      title: 'Решаемые задачи',
      items: [
        'Импортозамещение ПО',
        'Обеспечение информационной безопасности',
        'Оптимизация ИТ-затрат',
        'Техническая поддержка 24/7'
      ]
    },
    {
      icon: Cpu,
      title: 'Опыт интеграции',
      items: [
        'Отечественные ОС (Astra Linux, РЕД ОС)',
        'Системы виртуализации',
        'Офисные пакеты (МойОфис)',
        'Средства защиты информации'
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#0096FF"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              О компании{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0096FF] to-[#1E90FF]">
                Кибер Актив
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Мы — команда профессионалов в области информационных технологий, специализирующаяся на комплексной интеграции отечественных ИТ-решений для организаций любого масштаба.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#0096FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-[#0096FF]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Миссия</h3>
              <p className="text-gray-600">
                Обеспечивать бизнес надежными и современными ИТ-решениями отечественного производства
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#E31E24]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#E31E24]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Надежность</h3>
              <p className="text-gray-600">
                Гарантируем качество поставляемого оборудования и профессионализм в реализации проектов
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#0096FF]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#0096FF]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Партнерство</h3>
              <p className="text-gray-600">
                Строим долгосрочные отношения с клиентами, основанные на доверии и взаимной выгоде
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Наши компетенции
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0096FF] to-[#E31E24] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {capabilities.map((capability, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0096FF]/10 to-[#0096FF]/5 rounded-xl flex items-center justify-center">
                    <capability.icon className="w-6 h-6 text-[#0096FF]" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{capability.title}</h3>
                </div>
                <ul className="space-y-3">
                  {capability.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-[#0096FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              История развития
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#0096FF] to-[#E31E24] mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[#0096FF] to-[#E31E24]" />

            <div className="space-y-8 md:space-y-0">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-3 mb-2 md:justify-start">
                        <Clock className="w-5 h-5 text-[#0096FF] md:hidden" />
                        <span className="text-2xl font-bold text-[#0096FF]">{milestone.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-[#0096FF] rounded-full" />

                  <div className="hidden md:block w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-16 h-16 text-[#0096FF] mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Станьте нашим партнером
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Мы готовы обсудить ваши задачи и предложить оптимальные решения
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

export default About;
