import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Sea from "./pages/Sea";
import Species from "./pages/Species";
import Header from "./components/Header";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />$
        <Route path="/sea/:id" element={<Sea />} />
        <Route path="/species/:id" element={<Species />} />
      </Routes>
    </BrowserRouter>
  );
}

