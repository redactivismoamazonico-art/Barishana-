import React, { useState } from 'react';
import {
  Palette,
  MessageCircle,
  Copy,
  Check,
  Image as ImageIcon,
  Ruler,
  MapPin,
  Sparkles,
  Lock,
} from 'lucide-react';
import { VENUE_INFO } from '../data/defaultData';
import { useBarishana } from '../context/BarishanaContext';

export const GaleriaView: React.FC = () => {
  const { galleryFrames, showToast } = useBarishana();
  const [prices, setPrices] = useState<Record<number, string>>({});
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handlePriceChange = (frameId: number, val: string) => {
    setPrices((prev) => ({ ...prev, [frameId]: val }));
  };

  const getExactWhatsAppMessage = (frameId: number) => {
    const frame = galleryFrames.find((f) => f.id === frameId);
    if (!frame) return '';
    const rawPrice = prices[frameId]?.trim() || String(frame.defaultPrice || 180);
    // Exact format required:
    // "Hola, deseo exponer mi obra aquí ([Nombre del marco]) para venderla a [precio] precio."
    return `Hola, deseo exponer mi obra aquí (${frame.title}) para venderla a ${rawPrice} precio.`;
  };

  const handleSendProposal = (frameId: number) => {
    const message = getExactWhatsAppMessage(frameId);
    const url = `https://wa.me/${VENUE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    showToast('Abriendo WhatsApp para tu propuesta artística...');
  };

  const handleCopyProposal = async (frameId: number) => {
    const message = getExactWhatsAppMessage(frameId);
    try {
      await navigator.clipboard.writeText(message);
      setCopiedId(frameId);
      showToast('Mensaje de propuesta copiado al portapapeles');
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="view-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Encabezado */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full bg-frog-purple/60 border border-purple-400/40 text-purple-200 text-xs font-bold uppercase tracking-wider">
          Espacio Cultural Independiente
        </span>
        <h1 className="font-marker text-4xl sm:text-5xl text-purple-300 tracking-wide">
          Galería de Arte Barishana
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-pretty">
          Contamos con <strong>{galleryFrames.length} marcos y espacios de exposición</strong> en las paredes de nuestro local en Calle Napo 451. Si eres artista, selecciona el marco que mejor se adapte a tu obra, ingresa el precio estimado de venta y remítenos tu propuesta directa a nuestro WhatsApp.
        </p>
      </div>

      {/* Showcase Fotográfico del Muro con Cuadros Reales */}
      <div className="bg-[#1c1421] border border-frog-purple/50 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center shadow-xl">
        <div className="space-y-3 text-left">
          <span className="text-xs font-extrabold uppercase tracking-widest text-psy-yellow">
            Muros &amp; Salón en Vivo
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Tu obra expuesta frente a nuestra comunidad
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Nuestros clientes disfrutan de las exposiciones mientras comparten en mesa o juegan ajedrez. Cada cuadro en sala cuenta con iluminación cálida, marco de madera y ficha técnica de autor.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl overflow-hidden border border-wood-brown h-36 bg-black">
            <img
              src={VENUE_INFO.heroCommunityImage}
              alt="Muro con cuadros en Barishana sobre la mesa de amigos"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-wood-brown h-36 bg-black">
            <img
              src={VENUE_INFO.chessCommunityImage}
              alt="Pared de ranas con murales y juego de ajedrez"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Grid de los Cuadros / Marcos de exposición (Sincronizado con Control Maestro) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
        {galleryFrames.map((frame) => {
          const defaultVal = String(frame.defaultPrice || 180);
          const currentPrice = prices[frame.id] !== undefined ? prices[frame.id] : defaultVal;
          const isCopied = copiedId === frame.id;
          const previewMessage = getExactWhatsAppMessage(frame.id);
          const isOcupado = frame.status === 'ocupado';

          return (
            <article
              key={frame.id}
              className={`art-frame bg-[#221a22] rounded-xl p-5 flex flex-col justify-between text-left space-y-4 hover:border-wood-dark transition-all duration-200 shadow-xl ${
                isOcupado ? 'opacity-80' : ''
              }`}
            >
              <div className="space-y-3">
                {/* Visual del marco */}
                <div className="w-full h-44 bg-black/60 rounded-lg border border-dashed border-purple-400/40 flex flex-col items-center justify-center relative overflow-hidden group">
                  {frame.image ? (
                    <>
                      <img
                        src={frame.image}
                        alt={frame.title}
                        className="w-full h-full object-cover opacity-65 group-hover:opacity-85 transition duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-3">
                        <span className="text-[11px] text-purple-200 font-bold uppercase tracking-wider flex items-center gap-1">
                          {isOcupado ? (
                            <>
                              <Lock className="w-3.5 h-3.5 text-purple-400" />
                              <span className="text-purple-300 font-bold">Espacio en Exhibición</span>
                            </>
                          ) : (
                            <>
                              <ImageIcon className="w-3.5 h-3.5 text-psy-yellow" />
                              <span>Espacio Disponible</span>
                            </>
                          )}
                        </span>
                        <span className="text-[10px] text-gray-300">
                          Formato: {frame.size} · {frame.wallArea}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-3 space-y-1">
                      <ImageIcon className="w-8 h-8 text-purple-300/70 mx-auto" />
                      <span className="text-xs text-purple-200 font-semibold block">
                        {isOcupado ? 'Espacio Ocupado' : 'Espacio Disponible'}
                      </span>
                      <span className="text-[10px] text-gray-400 block">
                        Tamaño: {frame.size}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-white text-base leading-snug">
                      {frame.title}
                    </h3>
                    {isOcupado && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-900 text-purple-300 border border-purple-600/40 whitespace-nowrap">
                        Ocupado
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                    {frame.desc}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-psy-yellow/90 mt-2">
                    <Ruler className="w-3 h-3" />
                    <span>Tamaño: {frame.size}</span>
                    <span>·</span>
                    <MapPin className="w-3 h-3" />
                    <span>{frame.wallArea}</span>
                  </div>
                </div>
              </div>

              {/* Formulario de Precio y Botón de WhatsApp */}
              <div className="space-y-3 pt-3 border-t border-purple-900/40">
                <div>
                  <label
                    htmlFor={`art-price-${frame.id}`}
                    className="block text-[11px] font-semibold text-gray-300 mb-1"
                  >
                    Tu precio de venta estimado:
                  </label>
                  <div className="flex items-center bg-black/70 rounded-lg border border-purple-400/40 px-3 py-1.5 focus-within:border-psy-yellow transition">
                    <span className="text-psy-yellow font-bold text-xs mr-1 font-mono">S/</span>
                    <input
                      id={`art-price-${frame.id}`}
                      type="number"
                      step="5"
                      value={currentPrice}
                      onChange={(e) => handlePriceChange(frame.id, e.target.value)}
                      placeholder="Ej. 180.00"
                      className="w-full bg-transparent text-white text-sm font-mono focus:outline-none placeholder:text-gray-500"
                    />
                  </div>
                </div>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSendProposal(frame.id)}
                    className="flex-1 py-2.5 rounded-lg bg-frog-purple hover:bg-purple-600 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-md cursor-pointer border border-purple-400/30 active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>{isOcupado ? 'Postular Próxima Fecha' : 'Exponer mi obra'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyProposal(frame.id)}
                    aria-label="Copiar texto exacto para WhatsApp"
                    title="Copiar texto exacto"
                    className="px-2.5 py-2.5 rounded-lg bg-black/60 hover:bg-black/90 text-gray-300 hover:text-white border border-gray-700 transition cursor-pointer"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Previsualización del texto exacto requerido */}
                <div className="text-[10px] text-gray-400 bg-black/40 p-2 rounded border border-white/5 font-mono leading-tight truncate">
                  {previewMessage}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Nota Curatorial */}
      <section className="bg-black/50 border border-purple-900/50 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-purple-300">
          <Palette className="w-5 h-5 text-psy-yellow" />
          <h2 className="text-xl font-bold text-white">Espacio abierto para creadores en Iquitos</h2>
        </div>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-3xl">
          El artista conserva el 100% de la autoría de su cuadro y el precio fijado se respeta íntegramente. Todos los espacios son administrables en tiempo real desde el Control Maestro de Barishana.
        </p>
      </section>
    </div>
  );
};
