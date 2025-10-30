import React from "react";
import Header from "../../components/ui/Header";
import ProcessHero from "./components/ProcessHero";
import ProcessOverview from "./components/ProcessOverview";
import MethodologyFramework from "./components/MethodologyFramework";
import QualityAssurance from "./components/QualityAssurance";
import CollaborationFramework from "./components/CollaborationFramework";
import TechnologyStack from "./components/TechnologyStack";
import ContinuousImprovement from "./components/ContinuousImprovement";

const ProcessMethodology = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ProcessHero />
        <ProcessOverview />
        <MethodologyFramework />
        <QualityAssurance />
        <CollaborationFramework />
        <TechnologyStack />
        <ContinuousImprovement />
      </main>
    </div>
  );
};

export default ProcessMethodology;
