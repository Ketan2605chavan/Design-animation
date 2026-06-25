import { useState } from 'react'
import { motion } from 'framer-motion'
import ListCard from '../ListCard'

const CHOOSE_DOCS = [
  { id: 1, title: 'Partnership Deed', subtitle: 'Applicable for partnership or LLP firms' },
  {
    id: 2,
    title: 'Business Address Proof',
    subtitle: 'Any official document confirming your address',
  },
  {
    id: 3,
    title: 'Certificate of Incorporation',
    subtitle: 'Issued at the time of company formation',
  },
  { id: 4, title: 'Rent Agreement', subtitle: 'Registered rent/lease agreement for premises' },
  { id: 5, title: 'Property Tax Receipt', subtitle: 'Latest property tax payment receipt' },
]

const OPTIONAL_DOCS = [
  {
    id: 1,
    title: 'Trade Licence',
    subtitle: 'Municipal trade licence issued by local authority',
  },
]

const REQUIRED_DONE = 1
const REQUIRED_TOTAL = 8
const CHOOSE_DONE = 1
const CHOOSE_NEEDED = 2
const OPTIONAL_DONE = 0
const OPTIONAL_TOTAL = 3

function NumberCircle({ children }) {
  return (
    <span className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-xs font-medium flex items-center justify-center flex-shrink-0">
      {children}
    </span>
  )
}

function CountTag({ children, tone = 'red' }) {
  const tones = {
    red: 'bg-red-50 text-red-500',
    amber: 'bg-amber-50 text-amber-600',
  }
  return (
    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${tones[tone]}`}>
      {children}
    </span>
  )
}

function SectionHeader({ dotColor, label, badge }) {
  return (
    <div className="flex items-center justify-between max-w-xl pb-1.5 border-b border-gray-100 mb-2">
      <span className="flex items-center gap-2 text-xs font-semibold text-gray-700 uppercase tracking-wide">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
        {label}
      </span>
      {badge}
    </div>
  )
}

function AdditionalDocsStep() {
  const [openId, setOpenId] = useState(null)

  return (
    <div>
      <div className="flex justify-end max-w-xl mb-1">
        <span className="text-[#25A244] text-xs font-semibold">
          {REQUIRED_DONE}/{REQUIRED_TOTAL} required done
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-gray-100 max-w-xl mb-2.5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(REQUIRED_DONE / REQUIRED_TOTAL) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-[#25A244] rounded-full"
        />
      </div>

      <SectionHeader
        dotColor="bg-red-500"
        label="Choose Any 2 Documents"
        badge={
          <CountTag tone="red">
            {CHOOSE_DONE}/{CHOOSE_NEEDED}
          </CountTag>
        }
      />

      <div className="space-y-1 max-w-xl mb-2.5">
        {CHOOSE_DOCS.map((doc) => {
          const open = openId === `choose-${doc.id}`
          return (
            <ListCard
              key={doc.id}
              open={open}
              onClick={() => setOpenId(open ? null : `choose-${doc.id}`)}
              leading={<NumberCircle>{doc.id}</NumberCircle>}
              title={doc.title}
              subtitle={doc.subtitle}
            />
          )
        })}
      </div>

      <SectionHeader
        dotColor="bg-amber-500"
        label="Optional Recommended"
        badge={
          <CountTag tone="amber">
            {OPTIONAL_DONE}/{OPTIONAL_TOTAL}
          </CountTag>
        }
      />

      <div className="space-y-1 max-w-xl">
        {OPTIONAL_DOCS.map((doc) => {
          const open = openId === `optional-${doc.id}`
          return (
            <ListCard
              key={doc.id}
              open={open}
              onClick={() => setOpenId(open ? null : `optional-${doc.id}`)}
              leading={<NumberCircle>{doc.id}</NumberCircle>}
              title={doc.title}
              badge={<CountTag tone="amber">Optional</CountTag>}
              subtitle={doc.subtitle}
            />
          )
        })}
      </div>
    </div>
  )
}

export default AdditionalDocsStep
