'use client';

import { useState, useMemo } from 'react';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { values, type Value } from '@/lib/values-data';
import { ValueCard } from '@/components/values/ValueCard';
import { SelectedValuesSummary } from '@/components/values/SelectedValuesSummary';
import { GuideDisplay } from '@/components/values/GuideDisplay';
import { EmailForm } from '@/components/values/EmailForm';
import { generateBreadcrumbSchema } from '@/lib/structured-data';

export default function ValuesPage() {
  const [selectedValueIds, setSelectedValueIds] = useState<Set<string>>(new Set());
  const [generatedGuide, setGeneratedGuide] = useState<Value[] | null>(null);
  const [showEmailForm, setShowEmailForm] = useState(false);

  const selectedValues = useMemo(() => {
    return values.filter((value) => selectedValueIds.has(value.id));
  }, [selectedValueIds]);

  const handleToggleValue = (valueId: string) => {
    setSelectedValueIds((prev) => {
      const next = new Set(prev);
      if (next.has(valueId)) {
        next.delete(valueId);
      } else {
        next.add(valueId);
      }
      return next;
    });
  };

  const handleGenerateGuide = () => {
    if (selectedValues.length > 0) {
      setGeneratedGuide(selectedValues);
      // Scroll to guide display
      setTimeout(() => {
        const guideElement = document.getElementById('guide-display');
        if (guideElement) {
          guideElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const handleEmailClick = () => {
    setShowEmailForm(true);
  };

  const handleEmailSuccess = () => {
    setShowEmailForm(false);
  };

  const handleEmailCancel = () => {
    setShowEmailForm(false);
  };

  // Group values by category for better organisation
  const valuesByCategory = useMemo(() => {
    const grouped: Record<string, Value[]> = {};
    values.forEach((value) => {
      const category = value.category || 'Other';
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(value);
    });
    return grouped;
  }, []);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Bitcoin through values', url: '/values' },
  ]);

  return (
    <div className='w-full bg-white'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <Masthead
        eyebrow='A guide'
        title='Bitcoin through values.'
        intro='Choose what matters most to your board or a colleague, and we will build a short explanation of Bitcoin framed around those values.'
      />

      {/* Value Selection Section */}
      <section className='py-16 lg:py-24 bg-white'>
        <Container>
          <div className='max-w-6xl mx-auto'>
            <h2 className='font-display font-medium text-[34px] sm:text-[42px] leading-tight text-[#1A1915] mb-8 text-center'>
              Choose the values that matter
            </h2>

            {/* Selected Values Summary */}
            <SelectedValuesSummary
              selectedValues={selectedValues}
              onGenerateGuide={handleGenerateGuide}
            />

            {/* Values Grid */}
            <div className='space-y-8'>
              {Object.entries(valuesByCategory).map(([category, categoryValues]) => (
                <div key={category}>
                  <h3 className='font-display font-medium text-[24px] text-[#1A1915] mb-4'>
                    {category}
                  </h3>
                  <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {categoryValues.map((value) => (
                      <ValueCard
                        key={value.id}
                        value={value}
                        isSelected={selectedValueIds.has(value.id)}
                        onToggle={() => handleToggleValue(value.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Guide Display Section */}
      {generatedGuide && (
        <section id='guide-display' className='py-16 lg:py-24 bg-[#FAFAF8]'>
          <Container>
            <div className='max-w-4xl mx-auto'>
              <GuideDisplay
                selectedValues={generatedGuide}
                onEmailClick={handleEmailClick}
              />
            </div>
          </Container>
        </section>
      )}

      {/* Email Form Modal */}
      {showEmailForm && (
        <EmailForm
          selectedValues={selectedValues}
          onSuccess={handleEmailSuccess}
          onCancel={handleEmailCancel}
        />
      )}
    </div>
  );
}

