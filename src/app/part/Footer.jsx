import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="invite">
          <div><p className="label">Get in touch</p><h2>Have a <em>project?</em></h2></div>
          <a className="pill" href="mailto:tanzeel0680@gmail.com">tanzeel0680@gmail.com <ArrowUpRight size={19}/></a>
        </div>
        <div className="credits">
          <span>© {new Date().getFullYear()} Tanzeel Khan</span>
          <a href="https://github.com/tanzeel-khan1">GitHub</a>
          <a href="https://www.linkedin.com/in/tanzeel-khan-60601b301/">LinkedIn</a>
          <a className="circle" href="#top" aria-label="Back to top"><ArrowUp/></a>
        </div>
      </div>
    </footer>
  );
}
