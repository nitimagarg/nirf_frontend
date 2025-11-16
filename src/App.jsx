import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./page/home.jsx";
import ViewData from "./page/view.jsx";
import Upload from "./page/upload.jsx";
import Predict from "./page/predict.jsx";
import MultiDashboardPage from "./page/dashboardPage.jsx";  // only if you want

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/view" element={<ViewData />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/predict" element={<Predict />} />
        <Route path="/dashboardPage" element={<MultiDashboardPage/>} />
      </Routes>
    </BrowserRouter>
  );
}
