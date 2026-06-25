import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import QRCode from 'react-qr-code'

const HOW_IT_WORKS = [
  'Open your phone camera',
  'Point it at the QR code',
  'Follow instructions on your phone',
  'Return here — done automatically',
]

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" strokeLinecap="round" />
    </svg>
  )
}

function CameraIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7l1.5-3h5L16 7" />
      <circle cx="12" cy="13.5" r="3.2" />
    </svg>
  )
}

function ScanFrame({ children }) {
  return (
    <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
      {[
        'top-0 left-0 border-t-2 border-l-2 rounded-tl-md',
        'top-0 right-0 border-t-2 border-r-2 rounded-tr-md',
        'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-md',
        'bottom-0 right-0 border-b-2 border-r-2 rounded-br-md',
      ].map((cls) => (
        <span key={cls} className={`absolute w-6 h-6 border-[#25A244] ${cls}`} />
      ))}
      {children}
    </div>
  )
}

function LiveSelfieStep() {
  const [mode, setMode] = useState('qr')
  const [scanned, setScanned] = useState(false)

  return (
    <div>
      <p className="text-[#25A244] text-xs font-semibold tracking-wider uppercase mb-1.5">
        Step 5 of 6
      </p>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Live Selfie</h1>
      <p className="text-sm text-gray-500 mb-3 max-w-md">
        Verify your identity using your device camera or scan the QR code with your phone.
      </p>

      <div className="inline-flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-full p-1 mb-3">
        <button
          type="button"
          onClick={() => setMode('qr')}
          className={`flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-full transition-colors ${
            mode === 'qr'
              ? 'bg-white border border-gray-200 text-gray-800 shadow-sm'
              : 'text-gray-400'
          }`}
        >
          <PhoneIcon /> Scan QR Code
        </button>
        <button
          type="button"
          onClick={() => setMode('camera')}
          className={`flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-full transition-colors ${
            mode === 'camera'
              ? 'bg-white border border-gray-200 text-gray-800 shadow-sm'
              : 'text-gray-400'
          }`}
        >
          <CameraIcon /> Use Camera
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'qr' ? (
          <motion.div
            key="qr"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="max-w-xl"
          >
            <ScanFrame>
              <div className="bg-white p-1 rounded">
                <QRCode value="https://tradeclover.app/verify/demo" size={76} />
              </div>
            </ScanFrame>

            <p className="text-center text-sm font-semibold text-gray-800 mt-2">
              Scan with your phone
            </p>
            <p className="text-center text-xs text-gray-400 mt-1 max-w-xs mx-auto">
              Open your camera app and point it at the QR code to begin selfie verification
            </p>

            <div className="flex items-center justify-center gap-2 mt-2">
              {scanned ? (
                <span className="text-xs font-medium text-[#25A244]">Scan successful ✓</span>
              ) : (
                <>
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-gray-400"
                      />
                    ))}
                  </span>
                  <span className="text-xs text-gray-400">Waiting for scan...</span>
                </>
              )}
            </div>

            {!scanned && (
              <button
                type="button"
                onClick={() => setScanned(true)}
                className="block mx-auto text-xs font-medium text-[#25A244] underline mt-2"
              >
                Simulate scan (demo)
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="camera"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="max-w-xl"
          >
            <div className="w-24 h-24 mx-auto rounded-xl bg-gray-50 border border-gray-200 flex flex-col items-center justify-center text-gray-400">
              <CameraIcon className="w-5 h-5" />
              <span className="text-[10px] mt-1">Camera preview</span>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2 max-w-xs mx-auto">
              Allow camera access to capture your live selfie directly in the browser.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-2 mt-3 max-w-xl">
        <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-1">
          How it works
        </p>
        <ol className="space-y-0.5">
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step} className="flex items-center gap-2 text-xs text-gray-600">
              <span className="w-4 h-4 rounded-full bg-[#25A244]/10 text-[#25A244] text-[10px] font-semibold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default LiveSelfieStep
