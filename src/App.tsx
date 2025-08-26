
import './App.css'
import Banner from './component/Banner'
import Card from './component/Card'
import ContactSection from './component/ContactSection'
import Footer from './component/Footer'
import Hero from './component/Hero'
import LuminescentLanding from './component/LuminescentLanding'
import Navbar from './component/Navbar'

function App() {
  

  
  return (
      <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <LuminescentLanding />
      
     
      <Footer />
    </main>
  )
}

export default App
