import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Header from "./components/Header";
import Aboutus from "./pages/Aboutus";
import Partnerships from "./pages/Partnerships";
import Claim from "./pages/Claim";
import Faq from "./pages/Faq";
import ErrorPage from "./pages/ErrorPage";
import NeedHelp from "./pages/NeedHelp";

function App() {
  const location = useLocation();

  // kontrollo nese je në ErrorPage
  const isErrorPage = location.pathname !== "/" &&
    location.pathname !== "/about" &&
    location.pathname !== "/partnerships" &&
    location.pathname !== "/claim" &&
    location.pathname !== "/faq"&&
    location.pathname !== "/need-help";

  return (
    <>
      {!isErrorPage && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/partnerships" element={<Partnerships />} />
        <Route path="/claim" element={<Claim />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/need-help" element={<NeedHelp />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      {!isErrorPage && <Footer />}
    </>
  );
}

export default App;
