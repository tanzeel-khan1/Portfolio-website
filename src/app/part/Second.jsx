import { ArrowDownRight, CodeXml } from "lucide-react";
import { FaGithub, FaLinkedin, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiNextdotjs, SiTailwindcss, SiRedux } from "react-icons/si";

export default function Second() {
  return (
    <section className="hero">
      <div className="wrap split">
        <div>
          <p className="label">Hi, I’m Tanzeel Khan</p>
          <h1>Full Stack<br/><em>Developer.</em></h1>
          <p className="bio">I build web apps with React, Next.js and the MERN stack, from the first screen to the API behind it.</p>
          <div className="actions">
            <a href="#projects" className="pill solid">Explore projects <ArrowDownRight size={19}/></a>
            <a className="circle" aria-label="GitHub" href="https://github.com/tanzeel-khan1"><FaGithub/></a>
            <a className="circle" aria-label="LinkedIn" href="https://www.linkedin.com/in/tanzeel-khan-60601b301/"><FaLinkedin/></a>
          </div>
        </div>
        <figure className="photo">
          <img src="https://avatars.githubusercontent.com/u/204762480?v=4" alt="Tanzeel Khan" width="460" height="460"/>
          <figcaption><CodeXml/> Tanzeel Khan</figcaption>
          <div className="seal"><strong>3+</strong>Years of<br/>experience</div>
          <svg className="sketch" aria-hidden="true" viewBox="0 0 150 95" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M5 84Q85 62 60 26C40 3 16 71 132 23M111 15L136 21L121 41"/>
          </svg>
        </figure>
      </div>
      <ul className="wrap ribbon">
        {[[FaReact,"React"],[SiNextdotjs,"Next.js"],[FaNodeJs,"Node.js"],[SiMongodb,"MongoDB"],[SiTailwindcss,"Tailwind CSS"],[SiRedux,"Redux"]].map(([Icon,name]) =>
          <li key={name}><Icon/>{name}</li>)}
      </ul>
    </section>
  );
}
