import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import PostsSection from "./components/PostsSection";
import PostHero from "./components/PostHero";
import PostMain from "./components/PostMain";
import Login from "./components/Login";
import About from "./components/About";

const App = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <FeaturesSection />
              <PostsSection />
            </>
          }
        />

        <Route
          path="/posts"
          element={
            <>
              <PostHero />
              <section className="max-w-7xl mx-auto py-20">
                <PostMain />
              </section>
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              
              <section className="max-w-7xl mx-auto">
                <About/>
              </section>
            </>
          }
        />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  );
};

export default App;
