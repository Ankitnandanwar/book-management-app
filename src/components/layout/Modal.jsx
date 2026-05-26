import { useEffect } from "react";
import { X } from "lucide-react";

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
}) => {

  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [onClose]);

  // Prevent scroll when modal opens
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // Hide modal if closed
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50
        px-4
        backdrop-blur-sm
      "
      onClick={onClose}
    >

      {/* Modal Container */}
      <div
        className="
          relative
          w-full max-w-2xl
          rounded-2xl
          bg-white
          shadow-2xl
          animate-in fade-in zoom-in-95
        "
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div
          className="
            flex items-center justify-between
            border-b border-gray-200
            px-6 py-4
          "
        >

          <h2
            className="
              text-xl font-semibold
              text-gray-900
            "
          >
            {title}
          </h2>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="
              rounded-lg
              p-2
              text-gray-500
              transition-all
              hover:bg-gray-100
              hover:text-gray-700
            "
          >
            <X size={20} />
          </button>

        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto p-6">
          {children}
        </div>

      </div>

    </div>
  );
};

export default Modal;