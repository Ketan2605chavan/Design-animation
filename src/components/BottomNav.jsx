import { motion } from 'framer-motion'

const DOT_COUNT = 5

function BottomNav({ currentStep, onPrev, onNext }) {
  const activeSlot = Math.min(currentStep, DOT_COUNT) - 1

  return (
    <div className="flex items-center justify-between px-5 md:px-8 lg:px-12 py-3 mt-auto flex-shrink-0">
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onPrev}
        disabled={currentStep === 1}
        className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 md:px-4 py-2 text-sm text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span aria-hidden="true">←</span> Previous
      </motion.button>

      <div className="hidden sm:flex items-center gap-1.5">
        {Array.from({ length: DOT_COUNT }).map((_, i) => (
          <motion.span
            key={i}
            layout
            transition={{ duration: 0.25 }}
            className={`h-2 rounded-full ${
              i === activeSlot
                ? 'w-6 bg-[#25A244]'
                : i < activeSlot
                  ? 'w-2 bg-[#25A244]'
                  : 'w-2 bg-gray-200'
            }`}
          />
        ))}
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        className="flex items-center gap-1.5 bg-[#25A244] text-white rounded-lg px-3 md:px-4 py-2 text-sm font-medium shadow-sm hover:bg-[#1f8a39] transition-colors"
      >
        Continue <span aria-hidden="true">→</span>
      </motion.button>
    </div>
  )
}

export default BottomNav
