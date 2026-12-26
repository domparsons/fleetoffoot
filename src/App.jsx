import { Analytics } from "@vercel/analytics/react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import Information from "./pages/Information.jsx";
import NotFound from "./pages/NotFound.jsx";

// Old .html addresses are redirected by Vercel (see vercel.json).
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="information" element={<Information />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Analytics />
    </>
  );
}
