import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/ui/ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with RiskLens Technologies. Request a demo, ask about pricing, or speak with our risk intelligence experts.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <SectionHeading 
            title="Let's start a conversation" 
            description="Whether you're ready to deploy or just exploring how adaptive risk intelligence works, our team is here to help."
            centered
          />
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.infoColumn}>
            <div className={styles.infoBlock}>
              <h3 className={styles.infoTitle}>Global Headquarters</h3>
              <p className={styles.infoText}>
                100 Innovation Drive<br />
                San Francisco, CA 94103<br />
                United States
              </p>
            </div>
            
            <div className={styles.infoBlock}>
              <h3 className={styles.infoTitle}>Contact Information</h3>
              <p className={styles.infoText}>
                Email: hello@risklens.example.com<br />
                Phone: +1 (800) 555-0199<br />
                Support: support@risklens.example.com
              </p>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoTitle}>Business Hours</h3>
              <p className={styles.infoText}>
                Monday - Friday: 8:00 AM - 6:00 PM PT<br />
                Enterprise Support: 24/7/365
              </p>
            </div>
          </div>
          
          <div className={styles.formColumn}>
            <div className={styles.formWrapper}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
