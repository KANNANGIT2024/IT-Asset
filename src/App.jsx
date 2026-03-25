import Home from './components/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Updated from "./components/UpDated";
import Request from "./components/Request";
import ReturnAssetForm from "./components/ReturnAssetForm"
import Allocation from './components/AssetAllocation'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Updated" element={<Updated />} />
         <Route path=" goToRequest" element={<Request />} />
             <Route path="goToAllocation" element={<Allocation/>} />
             <Route path="goToReturn" element={<ReturnAssetForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;