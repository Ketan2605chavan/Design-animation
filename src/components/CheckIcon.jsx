function CheckIcon({ className = 'w-3 h-3' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none">
      <path
        d="M3 8.5L6 11.5L13 4.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default CheckIcon
