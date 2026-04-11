import { createContext, useContext, useMemo, useState } from "react";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const value = useMemo(
    () => ({
      showToast,
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3">
        {toasts.map((toast) => {
          const typeClass =
            toast.type === "success"
              ? "bg-green-500/90 border-green-300/30"
              : toast.type === "error"
              ? "bg-red-500/90 border-red-300/30"
              : "bg-blue-500/90 border-blue-300/30";

          return (
            <div
              key={toast.id}
              className={`min-w-[260px] max-w-[360px] px-4 py-3 rounded-2xl border text-white shadow-xl backdrop-blur-md ${typeClass}`}
            >
              {toast.message}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export default ToastContext;