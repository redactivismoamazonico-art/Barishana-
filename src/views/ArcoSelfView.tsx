import React, { useState } from 'react';
import {
  Scale,
  Eye,
  FilePenLine,
  Trash2,
  Ban,
  ShieldCheck,
  QrCode,
  MessageCircle,
  Copy,
  Check,
  Send,
} from 'lucide-react';
import { VENUE_INFO } from '../data/defaultData';
import { useBarishana } from '../context/BarishanaContext';

export const ArcoSelfView: React.FC = () => {
  const { showToast } = useBarishana();
  const [selectedRight, setSelectedRight] = useState<'Acceso' | 'Rectificación' | 'Cancelación' | 'Oposición'>('Acceso');
  const [fullName, setFullName] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [requestDetails, setRequestDetails] = useState('');
  const [copied, setCopied] = useState(false);

  const getArcoWhatsAppMessage = () => {
    return [
      'SOLICITUD ARCO — LEY N° 29733 (REPÚBLICA DEL PERÚ)',
      `Derecho Solicitado: ${selectedRight}`,
      `Titular: ${fullName.trim() || '[Nombre completo]'}`,
      `DNI / Doc: ${documentId.trim() || '[DNI/CE]'}`,
      `Detalle: ${requestDetails.trim() || '[Motivo o consulta]'}`,
      `Establecimiento: Barishana (${VENUE_INFO.shortAddress})`,
    ].join('\n');
  };

  const handleSendArco = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !requestDetails.trim()) {
      showToast('Por favor completa tu nombre y el detalle de la solicitud');
      return;
    }
    const message = getArcoWhatsAppMessage();
    const url = `https://wa.me/${VENUE_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    showToast('Abriendo WhatsApp para remitir tu solicitud ARCO oficial');
  };

  const handleCopyArco = async () => {
    const message = getArcoWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      showToast('Solicitud copiada al portapapeles');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="view-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="bg-gray-900/90 border border-mural-green/40 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8">
        {/* Cabecera */}
        <div className="flex items-center gap-3 pb-6 border-b border-gray-800">
          <div className="w-12 h-12 rounded-2xl bg-mural-green/20 border border-mural-green/40 flex items-center justify-center text-psy-yellow shrink-0">
            <Scale className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold text-psy-yellow uppercase tracking-widest block">
              Marco Legal · República del Perú
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Derechos ARCO &amp; Política Self
            </h1>
          </div>
        </div>

        {/* Sección 1: Ley N° 29733 */}
        <div className="bg-black/50 p-6 rounded-2xl border border-gray-700 space-y-3">
          <h2 className="text-lg font-bold text-psy-yellow flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Protección de Datos Personales (Ley N° 29733 - Perú)</span>
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed text-pretty">
            En <strong>Barishana</strong> ({VENUE_INFO.address}), respetamos tu privacidad. Los datos proporcionados a través de nuestra plataforma de pedidos QR y WhatsApp Business (+51 935 035 867) son utilizados exclusivamente para la gestión de tus pedidos en mesa, consultas de galería y el registro contable interno.
          </p>
        </div>

        {/* Las 4 Tarjetas ARCO */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-mural-dark/30 p-5 rounded-2xl border border-mural-green/30 space-y-1.5">
            <h3 className="font-bold text-green-300 text-sm flex items-center gap-2">
              <Eye className="w-4 h-4 text-green-400" />
              <span>A — Acceso</span>
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Derecho a conocer qué datos personales tuyos tenemos registrados en nuestro historial de pedidos y consumos en sala.
            </p>
          </div>

          <div className="bg-mural-dark/30 p-5 rounded-2xl border border-mural-green/30 space-y-1.5">
            <h3 className="font-bold text-green-300 text-sm flex items-center gap-2">
              <FilePenLine className="w-4 h-4 text-green-400" />
              <span>R — Rectificación</span>
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Derecho a corregir tus datos si son inexactos o han cambiado (nombre, teléfono o comprobante de pago).
            </p>
          </div>

          <div className="bg-mural-dark/30 p-5 rounded-2xl border border-mural-green/30 space-y-1.5">
            <h3 className="font-bold text-green-300 text-sm flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-red-400" />
              <span>C — Cancelación</span>
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Derecho a solicitar la eliminación de tu información cuando ya no sea necesaria para fines tributarios o de servicio.
            </p>
          </div>

          <div className="bg-mural-dark/30 p-5 rounded-2xl border border-mural-green/30 space-y-1.5">
            <h3 className="font-bold text-green-300 text-sm flex items-center gap-2">
              <Ban className="w-4 h-4 text-psy-yellow" />
              <span>O — Oposición</span>
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Derecho a oponerte al uso de tus datos para fines promocionales o informativos no esenciales para tu visita al local.
            </p>
          </div>
        </div>

        {/* Sección 2: Cláusula SELF */}
        <div className="bg-frog-dark/45 p-6 rounded-2xl border border-frog-purple/60 space-y-3">
          <h2 className="text-lg font-bold text-purple-300 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-psy-yellow" />
            <span>Cláusula &quot;SELF&quot; (Autogestión del Cliente)</span>
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed text-pretty">
            Barishana opera bajo un modelo de <strong>Autogestión (Self-Service Digital)</strong>: el cliente es responsable de verificar los productos seleccionados en su carrito, confirmar el precio total antes de remitir el mensaje por WhatsApp, y declarar el estado de pago para la validación contable en barra. Cualquier solicitud sobre derechos ARCO puede enviarse directamente a nuestro WhatsApp oficial <strong>+51 935 035 867</strong> con el asunto <em>&quot;SOLICITUD ARCO&quot;</em>.
          </p>
        </div>

        {/* Formulario Interactivo para Generar Solicitud ARCO */}
        <div className="bg-black/40 p-6 rounded-2xl border border-gray-700 space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-psy-yellow" />
            <span>Formulario Digital de Solicitud ARCO</span>
          </h2>

          <form onSubmit={handleSendArco} className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['Acceso', 'Rectificación', 'Cancelación', 'Oposición'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedRight(opt)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    selectedRight === opt
                      ? 'bg-mural-green border-psy-yellow text-white shadow-sm'
                      : 'bg-gray-800/80 border-gray-700 text-gray-400 hover:text-white'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="arco-name" className="block text-xs font-semibold text-gray-300 mb-1">
                  Nombre completo *
                </label>
                <input
                  id="arco-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej. Juan Pérez Ramos"
                  className="w-full bg-black/60 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-psy-yellow"
                />
              </div>

              <div>
                <label htmlFor="arco-doc" className="block text-xs font-semibold text-gray-300 mb-1">
                  DNI / Carnet de Extranjería
                </label>
                <input
                  id="arco-doc"
                  type="text"
                  value={documentId}
                  onChange={(e) => setDocumentId(e.target.value)}
                  placeholder="Ej. 45678912"
                  className="w-full bg-black/60 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-psy-yellow font-mono"
                />
              </div>
            </div>

            <div>
              <label htmlFor="arco-details" className="block text-xs font-semibold text-gray-300 mb-1">
                Detalle específico de la solicitud *
              </label>
              <textarea
                id="arco-details"
                rows={3}
                value={requestDetails}
                onChange={(e) => setRequestDetails(e.target.value)}
                placeholder="Indica qué información deseas consultar, modificar o eliminar de nuestros registros..."
                className="w-full bg-black/60 border border-gray-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-psy-yellow resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Remitir Solicitud a WhatsApp Oficial</span>
              </button>

              <button
                type="button"
                onClick={handleCopyArco}
                className="px-4 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-600 text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Texto copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar texto de solicitud</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
