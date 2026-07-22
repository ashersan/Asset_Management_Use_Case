import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./scenes/Home";
import A1 from "./scenes/A1";
import A2 from "./scenes/A2";
import A3 from "./scenes/A3";
import A3_5 from "./scenes/A3_5";
import A4 from "./scenes/A4";
import A5 from "./scenes/A5";
import B1 from "./scenes/B1";
import B2 from "./scenes/B2";
import B3 from "./scenes/B3";
import B4 from "./scenes/B4";
import B5 from "./scenes/B5";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/a1" element={<A1 />} />
        <Route path="/a2" element={<A2 />} />
        <Route path="/a3" element={<A3 />} />
        <Route path="/a3-5" element={<A3_5 />} />
        <Route path="/a4" element={<A4 />} />
        <Route path="/a5" element={<A5 />} />
        <Route path="/b1" element={<B1 />} />
        <Route path="/b2" element={<B2 />} />
        <Route path="/b3" element={<B3 />} />
        <Route path="/b4" element={<B4 />} />
        <Route path="/b5" element={<B5 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
