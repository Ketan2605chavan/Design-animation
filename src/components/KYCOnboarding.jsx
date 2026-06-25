import { useRef, useState } from 'react'
import BrandPanel from './BrandPanel'
import FormPanel from './FormPanel'
import WipeTransition from './WipeTransition'
import { STEPS } from './steps'

function KYCOnboarding() {
  const [currentStep, setCurrentStep] = useState(1)
  const [phase, setPhase] = useState('idle') // 'idle' | 'cover' | 'reveal'
  const [coverSide, setCoverSide] = useState(STEPS[0].brandSide)
  const [revealSide, setRevealSide] = useState(STEPS[0].brandSide)
  const [wipeRadius, setWipeRadius] = useState(STEPS[0].curveRadius)
  const pendingStep = useRef(currentStep)

  const goToStep = (next) => {
    if (next === currentStep) return
    pendingStep.current = next
    const leavingStep = STEPS[currentStep - 1]
    const enteringStep = STEPS[next - 1]
    setCoverSide(leavingStep.brandSide)
    setRevealSide(enteringStep.brandSide)
    setWipeRadius(leavingStep.curveRadius)
    setPhase('cover')
  }

  const handleCoverDone = () => {
    setCurrentStep(pendingStep.current)
    setPhase('reveal')
  }

  const handleRevealDone = () => {
    setPhase('idle')
  }

  const stepConfig = STEPS[currentStep - 1]

  return (
    <div className="relative flex flex-col md:flex-row h-screen w-full bg-white overflow-hidden">
      <BrandPanel
        currentStep={currentStep}
        side={stepConfig.brandSide}
        curveRadius={stepConfig.curveRadius}
        showBlueBlob={stepConfig.showBlueBlob}
      />
      <FormPanel
        currentStep={currentStep}
        onNext={() => goToStep(Math.min(STEPS.length, currentStep + 1))}
        onPrev={() => goToStep(Math.max(1, currentStep - 1))}
        onRestart={() => goToStep(1)}
      />
      <WipeTransition
        phase={phase}
        coverSide={coverSide}
        revealSide={revealSide}
        curveRadius={wipeRadius}
        onCoverDone={handleCoverDone}
        onRevealDone={handleRevealDone}
      />
    </div>
  )
}

export default KYCOnboarding
