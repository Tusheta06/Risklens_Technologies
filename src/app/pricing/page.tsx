import { Metadata } from "next";
import { pricingContent } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import styles from "./pricing.module.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for teams of all sizes. Choose the plan that fits your risk monitoring needs.",
};

export default function PricingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricingContent.faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <div className={styles.page}>
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <SectionHeading 
            title="Plans that scale with your risk" 
            description="Simple, transparent pricing designed for organizations at every stage of their risk maturity journey."
            centered
          />
        </div>
      </section>

      {/* Pricing Cards */}
      <section className={styles.pricing}>
        <div className="container">
          <div className={styles.grid}>
            {pricingContent.tiers.map((tier, idx) => (
              <Card 
                key={idx} 
                className={`${styles.pricingCard} ${tier.recommended ? styles.recommended : ''}`}
                variant={tier.recommended ? "elevated" : "default"}
              >
                {tier.recommended && (
                  <div className={styles.recommendedBadge}>Most Popular</div>
                )}
                <CardContent className={styles.cardContent}>
                  <div className={styles.tierHeader}>
                    <h3 className={styles.tierName}>{tier.name}</h3>
                    <p className={styles.tierDescription}>{tier.description}</p>
                  </div>
                  
                  <div className={styles.priceContainer}>
                    <span className={styles.price}>{tier.price}</span>
                  </div>

                  <ul className={styles.featureList} aria-label={`Features for ${tier.name} plan`}>
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className={styles.featureItem}>
                        <svg className={styles.checkIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.actionContainer}>
                    <Button 
                      href="/contact" 
                      variant={tier.recommended ? "primary" : "secondary"}
                      fullWidth
                    >
                      {tier.price === "Let's talk" ? "Contact Sales" : "Get Started"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <div className="container">
          <SectionHeading 
            title="Frequently Asked Questions" 
            centered
          />
          <div className={styles.faqList}>
            {pricingContent.faqs.map((faq, idx) => (
              <details key={idx} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  {faq.question}
                  <span className={styles.faqIcon}></span>
                </summary>
                <div className={styles.faqAnswer}>
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
