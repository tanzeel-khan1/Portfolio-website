import Navbar from "../part/Navbar";
import Skills from "../part/Skills";
import Footer from "../part/Footer";

export default function SkillsPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Skills standalone />
      </main>
      <Footer />
    </div>
  );
}
