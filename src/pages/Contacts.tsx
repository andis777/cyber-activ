import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  Building2
} from 'lucide-react';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after showing success message
    setTimeout(() => {
      setFormData({
        name: '',
        organization: '',
        phone: '',
        email: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 5000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Адрес',
      content: '129344, г. Москва, ул. Искры, д. 31, к. 1, эт 2',
      color: '#0096FF'
    },
    {
      icon: Phone,
      title: 'Телефон',
      content: '+7 916 325 51 51',
      link: 'tel:+79163255151',
      color: '#E31E24'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'torg@cyberaktiv.ru',
      link: 'mailto:torg@cyberaktiv.ru',
      color: '#0096FF'
    },
    {
      icon: Clock,
      title: 'Режим работы',
      content: 'Пн-Пт: 9:00 - 18:00',
      color: '#E31E24'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="waves" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M0 30 Q 15 0, 30 30 Q 45 60, 60 30" stroke="#0096FF" strokeWidth="0.5" fill="none"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#waves)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Свяжитесь{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0096FF] to-[#1E90FF]">
                с нами
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Мы готовы ответить на ваши вопросы и обсудить возможности сотрудничества.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${info.color}15` }}
                >
                  <info.icon className="w-6 h-6" style={{ color: info.color }} />
                </div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-gray-900 font-medium hover:text-[#0096FF] transition-colors"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-gray-900 font-medium">{info.content}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#0096FF]/10 rounded-lg flex items-center justify-center">
                  <Send className="w-5 h-5 text-[#0096FF]" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Форма обратной связи</h2>
              </div>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Спасибо!</h3>
                  <p className="text-gray-600">Мы свяжемся с вами в ближайшее время.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Имя *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0096FF] focus:border-transparent transition-all outline-none"
                      placeholder="Ваше имя"
                    />
                  </div>

                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-gray-700 mb-1">
                      Организация
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0096FF] focus:border-transparent transition-all outline-none"
                      placeholder="Название организации"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Телефон *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0096FF] focus:border-transparent transition-all outline-none"
                        placeholder="+7 (___) ___-__-__"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Почта *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0096FF] focus:border-transparent transition-all outline-none"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Ваш вопрос *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0096FF] focus:border-transparent transition-all outline-none resize-none"
                      placeholder="Опишите ваш вопрос или запрос..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#0096FF] text-white font-medium rounded-lg hover:bg-[#0080E0] transition-all duration-300 shadow-lg shadow-[#0096FF]/25 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Отправить запрос
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Company Info Card */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#E31E24]/10 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-[#E31E24]" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Реквизиты</h2>
                </div>

                <div className="space-y-4 text-gray-600">
                  <div>
                    <span className="text-sm text-gray-500">Компания</span>
                    <p className="font-medium text-gray-900">ООО «Кибер Актив»</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Юридический адрес</span>
                    <p className="font-medium text-gray-900">129344, г. Москва, ул. Искры, д. 31, к. 1, эт 2</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 aspect-video">
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-[#0096FF] mx-auto mb-3" />
                    <p className="text-gray-600 font-medium">г. Москва, ул. Искры, д. 31</p>
                    <p className="text-gray-400 text-sm mt-1">Карта будет добавлена</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;
