import { homeContent } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>{homeContent.hero.headline}</h1>
            <p className={styles.heroDescription}>{homeContent.hero.supportingText}</p>
            <div className={styles.heroActions}>
              <Button href="/contact" variant="primary">
                {homeContent.hero.primaryCta}
              </Button>
              <Button href="/product" variant="secondary">
                {homeContent.hero.secondaryCta}
              </Button>
            </div>
          </div>
          
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.dashboardPreview}>
              <div className={styles.dashboardHeader}>
                <div className={styles.dashboardDots}>
                  <span className={styles.dot}></span>
                  <span className={styles.dot}></span>
                  <span className={styles.dot}></span>
                </div>
                <div className={styles.dashboardTitle}>RiskLens OS</div>
              </div>
              <div className={styles.dashboardBody}>
                <div className={styles.dashboardGrid}>
                  <div className={styles.dashboardMetric}>
                    <span className={styles.metricLabel}>Global Risk Score</span>
                    <span className={styles.metricValue}>24<span className={styles.metricUnit}>/100</span></span>
                    <span className={styles.metricTrend}>Stable</span>
                  </div>
                  <div className={styles.dashboardMetric}>
                    <span className={styles.metricLabel}>Active Alerts</span>
                    <span className={styles.metricValue}>3</span>
                    <span className={styles.metricTrendDanger}>Critical</span>
                  </div>
                </div>
                <div className={styles.dashboardChart}>
                  {/* Abstract chart visual */}
                  <div className={styles.chartLine}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className={styles.trust}>
        <div className="container">
          <p className={styles.trustTitle}>{homeContent.trust.title}</p>
          <div className={styles.trustLogos}>
            {homeContent.trust.companies.map((company) => (
              <div key={company} className={styles.trustLogo}>
                <div className={styles.abstractLogo}></div>
                <span>{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className={styles.problem}>
        <div className="container">
          <SectionHeading 
            title={homeContent.problem.title} 
            badge="The Challenge"
            centered
          />
          <div className={styles.grid3}>
            {homeContent.problem.items.map((item, index) => (
              <Card key={index} variant="elevated">
                <CardContent className={styles.problemCard}>
                  <div className={styles.iconWrapper}>
                    {/* Placeholder for actual SVG icon based on item.icon */}
                    <div className={styles.iconPlaceholder}></div>
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Value Section */}
      <section className={styles.value}>
        <div className="container">
          <SectionHeading 
            title={homeContent.value.title} 
            badge="Why RiskLens"
          />
          <div className={styles.grid2}>
            {homeContent.value.items.map((item, index) => (
              <Card key={index} variant="default" className={styles.valueCard}>
                <CardContent>
                  <div className={styles.iconWrapperAccent}>
                    <div className={styles.iconPlaceholder}></div>
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={styles.howItWorks}>
        <div className="container">
          <SectionHeading 
            title={homeContent.howItWorks.title} 
            centered
          />
          <div className={styles.steps}>
            {homeContent.howItWorks.steps.map((step, index) => (
              <div key={index} className={styles.step}>
                <div className={styles.stepNumber}>{index + 1}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase / Demo CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>{homeContent.cta.headline}</h2>
            <Button href="/contact" variant="primary" className={styles.ctaButton}>
              {homeContent.cta.buttonText}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
