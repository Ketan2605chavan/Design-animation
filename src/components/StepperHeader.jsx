import { Fragment } from 'react'
import { motion } from 'framer-motion'
import CheckIcon from './CheckIcon'
import { STEPS } from './steps'

function StepperHeader({ currentStep }) {
  const stepIndex = currentStep - 1

  return (
    <div className="px-5 md:px-8 lg:px-12 pt-4 flex-shrink-0">
      {/* Compact progress bar — mobile only */}
      <div className="md:hidden mb-1">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-gray-700">
            Step {currentStep} of {STEPS.length}
          </span>
          <span className="text-xs font-medium text-[#25A244]">{STEPS[stepIndex].label}</span>
        </div>
        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <motion.div
            animate={{ width: `${(currentStep / STEPS.length) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-[#25A244] rounded-full"
          />
        </div>
      </div>

      {/* Full 6-icon stepper — tablet and up */}
      <div className="hidden md:block">
        <div className="flex items-center">
          {STEPS.map((step, i) => (
            <Fragment key={step.id}>
              <motion.div
                animate={{ backgroundColor: i <= stepIndex ? '#25A244' : '#E5E7EB' }}
                transition={{ duration: 0.3 }}
                className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
              >
                {i < stepIndex && <CheckIcon />}
              </motion.div>
              {i < STEPS.length - 1 && (
                <motion.div
                  animate={{ backgroundColor: i < stepIndex ? '#25A244' : '#E5E7EB' }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 h-px mx-1"
                />
              )}
            </Fragment>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {STEPS.map((step, i) => (
            <span
              key={step.id}
              className={`text-[11px] whitespace-nowrap ${
                i === stepIndex ? 'text-[#25A244] font-medium' : 'text-gray-400'
              }`}
            >
              {step.label}
            </span>
          ))}
        </div>
      </div>

      <div className="h-px bg-gray-100 mt-3" />
    </div>
  )
}

export default StepperHeader
