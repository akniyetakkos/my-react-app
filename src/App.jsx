import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BeautySection from "./components/BeautySection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <BeautySection />
      <GallerySection />
      <Footer />  
    </>
  );
}
