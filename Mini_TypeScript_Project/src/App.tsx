import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import React, { Suspense } from "react";
import HomeComponent from "./pages/HomeComponent";
import Loader from "./components/Loader/Loader";

// Lazy load ImageDetail
const ImageDetail = React.lazy(() => import("./components/ImageDetail/ImageDetail"));

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeComponent />} />
        <Route
          path="/image/:id"
          element={
            <Suspense fallback={<Loader type="full" />}>
              <ImageDetail />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;