import { motion, AnimatePresence } from 'framer-motion';
import vnvLogo from '@/assets/vnv-logo.png';

interface LoadingScreenProps {
  isLoading: boolean;
}

const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background noise-overlay"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Radial glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="h-96 w-96 rounded-full bg-primary/10 blur-[120px]"
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <motion.img
              src={vnvLogo}
              alt="VNV Car Care"
              className="h-40 w-auto md:h-56"
              animate={{
                filter: [
                  'drop-shadow(0 0 20px hsla(0,100%,50%,0.2))',
                  'drop-shadow(0 0 50px hsla(0,100%,50%,0.6))',
                  'drop-shadow(0 0 20px hsla(0,100%,50%,0.2))',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            Car Care
          </motion.p>

          <motion.div
            className="mt-8 flex gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="h-1 w-10 rounded-full bg-primary"
                animate={{ opacity: [0.2, 1, 0.2], scaleX: [0.6, 1, 0.6] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
