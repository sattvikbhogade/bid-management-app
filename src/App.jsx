import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import BidList from "./components/BidList";
import BidDetail from "./components/BidDetail";
import ModulePage from "./components/ModulePage";
import NotFound from "./components/NotFound";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <div className="content">
          <Routes>
            <Route path="/" element={<BidList />} />
            <Route path="/bid/:id" element={<BidDetail />} />
            <Route path="/pod" element={<ModulePage title="POD Module" />} />
            <Route path="/vendor" element={<ModulePage title="Vendor Module" />} />
            <Route path="/user" element={<ModulePage title="User Module" />} />
            <Route path="/settings" element={<ModulePage title="Settings" />} />
            <Route path="/profile" element={<ModulePage title="Profile" />} />
            <Route path="/contact" element={<ModulePage title="Contact Us" />} />
            <Route path="/logout" element={<ModulePage title="Logout" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
