import ExperienceHero from "../../components/ExperienceHero/ExperienceHero";
import ExperienceTimeline from "../../components/ExperienceTimeline/ExperienceTimeline";
import WorkExperience from "../../components/WorkExperience/WorkExperience";
import AchievementCards from "../../components/AchievementCards/AchievementCards";
import Certifications from "../../components/Certifications/Certifications";
import ExperienceStats from "../../components/ExperienceStats/ExperienceStats";
import ResumeCTA from "../../components/ResumeCTA/ResumeCTA";

function Experience() {
  return (
    <>
      <ExperienceHero />
      <ExperienceTimeline />
      <WorkExperience />
      <AchievementCards />
      <Certifications />
      <ExperienceStats />
      <ResumeCTA />
    </>
  );
}

export default Experience;