import { motion } from 'framer-motion'

const SUBMITTED = [
  'Personal Details',
  'Business Details',
  'KYC Documents',
  'Additional Documents',
  'Live Selfie',
]

function ClockIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#D97706" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckBadge() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 flex-shrink-0" fill="#25A244">
      <circle cx="8" cy="8" r="8" />
      <path
        d="M4.5 8.5L7 11L11.5 5.5"
        stroke="white"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="white" strokeWidth="1.8">
      <path d="M4 11.5L12 4l8 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 10v9h12v-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SupportIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path
        d="M12 19c-3.9 0-7-2.7-7-7v-1a7 7 0 1 1 14 0v1c0 1.1-.9 2-2 2h-1v-3h3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 13v2a2 2 0 0 0 2 2h1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function UnderReviewStep({ onRestart }) {
  return (
    <div className="max-w-md mx-auto text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-3"
      >
        <ClockIcon className="w-5 h-5" />
      </motion.div>

      <p className="text-[#25A244] text-xs font-semibold tracking-wider uppercase mb-1.5">
        Step 6 of 6
      </p>
      <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Under Review</h1>
      <p className="text-sm text-gray-500 mb-3">
        Your application is submitted. Our compliance team will review your documents and notify
        you within 2-3 business days.
      </p>

      <span className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-xs font-medium px-3.5 py-1.5 rounded-full mb-4">
        <ClockIcon className="w-3.5 h-3.5" />
        Estimated review: 2-3 business days
      </span>

      <div className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-left mb-4">
        <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Submitted
        </p>
        <ul className="space-y-1.5">
          {SUBMITTED.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
              <CheckBadge />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-gray-100 pt-3 mb-3">
        <p className="text-xs text-gray-400 mb-1.5">Have questions? Contact our support team</p>
        <a
          href="mailto:support@tradeclover.app"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#25A244] hover:underline"
        >
          <SupportIcon /> Contact Support
        </a>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-2 bg-[#25A244] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:bg-[#1f8a39] transition-colors"
      >
        <HomeIcon /> Back to home
      </motion.button>
    </div>
  )
}

export default UnderReviewStep
