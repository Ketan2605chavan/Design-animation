import { Routes, Route } from 'react-router-dom'
import KYCOnboarding from './components/KYCOnboarding'

function App() {
  return (
    <Routes>
      <Route path="/" element={<KYCOnboarding />} />
    </Routes>
  )
}

export default App
