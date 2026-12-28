import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ image, title, description, href, tag }) {
  return (
    <article className="work">
      <a href={href} target="_blank" rel="noopener noreferrer">
        <div className="stage">
          <div className="browser"><div><i/><i/><i/></div>
            <Image src={image} alt="" width={960} height={540} sizes="(min-width: 800px) 550px, 90vw"/>
          </div>
        </div>
        <div className="details">
          <p className="label">{tag}</p>
          <h3>{title}</h3>
          <p>{description}</p>
          <span>{href.includes("loom.com") ? "Watch demo" : "Visit website"} <ArrowUpRight size={18}/></span>
        </div>
      </a>
    </article>
  );
}
