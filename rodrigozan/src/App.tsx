import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { Manifesto } from './sections/Manifesto'
import { About } from './sections/About'
import { Works } from './sections/Works'
import { Athos } from './sections/Athos'
import './App.css'

function App() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Manifesto />
        <About />
        <Works />
        <Athos />
      </main>
      <Footer />
    </>
  )
}

export default App
