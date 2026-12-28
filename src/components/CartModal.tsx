import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  CheckCircle2,
  ShoppingBag,
  MessageCircle,
} from 'lucide-react';
import { useBarishana } from '../context/BarishanaContext';

export const CartModal: React.FC = () => {
  const {
    isCartModalOpen,
    setIsCartModalOpen,
    cartCalculated,
    cartTotal,
    changeCartQty,
    removeFromCart,
    clearCart,
    createOrderAndGetWhatsAppUrl,
  } = useBarishana();

  const [table, setTable] = useState('Mesa 1');
  const [notes, setNotes] = useState('');
  const [confirmPaidCheckbox, setConfirmPaidCheckbox] = useState(false);
  const [lastOrderCreated, setLastOrderCreated] = useState<{
    serial: string;
    url: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isCartModalOpen) return null;

  const handleClose = () => {
    setIsCartModalOpen(false);
    setLastOrderCreated(null);
    setCopied(false);
  };

  const handleSendOrder = () => {
    if (cartCalculated.length === 0) return;
    const result = createOrderAndGetWhatsAppUrl(table, notes.trim());
    setLastOrderCreated(result);
    // Open WhatsApp in new tab
    window.open(result.url, '_blank');
  };

  const handleCopyMessage = async () => {
    if (!lastOrderCreated) return;
    try {
      await navigator.clipboard.writeText(lastOrderCreated.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-[#182418] border-2 border-mural-green rounded-3xl w-full max-w-lg max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-[#f3f4f6]">
        {/* Header Modal */}
        <div className="bg-mural-dark px-6 py-4 flex items-center justify-between border-b border-mural-green/50">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-6 h-6 text-emerald-400" aria-hidden="true" />
            <h3 id="cart-modal-title" className="text-xl font-extrabold text-white tracking-wide">
              Tu Pedido Barishana
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar modal"
            className="text-gray-300 hover:text-white transition p-1 rounded-md hover:bg-black/20 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contenido del Modal */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-4">
          {lastOrderCreated ? (
            <div className="space-y-4">
              <div className="bg-emerald-950/70 border border-emerald-500/50 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-emerald-300 text-sm">
                    Orden generada y registrada en Contabilidad
                  </p>
                  <p className="font-mono text-xs text-psy-yellow tracking-wider">
                    {lastOrderCreated.serial}
                  </p>
                  <p className="text-xs text-gray-300">
                    Se ha abierto WhatsApp para enviar tu orden a barra y cocina. También puedes copiar el texto a continuación.
                  </p>
                </div>
              </div>

              <div className="bg-black/50 border border-gray-700 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Mensaje generado:</p>
                <pre className="text-xs font-mono text-gray-200 whitespace-pre-wrap leading-relaxed">
                  {lastOrderCreated.message}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <a
                  href={lastOrderCreated.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  Abrir WhatsApp nuevamente
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="px-4 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-semibold text-sm flex items-center justify-center gap-2 border border-gray-600 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar texto
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : cartCalculated.length === 0 ? (
            <div className="text-center text-gray-400 py-12 space-y-3">
              <ShoppingBag className="w-10 h-10 text-gray-500 mx-auto" />
              <p className="text-base font-semibold text-gray-300">Tu pedido está vacío</p>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Explora la Carta Food o Carta Bar y agrega desayunos, minipizzas, cafés o cócteles.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-2.5">
                {cartCalculated.map((entry) => (
                  <div
                    key={entry.product.id}
                    className="flex items-center justify-between bg-black/40 p-3.5 rounded-xl border border-mural-green/30 gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-white text-sm truncate">{entry.product.name}</div>
                      <div className="text-xs text-psy-yellow font-mono">
                        S/ {Number(entry.product.price).toFixed(2)} c/u
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => changeCartQty(entry.product.id, -1)}
                        className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-red-700 text-white font-bold flex items-center justify-center cursor-pointer transition"
                        aria-label={`Disminuir ${entry.product.name}`}
                      >
                        {entry.quantity === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                      </button>
                      <span className="font-bold text-white text-sm w-5 text-center tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeCartQty(entry.product.id, 1)}
                        className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-emerald-600 text-white font-bold flex items-center justify-center cursor-pointer transition"
                        aria-label={`Aumentar ${entry.product.name}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-mono font-semibold text-gray-300 ml-2 w-16 text-right tabular-nums">
                        S/ {entry.subtotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mesa / Barra y Notas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label htmlFor="cart-table-select" className="block text-xs font-semibold text-gray-300 mb-1">
                    Ubicación en sala:
                  </label>
                  <select
                    id="cart-table-select"
                    value={table}
                    onChange={(e) => setTable(e.target.value)}
                    className="w-full bg-black/60 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-mural-green"
                  >
                    <option value="Mesa 1">Mesa 1</option>
                    <option value="Mesa 2">Mesa 2</option>
                    <option value="Mesa 3">Mesa 3</option>
                    <option value="Mesa 4">Mesa 4</option>
                    <option value="Mesa 5">Mesa 5</option>
                    <option value="Barra 1">Barra 1</option>
                    <option value="Barra 2">Barra 2</option>
                    <option value="Para Llevar">Para Llevar</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cart-notes-input" className="block text-xs font-semibold text-gray-300 mb-1">
                    Indicación especial:
                  </label>
                  <input
                    id="cart-notes-input"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Poco hielo, sin ají..."
                    className="w-full bg-black/60 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-mural-green"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Modal con Total y Botón */}
        {cartCalculated.length > 0 && !lastOrderCreated && (
          <div className="bg-black/50 p-6 border-t border-mural-green/30 space-y-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span className="text-gray-300">Total a Pagar:</span>
              <span id="cart-total-price" className="text-psy-yellow text-2xl font-mono">
                S/ {cartTotal.toFixed(2)}
              </span>
            </div>

            {/* Confirmación de pago para contabilidad */}
            <div className="bg-gray-900/80 p-3 rounded-xl border border-gray-700 text-xs text-gray-300">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmPaidCheckbox}
                  onChange={(e) => setConfirmPaidCheckbox(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-emerald-500 rounded"
                />
                <span className="leading-tight">
                  Declaro que el pago se realizará/confirmará en barra (Yape / Plin / Efectivo / Tarjeta) para registro en contabilidad.
                </span>
              </label>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearCart}
                className="px-3 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold transition cursor-pointer"
              >
                Vaciar
              </button>
              <button
                type="button"
                onClick={handleSendOrder}
                className="flex-1 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-lg transition transform active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Pedir por WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
