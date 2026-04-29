import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import MatchDetail from "./pages/MatchDetail"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/match/:id" element={<MatchDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App