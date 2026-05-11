import { NextStepsSection } from "@/components/sections/next-steps-section";
import { PlannedModulesSection } from "@/components/sections/planned-modules-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { HeroSection } from "@/components/sections/hero-section";
import { homeContent } from "@/content/pages/home.content";
import { getServices } from "@/features/services/data/get-services";

export default function HomePage() {
  const sampleServices = getServices().slice(0, 2);

  return (
    <div className="flex flex-col">
      <HeroSection hero={homeContent.hero} />
      <PrinciplesSection principles={homeContent.principles} />
      <PlannedModulesSection
        title={homeContent.plannedModules.title}
        description={homeContent.plannedModules.description}
        sampleServices={sampleServices}
      />
      <NextStepsSection nextSteps={homeContent.nextSteps} />
    </div>
  );
}
