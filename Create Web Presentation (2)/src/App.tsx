import { HeroSection } from "./components/HeroSection";
import { WhatIsPhraseology, DictionaryPurpose, DictionaryStructure } from "./components/ContentSection";
import { Benefits, DictionaryTypes } from "./components/BenefitsAndTypes";
import { ConclusionSection } from "./components/ConclusionSection";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-16 space-y-8">
        {/* Block 2: What is Phraseology */}
        <WhatIsPhraseology />
        
        {/* Block 3: Dictionary Purpose */}
        <DictionaryPurpose />
        
        {/* Block 4: Dictionary Structure */}
        <DictionaryStructure />
        
        {/* Block 5: Benefits */}
        <Benefits />
        
        {/* Block 6: Dictionary Types */}
        <DictionaryTypes />
      </main>
      
      {/* Block 7: Conclusion */}
      <ConclusionSection />
    </div>
  );
}
