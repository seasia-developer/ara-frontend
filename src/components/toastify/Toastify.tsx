import toast from 'react-hot-toast';

export const getToast = (message: any, type: 'error' | 'success') => {
  
  switch (type) {
    case 'success':
      toast.success(message, { id: "unique-toast" });
      break;
    case 'error':
      toast.error(message, { id: "unique-toast" });
      break;

    default:
      toast.custom((t: any) => (
        <div
          className={`bg-white shadow-md p-4 rounded flex items-center justify-between border border-gray-300 ${t.visible ? "animate-fadeIn" : "animate-fadeOut"
            }`}
        >
          <span>This is a custom toast</span>
          <button
            onClick={() => toast.remove()}
            className="ml-4 text-red-500 font-bold"
          >
            ✖
          </button>
        </div>
      ));
  }
};
