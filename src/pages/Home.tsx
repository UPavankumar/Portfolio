import { MotionConfig } from "framer-motion";
import Nav from "../components/Nav";
import Hero from "../components/home/Hero";
import Statement from "../components/home/Statement";
import WorkShowcase from "../components/home/WorkShowcase";
import Trajectory from "../components/home/Trajectory";
import ClosingCTA from "../components/home/ClosingCTA";
import AnimusOverlay, { useAnimusCode } from "../components/home/AnimusOverlay";

export default function Home() {
  const [animus, setAnimus] = useAnimusCode();

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main" className="w-full overflow-x-clip">
        <Hero />
        <Statement />
        <WorkShowcase />
        <Trajectory />
        <ClosingCTA onEnterAnimus={() => setAnimus(true)} />
      </main>
      <AnimusOverlay open={animus} onClose={() => setAnimus(false)} />
    </MotionConfig>
  );
}
