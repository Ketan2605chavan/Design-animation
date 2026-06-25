import { motion } from 'framer-motion'
import CloverLogo from './CloverLogo'
import CheckIcon from './CheckIcon'
import { STEPS } from './steps'

function BrandPanel({ currentStep, side = 'left', curveRadius = 80, showBlueBlob = false }) {
  const isLeft = side === 'left'

  return (
    <>
      {/* Compact mobile header — replaces the side panel on small screens */}
      <div className="flex md:hidden items-center gap-2.5 bg-[#25A244] px-5 py-3 flex-shrink-0">
        <CloverLogo className="w-8 h-8" />
        <span className="text-white text-base font-semibold">TradeClover</span>
      </div>

      {/* Full panel — desktop and up */}
      <div
        className={`relative hidden md:flex w-[40%] h-full flex-shrink-0 overflow-hidden justify-center ${
          isLeft ? '' : 'order-2'
        }`}
      >
        {showBlueBlob && (
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#2563eb] rounded-tr-full z-0" />
        )}

        <div
          className="absolute inset-0 bg-[#25A244] z-10"
          style={{
            borderTopRightRadius: isLeft ? curveRadius : 0,
            borderBottomRightRadius: isLeft ? curveRadius : 0,
            borderTopLeftRadius: isLeft ? 0 : curveRadius,
            borderBottomLeftRadius: isLeft ? 0 : curveRadius,
            WebkitMaskImage: showBlueBlob
              ? 'radial-gradient(circle 64px at 0% 100%, transparent 63px, black 64px)'
              : undefined,
            maskImage: showBlueBlob
              ? 'radial-gradient(circle 64px at 0% 100%, transparent 63px, black 64px)'
              : undefined,
          }}
        />

        <motion.div
          key={side}
          initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative z-20 flex flex-col justify-center px-12 lg:px-16 text-left"
        >
          <div className="flex items-center gap-3 mb-14">
            <CloverLogo className="w-10 h-10" />
            <span className="text-white text-2xl font-semibold">TradeClover</span>
          </div>

          <h1 className="text-white text-[28px] font-bold mb-3">Hello, Welcome!</h1>
          <p className="text-white/80 text-[13px] leading-snug mb-6 max-w-[230px]">
            Complete identity verification to unlock full platform access.
          </p>

          <div className="flex items-center gap-1.5 mb-10">
            <span className="w-6 h-2 rounded-full bg-white" />
            {[...Array(4)].map((_, i) => (
              <span key={i} className="w-2 h-2 rounded-full bg-white/40" />
            ))}
          </div>

          <ul className="space-y-5">
            {STEPS.map((step) => {
              const done = step.id < currentStep
              const active = step.id === currentStep
              return (
                <li
                  key={step.id}
                  className={`flex items-center gap-3 transition-colors ${
                    done || active ? 'text-white' : 'text-white/50'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full border flex items-center justify-center text-[11px] flex-shrink-0 ${
                      done || active ? 'border-white' : 'border-white/40'
                    }`}
                  >
                    {done ? <CheckIcon /> : step.id}
                  </span>
                  <span className={`text-[15px] ${active ? 'font-semibold' : ''}`}>
                    {step.title}
                  </span>
                </li>
              )
            })}
          </ul>
        </motion.div>
      </div>
    </>
  )
}

export default BrandPanel
