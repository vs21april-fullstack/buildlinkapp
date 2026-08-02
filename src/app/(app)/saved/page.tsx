import { getContractors, getProjects, getSavedData } from "@/lib/data";
import { SavedView } from "./saved-view";

export const metadata = { title: "Saved" };

export default async function SavedPage() {
  const [savedData, projects, allContractors] = await Promise.all([
    getSavedData(),
    getProjects(),
    getContractors(),
  ]);
  const projectImages = Object.fromEntries(projects.map((p) => [p.id, p.image]));
  return (
    <SavedView
      savedData={savedData}
      allContractors={allContractors}
      projectImages={projectImages}
    />
  );
}
