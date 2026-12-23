import Link from "next/link";
import Icon from "@/components/icon";
import HobbiesGallery from "@/components/hobbies-gallery";
import { profile, interests, education, experience, skills, academicActivities, otherActivities } from "@/data/profile";
export const metadata = { title: "About Me" };
const sections = [ ["research-interests", "Research interests"], ["education", "Education"], ["experience", "Experience"], ["skills", "Skills"], ["academic-activities", "Academic activities"], ["other-activities", "Hobbies & Interests"] ];
function Timeline({ items }) {
  return <div className="timeline">{items.map((item, index) => <article className="timeline-item" key={`${item.title}-${index}`}><div className="timeline-heading"><h3>{item.title}</h3><span>{item.period}</span></div><p className="timeline-organization">{item.organization}</p>{item.details?.map(detail => <p key={detail} className="timeline-detail">{detail}</p>)}{item.href && <Link href={item.href} className="text-link">View publications <Icon name="arrow-right" size={15} /></Link>}</article>)}</div>;
}
export default function AboutPage() {
  return <>
    <header className="page-heading about-page-heading">
      <div>
        <h1>About me</h1>
        <p className="page-description">{profile.bio}</p>
        <div className="profile-links">
          {profile.links.map(link => <a key={link.label} className="text-link muted-link" href={link.href} target="_blank" rel="noreferrer">{link.label} <Icon name="arrow-up-right" size={14} /></a>)}
          {profile.cv && <a className="text-link muted-link" href={profile.cv} target="_blank" rel="noreferrer">CV <Icon name="file" size={14} /></a>}
        </div>
      </div>
    </header>
    <div className="about-layout"><aside className="about-sidebar"><nav aria-label="About me sections"><p className="eyebrow">On this page</p>{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav></aside><div className="about-content">
      <section className="about-section" id="research-interests"><h2>Research interests</h2><div className="interest-list">{interests.map((interest, index) => <article key={interest.short}><span className="interest-number">0{index + 1}</span><div><h3>{interest.title}</h3><p>{interest.description}</p></div></article>)}</div></section>
      <section className="about-section" id="education"><h2>Education</h2><Timeline items={education} /></section>
      <section className="about-section" id="experience"><h2>Experience</h2><Timeline items={experience} /></section>
      <section className="about-section" id="skills">
        <h2>Skills</h2>
        <div style={{ marginBottom: "1rem" }}>

      With a background in Software Engineering and Computer Science, I have developed a wide range of skills in system design and development across multiple platforms, along with a strong ability to learn new technologies and frameworks. Below are some of the development tools I have used in my previous research and projects:
        </div>
        <div className="skill-groups">
          {skills.map(group => <div key={group.title}><h3>{group.title}</h3><div className="tags">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></div>)}</div>
      </section>
      <section className="about-section" id="academic-activities"><h2>Academic activities</h2>{academicActivities.length ? <Timeline items={academicActivities} /> : <p className="empty-note">Academic activities will be added here.</p>}</section>
      <section className="about-section" id="other-activities">
      <h2>Hobbies & Interests</h2>

      <p className="empty-note">
        Outside of research, I enjoy playing football and pickleball,
        as well as singing.
      </p>

      <HobbiesGallery />
    </section>      
    </div></div>
  </>;
}
