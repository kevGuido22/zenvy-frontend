import MainRouter from "./routes/Router";
import Navbar from "./components/navbars/Navbar";
import { BrowserRouter } from "react-router";
import Footer from "./components/footers/Footer";

function App() {
  return (
    <BrowserRouter>
      <section className="bg-gray-50 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-10">
          <MainRouter />
        </main>
        <Footer />
      </section>
    </BrowserRouter>
  );
}

export default App;
