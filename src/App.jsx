import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import ProductGrid from "./Components/ProductGrid";
import Footer from "./Components/Footer";

function App() {
  return (
     <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <ProductGrid />
      </div>
       <Footer />
    </div>
    
  );
}
export default App;
