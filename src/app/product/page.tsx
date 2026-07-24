import { Metadata } from "next";
import { productContent } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import styles from "./product.module.css";

export const metadata: Metadata = {
  title: "Product Overview",
  description: productContent.hero.description,
};

export default function ProductPage() {
  return (
    <div className={styles.page}>
      {/* Product Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>{productContent.hero.title}</h1>
            <p className={styles.heroDescription}>{productContent.hero.description}</p>
          </div>
        </div>
      </section>

      {/* Product Interface Mockup with States */}
      <section className={styles.interface}>
        <div className="container">
          <div className={styles.interfaceBox}>
            <div className={styles.interfaceHeader}>
              <div className={styles.windowControls}>
                <span></span><span></span><span></span>
              </div>
              <div className={styles.windowTitle}>RiskLens Dashboard - Analyst View</div>
            </div>
            
            <div className={styles.interfaceBody}>
              {/* Sidebar */}
              <div className={styles.sidebar}>
                <div className={styles.navItemActive}></div>
                <div className={styles.navItem}></div>
                <div className={styles.navItem}></div>
                <div className={styles.navItem}></div>
              </div>

              {/* Main Content Area */}
              <div className={styles.mainArea}>
                <div className={styles.topBar}>
                  <div className={styles.searchBar}>Search vectors...</div>
                  <div className={styles.userProfile}></div>
                </div>

                <div className={styles.contentGrid}>
                  {/* Alert State */}
                  <div className={styles.alertPanel}>
                    <div className={styles.alertHeader}>Critical Alert</div>
                    <div className={styles.alertBody}>
                      Unusual API request volume detected from EU-Central region.
                    </div>
                  </div>

                  {/* Empty State */}
                  <div className={styles.emptyPanel}>
                    <div className={styles.emptyIcon}></div>
                    <div className={styles.emptyText}>No active threats in the Financial vector.</div>
                  </div>

                  {/* Loading State */}
                  <div className={styles.loadingPanel}>
                    <div className={styles.skeletonLine}></div>
                    <div className={styles.skeletonLine}></div>
                    <div className={styles.skeletonLine}></div>
                  </div>

                  {/* Data State */}
                  <div className={styles.dataPanel}>
                    <div className={styles.dataChart}></div>
                    <div className={styles.dataChartText}>Anomaly Detection Confidence: 94%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className={styles.features} id="features">
        <div className="container">
          <SectionHeading 
            title="Comprehensive Platform Capabilities" 
            centered
          />
          <div className={styles.featureGrid}>
            {productContent.features.map((feature, idx) => (
              <Card key={idx} variant="elevated" className={styles.featureCard}>
                <CardContent>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>Ready to see it in action?</h2>
            <Button href="/contact" variant="primary">Schedule a Demo</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
