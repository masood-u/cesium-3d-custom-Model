import React from 'react'
import CesiumViewer from './pages/CesiumViewer';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TileSet from "./pages/TileSet";
import ShowLocations from './pages/ShowLocations';
import GLTFViewer from './pages/GLTFViewer';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CesiumViewer /> } />
        <Route path="/GLTFViewer" element={<GLTFViewer /> } />
        <Route path="/tileset" element={<TileSet />} />
        <Route path="/show-locations" element={<ShowLocations />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App