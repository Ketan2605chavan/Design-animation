import { useState } from 'react'
import { motion } from 'framer-motion'
import ListCard from '../ListCard'

function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#25A244" strokeWidth="1.8">
      <rect x="4" y="3" width="11" height="18" rx="1" />
      <path d="M15 8h5v13h-5" />
      <path d="M7.5 7h1M7.5 10h1M7.5 13h1M7.5 16h1M11.5 7h1M11.5 10h1M11.5 13h1M11.5 16h1" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#25A244" strokeWidth="1.8">
      <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function CardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#25A244" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18" />
    </svg>
  )
}

const SECTIONS = [
  {
    id: 'business-info',
    title: 'Business Information',
    subtitle: 'Trade name, type, industry & logo',
    Icon: BuildingIcon,
  },
  {
    id: 'head-office',
    title: 'Head Office Address',
    subtitle: 'Your primary business location',
    Icon: PinIcon,
  },
  {
    id: 'billing-address',
    title: 'Billing Address',
    subtitle: 'Address used for invoicing and payments',
    Icon: CardIcon,
  },
]

function BusinessDetailsStep() {
  const [openId, setOpenId] = useState(null)

  return (
    <div>
      <p className="text-[#25A244] text-xs font-semibold tracking-wider uppercase mb-2">
        Step 2 of 6
      </p>
      <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Business Details</h1>
      <p className="text-sm text-gray-500 mb-3 max-w-md">
        Provide accurate information about your business entity.
      </p>

      <div className="flex justify-end max-w-xl mb-1.5">
        <span className="text-[#25A244] text-xs font-semibold">3/3 required done</span>
      </div>
      <div className="h-1.5 rounded-full bg-gray-100 max-w-xl mb-4 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-[#25A244] rounded-full"
        />
      </div>

      <div className="space-y-2 max-w-xl">
        {SECTIONS.map(({ id, title, subtitle, Icon }) => {
          const open = openId === id
          return (
            <ListCard
              key={id}
              open={open}
              onClick={() => setOpenId(open ? null : id)}
              leading={
                <span className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">
                  <Icon />
                </span>
              }
              title={title}
              subtitle={subtitle}
            />
          )
        })}
      </div>
    </div>
  )
}

export default BusinessDetailsStep
