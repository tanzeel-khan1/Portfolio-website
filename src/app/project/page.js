import Navbar from "../part/Navbar";
import Projects from "../part/Projects";
import Footer from "../part/Footer";

export default function ProjectsPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Projects standalone />
      </main>
      <Footer />
    </div>
  );
}
