import React from 'react';
import {
  MapPin,
  QrCode,
  Palette,
  ArrowRight,
  Clock,
  Phone,
  Coffee,
  Pizza,
  Sparkles,
  Users,
  Compass,
} from 'lucide-react';
import { useBarishana } from '../context/BarishanaContext';
import { VENUE_INFO } from '../data/defaultData';

export const InicioView: React.FC = () => {
  const { navigateTo } = useBarishana();

  return (
    <div className="view-enter space-y-10 sm:space-y-14 pb-20">
      {/* 1. Starbucks-Style Signature Hero Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        <div className="bg-[#1b2c1f] border border-[#2d5236] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Texto y llamada a la acción */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-psy-yellow/50 text-psy-yellow text-xs font-bold uppercase tracking-widest w-fit">
              <MapPin className="w-3.5 h-3.5 text-psy-yellow" aria-hidden="true" />
              <span>{VENUE_INFO.shortAddress}</span>
            </div>

            <div className="space-y-2">
              <span className="font-sans text-xs sm:text-sm font-extrabold uppercase tracking-widest text-emerald-400 block">
                Resto Bar &amp; Galería Cultural
              </span>
              <h1 className="font-marker text-4xl sm:text-6xl text-white tracking-wide leading-none">
                {VENUE_INFO.name}
              </h1>
              <p className="font-serif italic text-psy-yellow text-lg sm:text-xl">
                Un encuentro de arte, café y sabores de la selva
              </p>
            </div>

            <p className="text-gray-200 text-sm sm:text-base leading-relaxed text-pretty">
              Descubre nuestro salón intervenido con murales de ranas amazónicas, donde compartir con amigos unas <strong>minipizzas a la piedra</strong>, un <strong>café de especialidad recién pasado</strong>, desayunos regionales y coctelería de autor.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('carta')}
                className="px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base shadow-lg transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-400/40"
              >
                <QrCode className="w-4 h-4 text-psy-yellow" aria-hidden="true" />
                <span>Ver Carta Digital y Pedir</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('galeria')}
                className="px-6 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white font-semibold text-sm sm:text-base border border-gray-400/60 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Palette className="w-4 h-4 text-psy-yellow" aria-hidden="true" />
                <span>Galería de Arte (7 Marcos)</span>
              </button>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-4 text-xs text-gray-300">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-psy-yellow shrink-0" />
                <span>Abierto todos los días de 08:00 a 01:00</span>
              </div>
            </div>
          </div>

          {/* Fotografía Real de Amigos en Barishana (Starbucks-style full-bleed image card) */}
          <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] bg-black">
            <img
              src={VENUE_INFO.heroCommunityImage}
              alt="Grupo de amigos celebrando y brindando en el salón de Barishana frente al mural verde y obras de arte"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 lg:hidden"></div>
            <div className="absolute bottom-4 left-4 right-4 lg:hidden bg-black/60 backdrop-blur-md rounded-xl p-3 text-xs text-white border border-white/10">
              <span>Ambiente vivo en Barishana · Calle Napo 451, Cuadra 4, Iquitos</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Starbucks-Style Highlight Ribbon: 18% de Descuento & Pedidos QR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1f192b] border border-frog-purple/60 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-frog-purple/80 border border-purple-400/50 flex items-center justify-center text-psy-yellow shrink-0">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-white font-extrabold text-base sm:text-lg">
                Tarifa Especial con 18% de Descuento
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm mt-0.5">
                Todos los precios de la Carta Food y Bar tienen el 18% de descuento ya aplicado para pedidos QR directos a barra.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('carta')}
            className="whitespace-nowrap px-6 py-2.5 rounded-full bg-psy-yellow hover:bg-yellow-400 text-gray-950 font-extrabold text-xs sm:text-sm transition cursor-pointer shadow-md"
          >
            Abrir Carta Ahora
          </button>
        </div>
      </section>

      {/* 3. Starbucks-Style Story Block 1: "Noches de Ajedrez, Cultura & Ranas Míticas" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#19241b] border border-mural-green/40 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Fotografía Real de Amigos Jugando Ajedrez frente al mural de ranas */}
          <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[400px] bg-black order-2 lg:order-1">
            <img
              src={VENUE_INFO.chessCommunityImage}
              alt="Jóvenes jugando ajedrez con reloj en Barishana frente al mural de ranas púrpuras"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md rounded-xl px-3 py-1.5 text-xs text-psy-yellow font-bold border border-psy-yellow/40">
              Mural de Ranas &amp; Ajedrez Barishana
            </div>
          </div>

          {/* Texto de la historia de local */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-5 text-left order-1 lg:order-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-psy-yellow">
              Cultura &amp; Salón Acogedor
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Ajedrez, libros y las ranas púrpuras de la selva
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-pretty">
              En Barishana, las conversaciones se acompañan con una partida de ajedrez, buena música y la atmósfera de nuestros murales pintados a mano. Tómate un café de especialidad, una infusión digestiva de anís o manzanilla, o un batido de aguaje fresco mientras disfrutas tu tiempo sin apuros.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => navigateTo('galeria')}
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
              >
                <span>Descubre los 7 espacios de exposición</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Starbucks-Style Menu Favorites Showcase (Minipizzas, Cafés & Desayunos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-psy-yellow">
              Favoritos de la Temporada
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-1">
              Lo más pedido en Barishana
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('carta')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-psy-yellow hover:underline cursor-pointer self-start sm:self-auto"
          >
            <span>Ver toda la carta</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Minipizza Selvática */}
          <div className="bg-[#182319] border border-mural-green/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-psy-yellow transition">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-mural-green/30 border border-mural-green/50 flex items-center justify-center text-emerald-400">
                <Pizza className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">Minipizza Selvática</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Masa crocante artesanal, salsa pomodoro casera, mozzarella regional y cubitos de cecina ahumada.
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="font-mono text-base font-extrabold text-psy-yellow">S/ 13.10</span>
              <button
                type="button"
                onClick={() => navigateTo('carta')}
                className="text-xs font-bold text-emerald-400 hover:text-white transition"
              >
                Pedir &rarr;
              </button>
            </div>
          </div>

          {/* Card 2: Café de Especialidad */}
          <div className="bg-[#182319] border border-mural-green/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-psy-yellow transition">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-mural-green/30 border border-mural-green/50 flex items-center justify-center text-emerald-400">
                <Coffee className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">Café Pasado Gota a Gota</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Café peruano aromático de tueste medio, servido americano, expreso concentrado o cremoso café con leche.
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="font-mono text-base font-extrabold text-psy-yellow">Desde S/ 6.50</span>
              <button
                type="button"
                onClick={() => navigateTo('carta')}
                className="text-xs font-bold text-emerald-400 hover:text-white transition"
              >
                Pedir &rarr;
              </button>
            </div>
          </div>

          {/* Card 3: Desayuno Regional */}
          <div className="bg-[#182319] border border-mural-green/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-psy-yellow transition">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-mural-green/30 border border-mural-green/50 flex items-center justify-center text-emerald-400">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">Desayuno Regional</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Huevos revueltos, patacones dorados, cecina ahumada artesanal, tostadas y café de especialidad.
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="font-mono text-base font-extrabold text-psy-yellow">S/ 16.40</span>
              <button
                type="button"
                onClick={() => navigateTo('carta')}
                className="text-xs font-bold text-emerald-400 hover:text-white transition"
              >
                Pedir &rarr;
              </button>
            </div>
          </div>

          {/* Card 4: Jugo de Mercado de Estación */}
          <div className="bg-[#182319] border border-mural-green/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-psy-yellow transition">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-mural-green/30 border border-mural-green/50 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-white">Jugo de Mercado</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Fruta fresca traída del mercado Belén de Iquitos (Camu-Camu silvestre, Aguaje o Papaya según estación).
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="font-mono text-base font-extrabold text-psy-yellow">S/ 9.80</span>
              <button
                type="button"
                onClick={() => navigateTo('carta')}
                className="text-xs font-bold text-emerald-400 hover:text-white transition"
              >
                Pedir &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Starbucks-Style Local Visit Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black/60 border border-mural-green/50 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Visítanos en el corazón de Iquitos
            </h2>
            <p className="text-gray-300 text-sm max-w-xl">
              Calle Napo 451, Cuadra 4, a pocos pasos de la Plaza de Armas. Un espacio pensado para trabajar con buena conexión, jugar ajedrez, conversar o disfrutar una buena comida.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={`https://wa.me/${VENUE_INFO.whatsappDigits}?text=${encodeURIComponent('¡Hola Barishana! Deseo consultar sobre mesas y horarios.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp: {VENUE_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
