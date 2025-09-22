
import React, { useState } from 'react';
import Header from './components/Header';
import About from './components/sections/About';
import Portfolio from './components/sections/Portfolio';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import PortfolioModal from './components/PortfolioModal';
import type { PortfolioItem } from './types';
import { PORTFOLIO_ITEMS } from './constants';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const handleSelectProject = (project: PortfolioItem) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="bg-background text-text-primary font-montserrat">
      <Header />
      <main className="pt-20">
        <About />
        <Portfolio projects={PORTFOLIO_ITEMS} onProjectSelect={handleSelectProject} />
        <Services />
        <Contact />
      </main>
      <Footer />
      {selectedProject && (
        <PortfolioModal project={selectedProject} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
