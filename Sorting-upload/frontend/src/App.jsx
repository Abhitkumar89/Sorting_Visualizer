import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Visualizer from "./pages/Visualizer";
import GraphVisualizer from "./pages/GraphVisualizer";
import SearchVisualizer from "./pages/SearchVisualizer";
import YourSort from "./pages/YourSort";
export default function App() {
    return (<BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />}/>
          <Route path="sort/:id" element={<Visualizer />}/>
          <Route path="search/:id" element={<SearchVisualizer />}/>
          <Route path="graph/:id" element={<GraphVisualizer />}/>
          <Route path="your-sort" element={<YourSort />}/>
        </Route>
      </Routes>
    </BrowserRouter>);
}
