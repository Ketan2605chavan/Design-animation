import cloverLogoImg from '../assets/clover-logo.png'

function CloverLogo({ className = 'w-10 h-10' }) {
  return (
    <div className={`${className} flex-shrink-0 rounded-[22%] overflow-hidden`}>
      <img src={cloverLogoImg} alt="TradeClover" className="w-full h-full object-cover" />
    </div>
  )
}

export default CloverLogo
