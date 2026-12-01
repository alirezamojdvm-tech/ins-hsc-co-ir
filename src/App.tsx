import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CalculatorSection } from './components/CalculatorSection';
import { ServicesCatalog } from './components/ServicesCatalog';
import { RegionalAndFundsSection } from './components/RegionalAndFundsSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import type { InsuranceServiceItem, ServiceTab } from './data/seoKeywords';
import type { InsuranceCategoryId } from './utils/insuranceCalculator';

export default function App() {
  const [calculatorCategory, setCalculatorCategory] =
    useState<InsuranceCategoryId>('employer-liability');
  const [activeServiceTab, setActiveServiceTab] = useState<ServiceTab['id']>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedService, setSelectedService] = useState<InsuranceServiceItem | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  // Keep canonical & og:url aligned with current deployment URL in SPA context
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', currentUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', currentUrl);
    }
  }, []);

  function scrollToSection(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleApplyQuoteToForm(summaryText: string) {
    setPrefilledMessage(summaryText);
    scrollToSection('contact');
  }

  function handleRequestServiceQuote(service: InsuranceServiceItem) {
    setPrefilledMessage(`درخواست استعلام و صدور: ${service.title}`);
    if (service.calculatorCategory) {
      setCalculatorCategory(service.calculatorCategory);
    }
    scrollToSection('contact');
  }

  function handleKeywordSelect(keyword: string) {
    setSearchQuery(keyword);
    setActiveServiceTab('all');
    setPrefilledMessage(`درخواست استعلام و مشاوره در مورد: ${keyword}`);
    scrollToSection('contact');
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <HeroSection />
        <CalculatorSection
          selectedCategory={calculatorCategory}
          onCategoryChange={setCalculatorCategory}
          onApplyQuoteToForm={handleApplyQuoteToForm}
        />
        <ServicesCatalog
          activeTab={activeServiceTab}
          onTabChange={setActiveServiceTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onRequestServiceQuote={handleRequestServiceQuote}
        />
        <RegionalAndFundsSection />
        <FaqAndContactSection
          prefilledMessage={prefilledMessage}
          onKeywordSelect={handleKeywordSelect}
        />
      </main>
      <Footer />
    </div>
  );
}
