"use client";

import { useState } from "react";
import { Button } from "./Button";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: FormData) => {
    const newErrors: Record<string, string> = {};
    
    const fullName = formData.get("fullName") as string;
    if (!fullName || fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name.";
    }
    
    const email = formData.get("email") as string;
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid work email address.";
    }
    
    const company = formData.get("company") as string;
    if (!company || company.trim().length < 2) {
      newErrors.company = "Please enter your company name.";
    }
    
    const message = formData.get("message") as string;
    if (!message || message.trim().length < 10) {
      newErrors.message = "Please provide more details (minimum 10 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    if (validateForm(formData)) {
      setStatus("submitting");
      
      // Simulate API call
      setTimeout(() => {
        setStatus("success");
      }, 1500);
    }
  };

  if (status === "success") {
    return (
      <div className={styles.successState} role="alert">
        <div className={styles.successIcon}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className={styles.successTitle}>Message Sent Successfully</h3>
        <p className={styles.successMessage}>
          Thank you for reaching out to RiskLens. One of our risk intelligence experts will be in touch within 24 hours.
        </p>
        <Button onClick={() => setStatus("idle")} variant="outline">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formGroup}>
        <label htmlFor="fullName" className={styles.label}>Full Name *</label>
        <input 
          type="text" 
          id="fullName" 
          name="fullName" 
          className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
          aria-invalid={errors.fullName ? "true" : "false"}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
        {errors.fullName && <span id="fullName-error" className={styles.errorText} role="alert">{errors.fullName}</span>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email" className={styles.label}>Work Email *</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <span id="email-error" className={styles.errorText} role="alert">{errors.email}</span>}
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="company" className={styles.label}>Company *</label>
          <input 
            type="text" 
            id="company" 
            name="company" 
            className={`${styles.input} ${errors.company ? styles.inputError : ''}`}
            aria-invalid={errors.company ? "true" : "false"}
            aria-describedby={errors.company ? "company-error" : undefined}
          />
          {errors.company && <span id="company-error" className={styles.errorText} role="alert">{errors.company}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="size" className={styles.label}>Company Size</label>
          <select id="size" name="size" className={styles.select}>
            <option value="1-50">1-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-1000">201-1000 employees</option>
            <option value="1000+">1000+ employees</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="topic" className={styles.label}>What can we help with?</label>
        <select id="topic" name="topic" className={styles.select}>
          <option value="demo">Request a Demo</option>
          <option value="pricing">Pricing Inquiry</option>
          <option value="support">Technical Support</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message" className={styles.label}>Message *</label>
        <textarea 
          id="message" 
          name="message" 
          rows={4}
          className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
        ></textarea>
        {errors.message && <span id="message-error" className={styles.errorText} role="alert">{errors.message}</span>}
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        disabled={status === "submitting"}
        className={styles.submitButton}
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
