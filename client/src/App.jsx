
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import DisasterDetails from "./pages/DisasterDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/disasters/:id" element={<DisasterDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
