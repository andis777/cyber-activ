import { Link } from 'react-router-dom';
import {
  Server,
  Network,
  Monitor,
  ArrowRight,
  FileText,
  Info
} from 'lucide-react';

const Catalog = () => {
  const categories = [
    {
      id: 'active-equipment',
      icon: Server,
      title: 'Активное оборудование',
      description: 'Серверы, рабочие станции, системы хранения данных и вычислительные комплексы отечественного производства.',
      color: '#0096FF',
      items: [
        'Серверы и серверные платформы',
        'Рабочие станции',
        'Системы хранения данных (СХД)',
        'Источники бесперебойного питания'
      ]
    },
    {
      id: 'network-equipment',
      icon: Network,
      title: 'Сетевое оборудование',
      description: 'Коммутаторы, маршрутизаторы, точки доступа и другое сетевое оборудование для построения надежной инфраструктуры.',
      color: '#E31E24',
      items: [
        'Коммутаторы',
        'Маршрутизаторы',
        'Межсетевые экраны',
        'Точки доступа Wi-Fi'
      ]
    },
    {
      id: 'software',
      icon: Monitor,
      title: 'Программное обеспечение',
      description: 'Лицензионное отечественное ПО: операционные системы, офисные пакеты, средства защиты информации.',
      color: '#0096FF',
      items: [
        'Операционные системы',
        'Офисные пакеты',
        'Системы виртуализации',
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
              <pattern id="circuit" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 0 50 L 40 50 M 60 50 L 100 50 M 50 0 L 50 40 M 50 60 L 50 100"
                      stroke="#0096FF" strokeWidth="0.5" fill="none"/>
                <circle cx="50" cy="50" r="3" fill="#0096FF"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Каталог{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0096FF] to-[#1E90FF]">
                продукции
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Широкий ассортимент отечественного ИТ-оборудования и программного обеспечения для вашего бизнеса.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div
                  className="h-2 w-full"
                  style={{ backgroundColor: category.color }}
                />
                <div className="p-8">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <category.icon className="w-7 h-7" style={{ color: category.color }} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {category.items.map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    Запросить КП
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#0096FF]/10 rounded-xl flex items-center justify-center shrink-0">
                <Info className="w-6 h-6 text-[#0096FF]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Каталог находится в процессе наполнения
                </h3>
                <p className="text-gray-600 mb-4">
                  Мы работаем над расширением ассортимента и добавлением подробных описаний продукции.
                  Для получения актуальной информации о наличии и ценах, пожалуйста, свяжитесь с нами.
                </p>
                <Link
                  to="/contacts"
                  className="inline-flex items-center text-[#0096FF] font-medium hover:text-[#0080E0] transition-colors"
                >
                  Связаться для консультации
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Не нашли нужное оборудование?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Отправьте нам запрос, и мы подберем оптимальное решение под ваши задачи
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#0096FF] text-white font-medium rounded-lg hover:bg-[#0080E0] transition-all duration-300 shadow-lg shadow-[#0096FF]/25"
          >
            Запросить коммерческое предложение
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Catalog;
