import { motion } from 'framer-motion'

function Field({ label, placeholder, type = 'text' }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
        <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#25A244]/30 focus:border-[#25A244] transition-shadow"
      />
    </div>
  )
}

function PersonalDetailsStep() {
  return (
    <div>
      <p className="text-[#25A244] text-xs font-semibold tracking-wider uppercase mb-2">
        Step 1 of 6
      </p>
      <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Personal Details</h1>
      <p className="text-sm text-gray-500 mb-5 max-w-md">
        Fill in your details exactly as they appear on official documents.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 max-w-xl">
        <Field label="First Name" placeholder="Rahul" />
        <Field label="Last Name" placeholder="Sharma" />
      </div>
      <div className="mb-6 max-w-xl">
        <Field label="Email Address" placeholder="rahul@example.com" type="email" />
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center gap-2 bg-[#25A244] text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-sm hover:bg-[#1f8a39] transition-colors"
      >
        Send OTP <span aria-hidden="true">→</span>
      </motion.button>
    </div>
  )
}

export default PersonalDetailsStep
