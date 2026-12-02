import Header from "./Header"
import About from "./About"
import Interests from "./Interests"
import Footer from "./Footer"

export default function App(){
  return (
    <div className="main-container">
      <Header />
      <main>
        <About />
        <Interests />
      </main>
      <Footer />
    </div>
  )
}