import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/Footer";
import Favorites from "./pages/Favorites";

function App() {
  return <>
  <Navbar/>
  <AppRoutes />
  <div className="h-8"></div>
  <Footer/>
  
</>
}

export default App;