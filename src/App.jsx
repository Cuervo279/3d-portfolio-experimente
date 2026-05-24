import { BrowserRouter, Routes, Route } from "react-router-dom";

import DeveloperPortfolio from "./pages/developer/DeveloperPortfolio";
import DesignPortfolio from "./pages/design/DesignPortfolio";
import GameDevPortfolio from "./pages/gamedev/GameDevPortfolio";
import SoftEngineerPortfolio from "./pages/softengineer/SoftEngineerPortfolio";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DeveloperPortfolio />} />
        <Route path="/design" element={<DesignPortfolio />} />
        <Route path="/gamedev" element={<GameDevPortfolio />} />
        <Route path="/softengineer" element={<SoftEngineerPortfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
