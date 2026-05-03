import { X } from "lucide-react";

export default function Modal({ show, onClose }) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 backdrop-blur-md bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* Modal Box */}
      <div
        className="bg-[#0f172a] rounded-xl max-w-3xl w-full relative shadow-2xl overflow-hidden animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white text-2xl z-10 hover:scale-110 transition"
        >
          <X size={26} />
        </button>

        {/* Image Section */}
        <div className="relative overflow-hidden">
          <img
            src={show.image?.original}
            alt={show.name}
            className="w-full h-[400px] object-cover object-top"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="p-6 text-white">
          {/* Title */}
          <h2 className="text-2xl font-bold mb-2">{show.name}</h2>

          {/* Summary */}
          <div
            className="text-gray-300 text-sm mb-4 max-h-[150px] overflow-y-auto leading-relaxed"
            dangerouslySetInnerHTML={{ __html: show.summary }}
          ></div>

          {/* Button */}
          <a
            href={show.officialSite || show.url}
            target="_blank"
            rel="noreferrer"
            className="bg-red-600 px-6 py-2 rounded hover:bg-red-700 transition inline-block"
          >
            ▶ Watch Now
          </a>
        </div>
      </div>
    </div>
  );
}