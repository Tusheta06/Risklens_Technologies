export const siteConfig = {
  name: "RiskLens Technologies",
  description: "RiskLens helps organizations monitor operational risks in real time, detect emerging threats, and make faster, data-driven decisions through an adaptive risk intelligence platform.",
  tagline: "See risk earlier. Respond faster. Protect what matters.",
  url: "https://risklens.example.com",
};

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Product", href: "/product" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export const homeContent = {
  hero: {
    headline: "Risk intelligence for decisions that cannot wait.",
    supportingText: "RiskLens helps modern teams detect operational risk earlier, understand what is changing, and respond with confidence.",
    primaryCta: "Start a conversation",
    secondaryCta: "Explore the platform",
  },
  trust: {
    title: "Trusted by teams that operate at speed",
    companies: ["Acme Corp", "GlobalTech", "Nexus Systems", "Vanguard Dynamics", "Starlight Media"],
  },
  problem: {
    title: "Risk rarely arrives as a single event.",
    items: [
      {
        title: "Blind spots",
        description: "Critical signals lost in a sea of noise. You can't mitigate what you can't see.",
        icon: "EyeOff"
      },
      {
        title: "Slow response",
        description: "By the time data is compiled into a report, the window for action has closed.",
        icon: "Clock"
      },
      {
        title: "Fragmented information",
        description: "Siloed tools mean your team never has a complete picture of operational health.",
        icon: "Layers"
      }
    ]
  },
  value: {
    title: "Intelligence that adapts to your reality.",
    items: [
      {
        title: "Detect emerging risk",
        description: "Identify anomalies and potential threats before they escalate into incidents.",
        icon: "Radar"
      },
      {
        title: "Understand the impact",
        description: "Contextualize alerts with potential business impact and downstream effects.",
        icon: "Activity"
      },
      {
        title: "Prioritize action",
        description: "Focus your team's attention on the highest-priority risks that require immediate intervention.",
        icon: "AlertTriangle"
      },
      {
        title: "Monitor continuously",
        description: "24/7 automated surveillance of your operational environment and key risk indicators.",
        icon: "Shield"
      }
    ]
  },
  howItWorks: {
    title: "How it works",
    steps: [
      {
        title: "Connect your data",
        description: "Integrate seamlessly with your existing operational, security, and financial systems."
      },
      {
        title: "Understand your risk",
        description: "Our adaptive engine maps correlations and surfaces hidden vulnerabilities."
      },
      {
        title: "Act with confidence",
        description: "Deploy targeted responses powered by real-time intelligence."
      }
    ]
  },
  cta: {
    headline: "Make risk visible before it becomes a problem.",
    buttonText: "Talk to our team"
  }
};

export const productContent = {
  hero: {
    title: "Built for the way risk actually changes.",
    description: "An adaptive platform that evolves with your operational environment, providing the clarity needed to navigate uncertainty.",
  },
  features: [
    {
      title: "Risk monitoring",
      description: "Continuous surveillance across all your connected operational vectors.",
    },
    {
      title: "Real-time alerts",
      description: "Instant notifications when critical thresholds are breached.",
    },
    {
      title: "Adaptive risk scoring",
      description: "Dynamic models that adjust to new baseline normals automatically.",
    },
    {
      title: "Analytics and reporting",
      description: "Board-ready dashboards and deep-dive investigative tools.",
    },
    {
      title: "Integrations",
      description: "Pre-built connectors for major enterprise systems and custom APIs.",
    },
    {
      title: "Role-based dashboards",
      description: "Customized views tailored for executives, analysts, and operators.",
    }
  ]
};

export const pricingContent = {
  tiers: [
    {
      name: "Foundation",
      description: "For growing teams building a risk-aware culture.",
      price: "Let's talk",
      features: [
        "Up to 5 data integrations",
        "Standard risk scoring models",
        "Daily automated reporting",
        "Email support",
        "5 user licenses"
      ],
      recommended: false,
    },
    {
      name: "Scale",
      description: "For organizations with complex operations and multiple risk vectors.",
      price: "Let's talk",
      features: [
        "Unlimited data integrations",
        "Custom adaptive risk models",
        "Real-time alerting",
        "Priority 24/7 support",
        "Unlimited user licenses",
        "Role-based access control"
      ],
      recommended: true,
    },
    {
      name: "Enterprise",
      description: "For advanced risk environments requiring dedicated infrastructure.",
      price: "Let's talk",
      features: [
        "Dedicated tenant deployment",
        "Custom integration development",
        "Predictive AI forecasting",
        "Dedicated success manager",
        "SLA guarantees",
        "On-premise option"
      ],
      recommended: false,
    }
  ],
  faqs: [
    {
      question: "How long does implementation take?",
      answer: "Most Foundation customers are fully deployed within 14 days. Scale and Enterprise deployments vary based on integration complexity."
    },
    {
      question: "Is my data secure?",
      answer: "We employ military-grade encryption in transit and at rest, and maintain SOC2 Type II and ISO 27001 compliance."
    },
    {
      question: "Can we build custom integrations?",
      answer: "Yes, our comprehensive API allows you to connect any proprietary system to the RiskLens platform."
    }
  ]
};
