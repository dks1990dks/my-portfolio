import ResumeHero from "../../components/ResumeHero/ResumeHero";
import ProfileSummary from "../../components/ProfileSummary/ProfileSummary";
import ResumeExperience from "../../components/ResumeExperience/ResumeExperience";
import ResumeSkills from "../../components/ResumeSkills/ResumeSkills";
import ResumeEducation from "../../components/ResumeEducation/ResumeEducation";
import ResumeProjects from "../../components/ResumeProjects/ResumeProjects";
import DownloadResume from "../../components/DownloadResume/DownloadResume";

function Resume() {
  return (
    <>
      <ResumeHero />
      <ProfileSummary />
      <ResumeExperience />
      <ResumeSkills />
      <ResumeEducation />
      <ResumeProjects />
      <DownloadResume />
    </>
  );
}

export default Resume;