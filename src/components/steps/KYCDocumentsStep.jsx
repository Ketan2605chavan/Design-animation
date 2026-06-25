import { useState } from 'react'
import { motion } from 'framer-motion'
import ListCard from '../ListCard'

const DOCUMENTS = [
  { id: 1, title: 'GSTIN Certificate', subtitle: 'GST registration certificate' },
  { id: 2, title: 'PAN Card', subtitle: 'Permanent Account Number card' },
  { id: 3, title: 'CIN Certificate', subtitle: 'Corporate Identity Number' },
  {
    id: 4,
    title: 'Company Registration Proof',
    subtitle: 'Certificate issued by Registrar of Companies',
  },
  { id: 5, title: 'Aadhaar Card', subtitle: '12-digit Aadhaar number with card copy' },
]

const DONE_COUNT = 2

function RequiredBadge() {
  return (
    <span className="text-[10px] font-semibold text-red-500 bg-red-50 px-1.5 py-0.5 rounded">
      Required
    </span>
  )
}

function NumberCircle({ children }) {
  return (
    <span className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-xs font-medium flex items-center justify-center flex-shrink-0">
      {children}
    </span>
  )
}

function WarningIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 flex-shrink-0 mt-0.5"
      fill="none"
      stroke="#D97706"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" strokeLinecap="round" />
      <circle cx="12" cy="16" r="0.6" fill="#D97706" stroke="none" />
    </svg>
  )
}

function KYCDocumentsStep() {
  const [openId, setOpenId] = useState(null)
  const total = DOCUMENTS.length

  return (
    <div>
      <div className="h-1.5 rounded-full bg-gray-100 max-w-xl mb-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(DONE_COUNT / total) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-[#25A244] rounded-full"
        />
      </div>

      <div className="flex items-center justify-between max-w-xl pb-2 border-b border-gray-100 mb-3">
        <span className="flex items-center gap-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          Required Documents
        </span>
        <span className="text-xs text-gray-400">
          {DONE_COUNT}/{total} required done
        </span>
      </div>

      <div className="space-y-1.5 max-w-xl">
        {DOCUMENTS.map((doc) => {
          const open = openId === doc.id
          return (
            <ListCard
              key={doc.id}
              open={open}
              onClick={() => setOpenId(open ? null : doc.id)}
              leading={<NumberCircle>{doc.id}</NumberCircle>}
              title={doc.title}
              badge={<RequiredBadge />}
              subtitle={doc.subtitle}
            />
          )
        })}
      </div>

      <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg px-4 py-2.5 mt-3 max-w-xl">
        <WarningIcon />
        <p className="text-xs text-amber-700">
          Documents must be clear and legible. Blurred or incomplete files may delay your
          verification.
        </p>
      </div>
    </div>
  )
}

export default KYCDocumentsStep
