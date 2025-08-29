import "./App.css";
import About from "./components/About/about";
import Menu from "./components/Menu/Menu";
import Invest from "./components/Invest/Invest";
import Products from "./components/Products/Producst";
import Request from "./components/Request/Request";
import Footer from "./components/Footer/Footer";


function App() {
  return (
    <>
      <header className="header">
        <h1>Energia Solar</h1>
        <p>Invista com o sol. Invista no seu futuro!</p>
      </header>
      <Menu />
      <About />
      <Invest />
      <Products />
      <Request />
      <Footer />
      </>
)
}

export default App;
