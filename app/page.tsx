import Nav from "../components/Home/Nav";
import Hero from "../components/Home/Hero";
import Problem from "../components/Home/Problem";
import How from "../components/Home/How";
import Features from "../components/Home/Features";
import Stats from "../components/Home/Stats";
import CTA from "../components/Home/CTA";
import Footer from "../components/Home/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800 background-pattern">
      <Nav />
      <Hero />
      <Problem />
      <How />
      <Features />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}
