import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import RouteTracker from "@/components/RouteTracker";
import Home from "@/pages/Home";
import Compare from "@/pages/Compare";
import FAQ from "@/pages/FAQ";
import ToWebP from "@/pages/ToWebP";
import ToAVIF from "@/pages/ToAVIF";
import ToJPG from "@/pages/ToJPG";
import ToPNG from "@/pages/ToPNG";
import ToSVG from "@/pages/ToSVG";
import Desktop from "@/pages/Desktop";
import PairPage from "@/pages/PairPage";

const PAIR_SLUGS = [
  "jpg-to-webp",
  "png-to-webp",
  "webp-to-jpg",
  "webp-to-png",
  "jpg-to-avif",
  "png-to-avif",
  "avif-to-jpg",
  "avif-to-png",
  "jpg-to-png",
  "png-to-jpg",
];

export default function App() {
  return (
    <Router>
      <RouteTracker />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/to-webp" element={<ToWebP />} />
          <Route path="/to-avif" element={<ToAVIF />} />
          <Route path="/to-jpg" element={<ToJPG />} />
          <Route path="/to-png" element={<ToPNG />} />
          <Route path="/to-svg" element={<ToSVG />} />
          <Route path="/desktop" element={<Desktop />} />
          {PAIR_SLUGS.map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<PairPage slug={slug} />} />
          ))}
        </Route>
      </Routes>
    </Router>
  );
}
