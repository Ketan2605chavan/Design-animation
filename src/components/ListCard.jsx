import { motion } from 'framer-motion'

function ListCard({ leading, title, badge, subtitle, open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 border rounded-lg px-3.5 py-2 text-left transition-colors ${
        open ? 'border-[#25A244]/50' : 'border-gray-200 hover:border-[#25A244]/40'
      }`}
    >
      {leading}
      <span className="flex-1 min-w-0">
        <span className="flex items-center gap-2 flex-wrap">
          <span className="block text-sm font-semibold text-gray-800">{title}</span>
          {badge}
        </span>
        <span className="block text-xs text-gray-400 mt-0.5">{subtitle}</span>
      </span>
      <motion.span
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ duration: 0.2 }}
        className="text-gray-400 text-xs flex-shrink-0"
      >
        ▾
      </motion.span>
    </button>
  )
}

export default ListCard
