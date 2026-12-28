import StartUp from "./StartUp";
import DoctorApp from "./DoctorApp";
import Wheather from "./Wheather";
import Cars from "./Cars";

export default function Projects({ standalone = false }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="projects" className="wrap block-section">
      <p className="label">Portfolio</p>
      <Title>Selected <em>work.</em></Title>
      <Cars />
      <DoctorApp />
      <Wheather />
      <StartUp />
    </section>
  );
}
