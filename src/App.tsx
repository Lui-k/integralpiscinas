import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, 
  Waves, 
  ShieldCheck, 
  Flashlight, 
  MapPin, 
  PhoneCall, 
  MessageCircle, 
  CheckCircle2, 
  ChevronDown, 
  Star,
  Clock,
  FlaskConical,
  Sun,
  Snowflake,
  Menu,
  X
} from 'lucide-react';

// --- Constants ---
const WHATSAPP_NUMBER = "56988261795";
const COMMUNE_LIST = [
  "Santiago de Chile", "Maipu", "La Florida", "Providencia", "Las Condes", "Vitacura"
];

const MAINTENANCE_PLANS = [
  {
    name: "Plan Básico",
    price: "$55.000",
    period: "/mes",
    description: "Para piscinas de uso familiar moderado. Nosotros hacemos el trabajo, tú disfrutas.",
    features: [
      "1 visita semanal",
      "Control de pH y Cloro incluido",
      "Aspirado de fondo completo",
      "Limpieza de skimmer y canastillo",
      "Todos los productos químicos inc.",
      "Informe de visita por WhatsApp"
    ]
  },
  {
    name: "Plan Full",
    price: "$85.000",
    period: "/mes",
    description: "El favorito de nuestros clientes. Agua impecable semana a semana, garantizado.",
    features: [
      "2 visitas semanales",
      "Control avanzado de agua (6 parámetros)",
      "Aspirado profundo de fondo y paredes",
      "Cepillado de bordes y escaleras",
      "Revisión de bomba y filtros",
      "Todos los productos incluidos",
      "Soporte por WhatsApp 7 días"
    ],
    recommended: true
  },
  {
    name: "Plan Premium",
    price: "$120.000",
    period: "/mes",
    description: "Servicio VIP total. Para quienes exigen lo mejor sin preocupaciones.",
    features: [
      "3 visitas semanales",
      "Emergencia incluida sin costo extra",
      "Limpieza de focos subacuáticos",
      "Lavado de filtro de arena mensual",
      "Abono de sal certificado (si aplica)",
      "Atención prioritaria 24h",
      "Informe técnico mensual detallado"
    ]
  }
];

const FAQS = [
  {
    question: "¿Por qué el pH de mi piscina es tan importante?",
    answer: "El pH ideal es entre 7.2 y 7.6. Si está fuera de rango, el cloro pierde hasta un 90% de su efectividad, el agua irrita los ojos y la piel, y las superficies de la piscina se corroen lentamente. Un técnico profesional lo monitorea en cada visita con equipos de precisión, no con las tirillas de farmacia."
  },
  {
    question: "¿Con qué frecuencia necesita mantenimiento mi piscina?",
    answer: "En temporada alta (verano) recomendamos mínimo 2 visitas semanales. Las altas temperaturas y el mayor uso familiar aceleran el crecimiento de algas y el consumo de cloro. En invierno, 1 visita semanal es suficiente para proteger tu inversión durante los meses de inactividad."
  },
  {
    question: "¿Qué pasa si mi agua ya está verde o turbia?",
    answer: "No entres en pánico. Nuestro servicio de Recuperación Express actúa en 24-48 horas. Usamos un protocolo de choque con productos de grado profesional combinado con filtrado intensivo continuo. En la mayoría de los casos, el agua vuelve a ser cristalina sin necesidad de vaciar la piscina."
  },
  {
    question: "¿Los productos químicos están incluidos en el plan?",
    answer: "Sí, absolutamente. Todos nuestros planes de mantención incluyen cloro, alguicida, clarificador y ajustadores de pH. Usamos marcas certificadas que no dañan superficies de fibra de vidrio, cerámica ni pintura epóxica."
  },
  {
    question: "¿Cuándo debo cambiar la arena del filtro?",
    answer: "La arena del filtro pierde efectividad a los 3-5 años dependiendo del uso. Una señal es el agua turbia que no mejora con químicos o la presión alta en el manómetro. Ofrecemos este servicio como parte de nuestra revisión técnica anual o como servicio puntual."
  },
  {
    question: "¿Trabajan con piscinas de sal o temperadas?",
    answer: "Sí. Tenemos experiencia en piscinas de sal, piscinas temperadas y piscinas con clorador automático. Cada sistema requiere un protocolo diferente de mantención y nuestros técnicos están capacitados en todos ellos."
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#' },
    { name: 'Planes', href: '#planes' },
    { name: 'Emergencias', href: '#emergencias' },
    { name: 'Zona de Servicio', href: '#zonas' },
    { name: 'Preguntas', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <img src="https://integralpiscinas.cl/wp-content/uploads/2024/06/Construccion-de-Piscinas-Logo-IntegralPiscinas-4-1024x365.png" alt="IntegralPiscinas Logo" className="h-10 object-contain" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-sky-500 ${scrolled ? 'text-slate-600' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="bg-sky-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-sky-700 transition-shadow shadow-lg shadow-sky-200 ml-4"
          >
            Agenda tu visita
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded p-1" 
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Alternar menú de navegación"
        >
          {isOpen ? <X aria-hidden="true" className={scrolled ? 'text-slate-900' : 'text-white'} /> : <Menu aria-hidden="true" className={scrolled ? 'text-slate-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-slate-600 font-medium hover:text-sky-600"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                className="bg-sky-600 text-white px-5 py-3 rounded-xl text-center font-semibold"
                onClick={() => setIsOpen(false)}
              >
                Agenda tu visita técnica
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const [season, setSeason] = useState<'summer' | 'winter'>('summer');

  useEffect(() => {
    const month = new Date().getMonth();
    // Southern Hemisphere: Summer is Dec-Mar (11-2), Winter is June-Sept (5-8)
    if (month >= 4 && month <= 8) {
      setSeason('winter');
    } else {
      setSeason('summer');
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Piscina de IntegralPiscinas al atardecer" 
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 text-sm font-medium">
            {season === 'summer' ? (
              <><Sun className="w-4 h-4 text-yellow-400" /> Prepárate para el Verano</>
            ) : (
              <><Snowflake className="w-4 h-4 text-sky-400" /> Mantención de Invierno</>
            )}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 mt-2">
            {season === 'summer' 
              ? <React.Fragment>Piscina <span className="text-sky-400">cristalina</span> todo el verano en Santiago</React.Fragment>
              : <React.Fragment>Protege tu piscina con cuidado <span className="text-sky-400">experto</span> este invierno</React.Fragment>}
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg leading-relaxed">
            Servicio integral de limpieza y mantención en Las Condes, Vitacura, Lo Barnechea y Chicureo. <strong className="text-white">Nosotros hacemos el trabajo — tú solo disfruta.</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola, quiero agendar una visita técnica gratuita`}
              target="_blank"
              rel="noreferrer"
              className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-2xl shadow-sky-500/30 transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-6 h-6" /> Agendar Visita Técnica Gratis
            </a>
            <a 
              href="#planes"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all"
            >
              Ver Planes de Mantención
            </a>
          </div>

          <div className="mt-16 flex items-center gap-8">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex text-yellow-400 mb-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current underline underline-offset-4" />)}
              </div>
              <p className="text-white font-semibold">+500 piscinas mantenidas — 4.9★ promedio en Google</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Químicos Certificados Incluidos",
      desc: "Cloro, alguicida, clarificador y ajustadores de pH en cada visita. Sin costo extra, sin sorpresas. Usamos marcas que no dañan fibra de vidrio ni cerámica.",
      icon: FlaskConical,
      color: "text-sky-500",
      bg: "bg-sky-50"
    },
    {
      title: "Puntualidad Garantizada",
      desc: "Sabemos que tu tiempo vale. Confirmamos cada visita por WhatsApp con hora exacta. Si llegamos tarde, la próxima visita es sin costo.",
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      title: "Técnicos Certificados y Uniformados",
      desc: "Personal capacitado, uniformado e identificado en cada visita. Trabajamos en piscinas residenciales, de condominios y comunidades del sector oriente.",
      icon: ShieldCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-50"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-16">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group"
            >
              <div className={`w-16 h-16 rounded-2xl ${f.bg} flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                <f.icon className={`w-8 h-8 ${f.color}`} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section id="planes" className="py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Planes de Mantención</h2>
          <p className="text-slate-500 text-xl">Transparencia total. Elige el plan que mejor se adapte a tu ritmo de uso.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {MAINTENANCE_PLANS.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-[2rem] p-10 shadow-xl border-2 transition-all hover:shadow-2xl ${plan.recommended ? 'border-sky-500' : 'border-transparent'}`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-5 py-1.5 rounded-full text-sm font-bold shadow-lg">
                  MÁS POPULAR
                </div>
              )}
              <h3 className="text-3xl font-bold mb-3">{plan.name}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">{plan.description}</p>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                <span className="text-slate-400 text-lg">{plan.period}</span>
              </div>
              <ul className="space-y-5 mb-10">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-4 text-slate-600 font-medium">
                    <CheckCircle2 className="w-6 h-6 text-sky-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola, me interesa el ${plan.name}`}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all text-lg ${plan.recommended ? 'bg-sky-500 text-white shadow-xl shadow-sky-500/20 hover:bg-sky-600' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}
              >
                Solicitar cotización
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Emergency = () => {
  return (
    <section id="emergencias" className="py-32 bg-sky-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[3rem] p-10 md:p-20 flex flex-col md:flex-row items-center justify-between gap-16 shadow-2xl">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500 text-white text-xs font-black uppercase tracking-widest mb-10 shadow-lg">
              Servicio de Emergencia
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight italic">¿Agua verde o post-tormenta?</h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed font-light">
              Entendemos que hay imprevistos. Nuestro equipo de respuesta rápida recupera la cristalinidad de tu piscina en tiempo récord para tus eventos o fines de semana.
            </p>
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                <Clock className="w-8 h-8 text-white/40" />
              </div>
              <div className="text-white">
                <p className="text-2xl font-bold">Respuesta en 4-12 horas</p>
                <p className="text-white/60 text-lg uppercase tracking-wider text-sm font-medium">Santiago Oriente y Chicureo</p>
              </div>
            </div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="shrink-0"
          >
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=EMERGENCIA: Mi piscina necesita atención inmediata`}
              className="bg-white text-sky-600 px-12 py-7 rounded-full font-black text-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center gap-4 hover:shadow-white/20 transition-all"
            >
              <PhoneCall className="w-8 h-8 animate-pulse text-red-500" /> S.O.S Piscina
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServiceArea = () => {
  return (
    <section id="zonas" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute inset-0 bg-sky-100 rounded-[2.5rem] -rotate-6 scale-95" />
            <div className="relative bg-white p-5 rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Mapa satelital de Santiago RM" 
                className="w-full h-full object-cover rounded-[2rem] opacity-60 mix-blend-multiply"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-600/40 to-transparent" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="flex flex-col items-center"
                >
                  <MapPin className="w-16 h-16 text-red-500 drop-shadow-2xl" />
                  <div className="mt-4 bg-white/90 backdrop-blur-sm px-5 py-2 rounded-2xl text-sm font-black whitespace-nowrap shadow-2xl border border-white">
                    CENTRO OPERATIVO RM
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Presencia local en <span className="text-sky-500">Santiago</span></h2>
            <p className="text-slate-500 text-xl mb-12 leading-relaxed font-light">
              Nuestras rutas están optimizadas para cubrir el sector oriente y la zona norte, asegurando puntualidad impecable en cada visita programada.
            </p>
            <div className="grid grid-cols-2 gap-x-12 gap-y-6">
              {COMMUNE_LIST.map((commune, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-default">
                  <div className="w-3 h-3 rounded-full bg-sky-500 group-hover:scale-[2] transition-transform duration-300" />
                  <span className="font-bold text-slate-700 text-lg group-hover:text-sky-500 transition-colors uppercase tracking-tight">{commune}</span>
                </div>
              ))}
            </div>
            <div className="mt-16 p-8 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-white border flex items-center justify-center text-sky-500 shadow-sm">
                  <Waves className="w-6 h-6" />
                </div>
                <p className="text-slate-600 font-medium leading-normal italic">
                  \"Atendemos piscinas residenciales, de comunidades y condominios con personal uniformado y supervisión constante.\"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FAQItemProps {
  faq: typeof FAQS[0];
  key?: React.Key;
}

const FAQItem = ({ faq }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button 
        className="w-full py-8 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg group"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="text-xl font-bold text-slate-800 pr-8 group-hover:text-sky-600 transition-colors">{faq.question}</span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isOpen ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-sky-50'}`}>
          <ChevronDown aria-hidden="true" className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-8 text-slate-500 text-lg leading-relaxed max-w-2xl">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  return (
    <section id="faq" className="py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 font-sans">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Expertos en Agua</h2>
            <p className="text-slate-500 text-xl">Resolvemos tus dudas sobre el cuidado profesional de tu piscina.</p>
          </div>
          <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-white">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} faq={faq} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Andrés Larraín",
      commune: "Las Condes",
      text: "Llevo 2 años con el Plan Full y nunca más me preocupé del agua verde. Cumplen religiosamente con las visitas y los técnicos son muy amables.",
      image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "María José Paz",
      commune: "Chicureo",
      text: "Excelente servicio para piscinas temperadas. Saben manejar muy bien los químicos especiales para el calor y las sales. Recomendados 100%.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Rodrigo Vial",
      commune: "Lo Barnechea",
      text: "El servicio de emergencia es real. Rescataron mi piscina para un cumpleaños en Santiago en tiempo récord. Muy profesionales y puntuales.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">Claridad que inspira confianza</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[2rem] bg-slate-50 relative group border-t-4 border-sky-500 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="flex text-yellow-500 mb-8 font-bold">
                {[1,2,3,4,5].map(j => <Star key={j} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-700 text-lg mb-10 leading-relaxed italic italic">\"{r.text}\"</p>
              <div className="flex items-center gap-5">
                <img src={r.image} alt={`Foto de perfil de ${r.name}`} loading="lazy" className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-xl" />
                <div>
                  <p className="font-black text-slate-900 uppercase tracking-tighter">{r.name}</p>
                  <p className="text-sm font-bold text-sky-600">{r.commune}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white w-20 h-20 rounded-full flex items-center justify-center shadow-[0_15px_40px_rgba(37,211,102,0.4)]"
      aria-label="Contáctanos por WhatsApp"
    >
      <MessageCircle className="w-10 h-10" />
      <div className="absolute right-full mr-6 py-3 px-5 bg-white text-slate-900 rounded-2xl text-base font-black whitespace-nowrap shadow-2xl border border-slate-100 hidden md:flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        ¡Agenda por WhatsApp!
      </div>
    </motion.a>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <img src="https://integralpiscinas.cl/wp-content/uploads/2024/06/Construccion-de-Piscinas-Logo-IntegralPiscinas-4-1024x365.png" alt="IntegralPiscinas Logo" className="h-14 object-contain filter brightness-0 invert" />
            </div>
            <p className="text-slate-400 text-xl max-w-sm mb-12 leading-relaxed">
              Dedicados a perfeccionar el arte del agua cristalina. Transformamos tu piscina en un refugio de calma y pureza.
            </p>
            <div className="flex gap-6">
              {[
                { icon: Waves, label: "Servicios" },
                { icon: PhoneCall, label: "Llámanos" },
                { icon: MapPin, label: "Ubicación" }
              ].map((item, idx) => (
                <button key={idx} aria-label={item.label} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-sky-500 hover:border-sky-400 focus-visible:ring-2 focus-visible:ring-sky-500 transition-all cursor-pointer">
                  <item.icon aria-hidden="true" className="w-6 h-6" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-black mb-8 text-lg uppercase tracking-widest text-sky-500">Servicios</h4>
            <ul className="space-y-5 text-slate-400 font-medium">
              <li><a href="#planes" className="hover:text-white transition-colors">Mantención Semanal</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Servicios Especializados</a></li>
              <li><a href="#emergencias" className="hover:text-white transition-colors text-red-400">Recuperación Express (S.O.S)</a></li>
              <li><a href="#evaluacion" className="hover:text-white transition-colors">Evaluación Gratuita</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-8 text-lg uppercase tracking-widest text-sky-500">Compañía</h4>
            <ul className="space-y-5 text-slate-400 font-medium">
              <li><a href="#planes" className="hover:text-white transition-colors tracking-tight uppercase">Planes Mensuales</a></li>
              <li><a href="#zonas" className="hover:text-white transition-colors tracking-tight uppercase">Áreas de Cobertura</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors tracking-tight uppercase">Preguntas</a></li>
              <li><a href="#" className="hover:text-white transition-colors tracking-tight uppercase italic">Prueba Gratis</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-4">
            <span className="text-slate-600 text-sm font-bold uppercase tracking-widest">ORGULLOSAMENTE CHILENOS</span>
          </div>
          <p className="text-slate-600 text-sm font-medium">© {new Date().getFullYear()} INTEGRALPISCINAS. DISEÑADO PARA LA EXCELENCIA.</p>
        </div>
      </div>
    </footer>
  );
};

const SpecializedServices = () => {
  const services = [
    {
      title: "Recuperación de Agua Verde",
      desc: "Tu piscina verde en agua cristalina en 24-48 horas. Protocolo de choque profesional sin necesidad de vaciar.",
      icon: Waves,
      tag: "Más solicitado"
    },
    {
      title: "Cambio de Arena de Filtro",
      desc: "La arena del filtro pierde efectividad a los 3-5 años. La renovamos con arena sílice certificada para máxima filtración.",
      icon: FlaskConical,
      tag: null
    },
    {
      title: "Revisión de Bomba y Equipos",
      desc: "Diagnóstico completo de tu sistema de circulación. Detectamos problemas antes de que se vuelvan costosos.",
      icon: ShieldCheck,
      tag: null
    }
  ];

  return (
    <section id="servicios" className="py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Servicios Especializados</h2>
          <p className="text-slate-500 text-xl">Más allá del mantenimiento regular. Soluciones para cuando tu piscina lo necesita.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative bg-white rounded-[2rem] p-10 shadow-lg border border-slate-100 hover:shadow-xl transition-all group"
            >
              {s.tag && (
                <div className="absolute -top-3 left-8 bg-sky-500 text-white px-4 py-1 rounded-full text-xs font-bold">{s.tag}</div>
              )}
              <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center mb-8 group-hover:bg-sky-100 transition-colors">
                <s.icon aria-hidden="true" className="w-7 h-7 text-sky-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">{s.desc}</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola, necesito el servicio: ${s.title}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sky-600 font-bold hover:text-sky-700 transition-colors"
              >
                Cotizar servicio <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', commune: '', poolSize: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola, quiero una evaluación gratuita de mi piscina.%0ANombre: ${formData.name}%0ATeléfono: ${formData.phone}%0AComuna: ${formData.commune}%0ATamaño piscina: ${formData.poolSize}%0AMensaje: ${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="evaluacion" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-sm font-bold mb-8">100% Gratuito</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Evaluación gratuita de tu piscina</h2>
              <p className="text-slate-500 text-xl leading-relaxed mb-10">Un técnico certificado revisa el estado de tu agua, equipos y superficies sin costo. Tú decides si contratas el servicio.</p>
              <ul className="space-y-5">
                {["Sin compromiso de contratación", "Respuesta en menos de 2 horas", "Diagnóstico profesional por escrito"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-700 font-medium text-lg">
                    <CheckCircle2 aria-hidden="true" className="w-6 h-6 text-sky-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 rounded-[2rem] p-10 border border-slate-100 shadow-xl">
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-sky-500 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-3">!¡Listo!</h3>
                  <p className="text-slate-500 text-lg">Te hemos redirigido a WhatsApp. Nos pondremos en contacto en menos de 2 horas.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <h3 className="text-2xl font-bold mb-8">Solicita tu evaluación</h3>
                  <div>
                    <label htmlFor="eval-name" className="block text-sm font-semibold text-slate-700 mb-2">Nombre completo *</label>
                    <input
                      id="eval-name"
                      type="text"
                      required
                      placeholder="Juan Pérez"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="eval-phone" className="block text-sm font-semibold text-slate-700 mb-2">Teléfono *</label>
                    <input
                      id="eval-phone"
                      type="tel"
                      required
                      placeholder="+56 9 1234 5678"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 bg-white transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eval-commune" className="block text-sm font-semibold text-slate-700 mb-2">Comuna *</label>
                      <select
                        id="eval-commune"
                        required
                        value={formData.commune}
                        onChange={e => setFormData({...formData, commune: e.target.value})}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 bg-white transition-all"
                      >
                        <option value="">Selecciona</option>
                        {COMMUNE_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eval-size" className="block text-sm font-semibold text-slate-700 mb-2">Tamaño aprox.</label>
                      <select
                        id="eval-size"
                        value={formData.poolSize}
                        onChange={e => setFormData({...formData, poolSize: e.target.value})}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 bg-white transition-all"
                      >
                        <option value="">Tamaño</option>
                        <option value="Pequeña (&lt;20m3)">Pequeña (&lt;20m3)</option>
                        <option value="Mediana (20-50m3)">Mediana (20-50m3)</option>
                        <option value="Grande (50m3+)">Grande (50m3+)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="eval-message" className="block text-sm font-semibold text-slate-700 mb-2">¿Algo en particular que debamos saber?</label>
                    <textarea
                      id="eval-message"
                      rows={3}
                      placeholder="Ej: El agua está un poco turbia..."
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 bg-white transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-5 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl font-bold text-lg transition-all hover:shadow-xl hover:shadow-sky-500/20 active:scale-95"
                  >
                    Quiero mi evaluación gratuita →
                  </button>
                  <p className="text-center text-sm text-slate-400">Te redirigiremos a WhatsApp para confirmar tu visita.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-sky-500 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <SpecializedServices />
      <Emergency />
      <ServiceArea />
      <LeadForm />
      <FAQ />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
