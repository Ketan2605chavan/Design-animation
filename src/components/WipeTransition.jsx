import { motion } from 'framer-motion'

// Full-screen green wipe, in two phases:
//  1. "cover" — grows from the side the leaving step's panel is already on,
//     until it fills the screen (reads as that panel expanding).
//  2. "reveal" — shrinks back down to nothing, anchored on the side the
//     INCOMING step's panel lives on, so it merges cleanly into the next
//     panel instead of receding toward the old (now-wrong) side.
function WipeTransition({ phase, coverSide, revealSide, curveRadius = 80, onCoverDone, onRevealDone }) {
  const anchorSide = phase === 'reveal' ? revealSide : coverSide
  const isLeft = anchorSide === 'left'
  const width = phase === 'cover' ? '100%' : '0%'

  return (
    <motion.div
      className="fixed top-0 bottom-0 z-50 bg-[#25A244] pointer-events-none"
      style={{
        left: isLeft ? 0 : 'auto',
        right: isLeft ? 'auto' : 0,
        borderTopRightRadius: isLeft ? curveRadius : 0,
        borderBottomRightRadius: isLeft ? curveRadius : 0,
        borderTopLeftRadius: isLeft ? 0 : curveRadius,
        borderBottomLeftRadius: isLeft ? 0 : curveRadius,
      }}
      initial={false}
      animate={{ width }}
      transition={{ duration: 0.95, ease: 'easeInOut' }}
      onAnimationComplete={() => {
        if (phase === 'cover') onCoverDone()
        if (phase === 'reveal') onRevealDone()
      }}
    />
  )
}

export default WipeTransition
