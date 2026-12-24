import ProjectTable from "../../components/ProjectTable";
import { Intro } from "../../components/Sections";
export const metadata = { title: "Portofolio" };
export default function Page() {
  return (
    <>
      <Intro label="Pengalaman Tim" title="Portofolio Proyek" />
      <ProjectTable />
    </>
  );
}
