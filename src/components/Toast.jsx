import { useEffect } from "react";
import { CircleCheck, X } from "lucide-react";

function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3">
      <CircleCheck size={22} className="text-green-500" />
      <p className="text-sm font-medium">{message}</p>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
        <X size={16} />
      </button>
    </div>
  );
}

export default Toast;
