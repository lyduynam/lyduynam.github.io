import { Suspense } from "react";
import PageHeading from "@/components/page-heading";
import ProjectGrid from "@/components/project-grid";
export const metadata = { title: "Projects" };
export default function ProjectsPage() {
const description = "My previous research projects have focused on XR and AI-integrated systems. I am now also interested in exploring novel ways to interact with robots, particularly through XR.";  
return <><PageHeading eyebrow="" title="Selected Projects" description={description} /><Suspense fallback={<p className="loading-state">Loading projects…</p>}><ProjectGrid /></Suspense></>;
}
