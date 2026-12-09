import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ToastNotification = () => {
  const { toast } = useCart();

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl bg-charcoal text-warm-white shadow-lg border border-sage-700/40 text-sm font-medium"
          >
            {toast.type === 'info' ? (
              <Info className="w-4 h-4 text-terracotta-500 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-sage-200 shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ToastNotification;
