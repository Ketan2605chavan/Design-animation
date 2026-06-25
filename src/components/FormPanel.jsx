import { AnimatePresence, motion } from 'framer-motion'
import StepperHeader from './StepperHeader'
import BottomNav from './BottomNav'
import PersonalDetailsStep from './steps/PersonalDetailsStep'
import BusinessDetailsStep from './steps/BusinessDetailsStep'
import KYCDocumentsStep from './steps/KYCDocumentsStep'
import AdditionalDocsStep from './steps/AdditionalDocsStep'
import LiveSelfieStep from './steps/LiveSelfieStep'
import UnderReviewStep from './steps/UnderReviewStep'
import { STEPS } from './steps'

const STEP_CONTENT = {
  1: PersonalDetailsStep,
  2: BusinessDetailsStep,
  3: KYCDocumentsStep,
  4: AdditionalDocsStep,
  5: LiveSelfieStep,
  6: UnderReviewStep,
}

function FormPanel({ currentStep, onNext, onPrev, onRestart }) {
  const StepContent = STEP_CONTENT[currentStep] ?? PersonalDetailsStep
  const isLastStep = currentStep === STEPS.length

  return (
    <div className="relative flex-1 min-h-0 flex flex-col bg-white">
      <StepperHeader currentStep={currentStep} />

      <div className="flex-1 min-h-0 overflow-y-auto px-5 md:px-8 lg:px-12 pt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <StepContent onRestart={onRestart} />
          </motion.div>
        </AnimatePresence>
      </div>

      {!isLastStep && <BottomNav currentStep={currentStep} onPrev={onPrev} onNext={onNext} />}
    </div>
  )
}

export default FormPanel
