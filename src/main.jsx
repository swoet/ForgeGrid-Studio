import React, { Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Html, OrbitControls, Stars } from "@react-three/drei";
import { TextureLoader } from "three";
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  Megaphone,
  Menu,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Wrench,
  X,
  Zap
} from "lucide-react";
import "./styles.css";

const assets = {
  logo: "/assets/logo.png",
  design: "/assets/professional-design-packages.jpeg",
  apps: "/assets/app-development-programming.png",
  systems: "/assets/business-system-development.png",
  bots: "/assets/automation-bot-development.png",
  tech: "/assets/tech-setup-for-businesses.png",
  content: "/assets/content-management.jpeg",
  personal: "/assets/cv-portfolio-personal-branding.png",
  website: "/assets/website-development-packages.jpeg",
  websiteManagement: "/assets/website-management.png"
};

const services = [
  {
    id: "design",
    icon: Palette,
    title: "Professional Design Packages",
    short: "Flyers, posters, branding, menus, banners, content graphics and logo design for businesses and creators.",
    price: "From US$5",
    image: assets.design,
    highlights: ["Fast turnaround", "Friendly prices", "Quality designs"],
    packages: [
      {
        name: "Starter Package",
        price: "US$5",
        features: ["Basic flyer, poster or business card", "Simple layout", "1 revision", "Delivered in high quality"]
      },
      {
        name: "Standard Package",
        price: "US$10",
        features: ["High-quality design", "Custom layout and branding", "Up to 3 revisions", "Print-ready and digital files"]
      },
      {
        name: "Premium Package",
        price: "US$20",
        features: ["Fully custom modern design", "Advanced graphics and effects", "Unlimited revisions", "Print-ready and social media versions"]
      },
      {
        name: "Social Media Package",
        price: "US$7",
        features: ["4 custom social media posts", "Branded and eye-catching", "Delivered in high quality", "2 revisions"]
      },
      {
        name: "Menu Design Package",
        price: "US$8",
        features: ["Food or drink menu design", "Print-ready layout", "Stylish and easy to read", "2 revisions"]
      },
      {
        name: "Banner Design Package",
        price: "US$7",
        features: ["Pull-up or roll-up banner", "Print-ready", "High resolution", "2 revisions"]
      },
      {
        name: "Logo Design Add-On",
        price: "US$15",
        features: ["Custom logo design", "Unique and professional", "High quality files", "3 revisions"]
      },
      {
        name: "Content Design Package",
        price: "US$7",
        features: ["Quotes and infographics", "Perfect for social media", "High quality", "2 revisions"]
      }
    ],
    addOns: ["Extra revision US$2", "Rush delivery US$5", "Source file US$5", "Social media kit US$5", "Stock images US$3"]
  },
  {
    id: "website",
    icon: Globe2,
    title: "Website Development Packages",
    short: "Starter websites, business sites, portfolio pages, blogs and e-commerce builds designed for results.",
    price: "From US$15",
    image: assets.website,
    highlights: ["Affordable prices", "Built for results", "Ongoing support"],
    packages: [
      {
        name: "Starter Website",
        price: "US$50",
        features: ["1 to 3 pages", "Mobile responsive", "Modern design", "Basic contact form", "Social media links", "1 revision"]
      },
      {
        name: "Business Website",
        price: "US$100",
        features: ["4 to 8 pages", "Mobile responsive", "Modern UI and UX design", "Contact form", "Basic SEO", "Social media links", "2 revisions"]
      },
      {
        name: "Advanced Website",
        price: "US$180",
        features: ["Up to 12 pages", "Mobile responsive", "Custom design", "Admin dashboard CMS", "Basic e-commerce setup", "SEO optimization", "3 revisions"]
      },
      {
        name: "E-Commerce Website",
        price: "US$250",
        features: ["Up to 20 pages", "Mobile responsive", "Custom design", "Unlimited products", "Payment integration", "SEO optimization", "4 revisions"]
      },
      {
        name: "Landing Page Website",
        price: "US$25",
        features: ["1 page", "Mobile responsive", "Contact form", "Social media links", "1 revision"]
      },
      {
        name: "Personal or Portfolio Website",
        price: "US$35",
        features: ["Up to 3 pages", "Mobile responsive", "Modern design", "Contact form", "2 revisions"]
      },
      {
        name: "Blog Website",
        price: "US$60",
        features: ["Up to 6 pages", "Mobile responsive", "Blog setup", "Basic SEO", "2 revisions"]
      },
      {
        name: "Non-Profit Website",
        price: "US$60",
        features: ["Up to 6 pages", "Mobile responsive", "Contact form", "Donation button", "2 revisions"]
      },
      {
        name: "One Page Website",
        price: "US$15",
        features: ["1 page", "Mobile responsive", "Basic info sections", "Contact button", "1 revision"]
      }
    ],
    addOns: [
      "Extra revision US$5",
      "Rush delivery US$10",
      "Content upload up to 10 pages US$10",
      "E-commerce extra features US$30",
      "Logo design US$15",
      "Monthly website maintenance US$25"
    ]
  },
  {
    id: "website-management",
    icon: Wrench,
    title: "Website Management",
    short: "Monthly website care, updates, performance checks, security support and ongoing maintenance.",
    price: "From $20/month",
    image: assets.websiteManagement,
    highlights: ["Keep it updated", "Keep it secure", "Keep it performing"],
    packages: [
      {
        name: "Basic Plan",
        price: "$20/month",
        features: ["Website updates text and images", "Minor bug fixes", "Monthly performance check", "Basic support"]
      },
      {
        name: "Standard Plan",
        price: "$35/month",
        features: ["Everything in Basic", "Weekly updates", "Speed optimization", "Backup management", "Security checks"]
      },
      {
        name: "Premium Plan",
        price: "$50/month",
        features: ["Everything in Standard", "Priority support", "Advanced performance optimization", "Regular content updates", "Full website monitoring"]
      }
    ],
    addOns: ["New page design $10", "Feature integration $20+", "SEO optimization $25", "Hosting or domain setup $15"]
  },
  {
    id: "apps",
    icon: Code2,
    title: "App Development & Programming",
    short: "Small coding tasks, web apps, mobile features, scripts, UI apps and API integrations.",
    price: "From $30",
    image: assets.apps,
    highlights: ["Clean code", "Fast delivery", "Secure and reliable"],
    packages: [
      {
        name: "Starter Package",
        price: "$30",
        features: ["Small coding tasks", "Bug fixes and debugging", "Simple scripts", "Basic UI apps"]
      },
      {
        name: "Standard Package",
        price: "$80",
        features: ["Full small applications", "Mobile or web app basic features", "Clean UI design", "API integration basic"]
      },
      {
        name: "Advanced Package",
        price: "$150+",
        features: ["Full-scale applications", "Mobile apps or web systems", "Backend and database integration", "Authentication systems", "API integrations", "Performance optimization"]
      }
    ],
    addOns: [
      "Admin dashboard $40",
      "Database design $30",
      "API development $40",
      "App deployment and setup $25",
      "Maintenance and updates from $20/month"
    ]
  },
  {
    id: "systems",
    icon: BriefcaseBusiness,
    title: "Business System Development",
    short: "Custom systems that manage operations, save time, and scale with dashboards, reports and automation.",
    price: "From $100+",
    image: assets.systems,
    highlights: ["Smart systems", "Secure systems", "On-time delivery"],
    packages: [
      {
        name: "Starter System",
        price: "$100+",
        features: ["Simple business system", "Basic dashboard", "Data entry and management", "Small business use"]
      },
      {
        name: "Standard System",
        price: "$250+",
        features: ["Full business management system", "User roles and authentication", "Dashboard and reports", "Database integration", "Custom features"]
      },
      {
        name: "Advanced System",
        price: "$500+",
        features: [
          "Fully customized enterprise system",
          "Advanced dashboards and analytics",
          "Multi-user access and permissions",
          "API integrations",
          "Automation features",
          "Scalable architecture"
        ]
      }
    ],
    addOns: ["Mobile app integration $80", "Cloud deployment $40", "Maintenance and updates from $30/month", "Extra features custom pricing"]
  },
  {
    id: "bots",
    icon: Bot,
    title: "Automation & Bot Development",
    short: "Chatbots, workflow automation, WhatsApp or Telegram integrations, dashboards and business automations.",
    price: "From $30",
    image: assets.bots,
    highlights: ["Save time", "Boost efficiency", "Improve accuracy"],
    packages: [
      {
        name: "Starter Bot",
        price: "$30",
        features: ["Simple automation scripts", "WhatsApp auto-replies basic", "Telegram bots simple commands", "Task automation scripts"]
      },
      {
        name: "Standard Bot",
        price: "$80",
        features: ["Advanced chatbot systems", "Business automation tools", "WhatsApp or Telegram integration", "Database connection", "Custom workflows"]
      },
      {
        name: "Advanced Automation System",
        price: "$150+",
        features: ["AI-powered chatbots", "Full business automation systems", "API integrations", "Multi-platform bots", "Dashboard control panel", "Scalable automation architecture"]
      }
    ],
    addOns: ["AI integration $50", "Web dashboard $40", "Hosting setup $20", "Maintenance from $20/month"]
  },
  {
    id: "tech",
    icon: Cpu,
    title: "Tech Setup For Businesses",
    short: "Business emails, hosting, Google Business Profile setup, website connection and full business tech setup.",
    price: "From $10",
    image: assets.tech,
    highlights: ["Professional business setup", "Fast and reliable service", "Everything ready to go online"],
    packages: [
      {
        name: "Basic Setup",
        price: "$10",
        features: ["Business email setup", "Google Business Profile setup", "Basic tech configuration"]
      },
      {
        name: "Standard Setup",
        price: "$25",
        features: ["Everything in Basic", "Domain and hosting setup", "Website connection setup", "Email integration for business use"]
      },
      {
        name: "Premium Setup",
        price: "$50+",
        features: ["Full business tech setup", "Website launch support", "Security setup basics", "Performance optimization", "Full system configuration"]
      }
    ],
    addOns: []
  },
  {
    id: "content",
    icon: Megaphone,
    title: "Content Management",
    short: "Monthly website updates, post publishing, banners, SEO support, reports and content strategy.",
    price: "From US$25/month",
    image: assets.content,
    highlights: ["Fast turnaround", "Quality service", "Ongoing support"],
    packages: [
      {
        name: "Basic",
        price: "US$25/month",
        features: ["Up to 4 content updates per month", "Text and image updates", "Blog post updates up to 2", "Basic SEO checks", "Monthly backup"]
      },
      {
        name: "Standard",
        price: "US$40/month",
        features: ["Up to 8 content updates per month", "Text, image and banner updates", "Blog post updates up to 4", "Basic SEO optimization", "Monthly backup", "Performance report"]
      },
      {
        name: "Premium",
        price: "US$60/month",
        features: [
          "Up to 15 content updates per month",
          "Text, image, banner and page updates",
          "Blog post updates up to 8",
          "On-page SEO optimization",
          "Monthly backup",
          "Performance report",
          "Content strategy support"
        ]
      },
      {
        name: "Ultimate",
        price: "US$90/month",
        features: [
          "Unlimited content updates",
          "Text, image, banner and page updates",
          "Unlimited blog post updates",
          "Advanced SEO optimization",
          "Monthly backup",
          "Performance and analytics report",
          "Content strategy and planning"
        ]
      }
    ],
    addOns: [
      "Extra content updates US$5 per update",
      "Blog writing US$10 per post",
      "Image design US$5 per image",
      "SEO audit US$15 per month",
      "Social media management US$20 per month",
      "E-commerce product management US$15 per month"
    ]
  },
  {
    id: "personal",
    icon: Layers3,
    title: "CV, Portfolio & Personal Branding",
    short: "CV design, cover letters, portfolio websites, LinkedIn setup and personal brand support for job seekers.",
    price: "From $5",
    image: assets.personal,
    highlights: ["Professional designs", "Fast turnaround", "Job-ready results"],
    packages: [
      {
        name: "Starter CV",
        price: "$5",
        features: ["Clean modern CV design", "Professional formatting", "PDF ready for submission"]
      },
      {
        name: "Standard Package",
        price: "$10",
        features: ["Custom CV design", "Cover letter included", "Optimized job application layout", "Editable files Word or PDF"]
      },
      {
        name: "Premium Package",
        price: "$20+",
        features: ["Premium CV design", "Cover letter and portfolio layout", "LinkedIn profile optimization", "Personal branding guidance", "Editable source files"]
      },
      {
        name: "Basic Portfolio",
        price: "From $30",
        features: ["Simple personal website", "Mobile responsive", "Professional showcase", "Up to 5 project highlights"]
      },
      {
        name: "Advanced Portfolio",
        price: "From $60+",
        features: ["Custom portfolio website", "Modern UI and UX design", "Unlimited projects", "Contact form and integrations", "Basic SEO setup"]
      }
    ],
    addOns: ["LinkedIn setup $10", "Personal logo $15", "Extra CV versions $5", "Portfolio updates $10"]
  }
];

function FlyerPlane({ url, index, activeIndex, total, onSelect }) {
  const texture = useLoader(TextureLoader, url);
  const angle = (index / total) * Math.PI * 2;
  const radius = 1.85;
  const isActive = index === activeIndex;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  return (
    <group position={[x, isActive ? 0.08 : -0.08, z]} rotation={[0, angle, 0]} scale={isActive ? 1.04 : 0.64}>
      <mesh onClick={() => onSelect(index)}>
        <planeGeometry args={[1.38, 1.96]} />
        <meshStandardMaterial map={texture} roughness={0.5} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0, -0.035]}>
        <boxGeometry args={[1.43, 2.01, 0.045]} />
        <meshStandardMaterial color="#05080d" roughness={0.42} metalness={0.55} />
      </mesh>
    </group>
  );
}

function FlyerSlideshow3D({ items }) {
  const group = useRef();
  const [activeIndex, setActiveIndex] = useState(0);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.18 + activeIndex * -0.12;
      group.current.rotation.x = Math.sin(t * 0.18) * 0.04;
    }
  });

  return (
    <group ref={group}>
      {items.map((service, index) => (
        <FlyerPlane
          key={service.id}
          url={service.image}
          index={index}
          activeIndex={activeIndex}
          total={items.length}
          onSelect={setActiveIndex}
        />
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
        <ringGeometry args={[1.44, 1.5, 96]} />
        <meshBasicMaterial color="#12d9ff" transparent opacity={0.48} />
      </mesh>
    </group>
  );
}

function HeroScene({ items }) {
  return (
    <Canvas camera={{ position: [0, 0.2, 6.1], fov: 44 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 4]} intensity={38} color="#12d9ff" />
      <pointLight position={[-3, -2, 2]} intensity={12} color="#ffffff" />
      <Suspense fallback={null}>
        <Stars radius={60} depth={28} count={420} factor={2.5} saturation={0} fade speed={0.25} />
        <FlyerSlideshow3D items={items} />
        <Html position={[0, -2.05, 0]} center className="scene-caption">
          Drag or click flyers
        </Html>
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.45} autoRotate autoRotateSpeed={0.55} />
    </Canvas>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = ["Services", "Packages", "Work", "Contact"];

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="ForgeGrid Studio home">
        <img src={assets.logo} alt="ForgeGrid Studio logo" />
        <span>ForgeGrid Studio</span>
      </a>
      <nav className={open ? "open" : ""}>
        {nav.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
            {item}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="https://wa.me/263788302692">
        <Smartphone size={16} />
        Talk to us
      </a>
      <button className="menu-button" type="button" aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero({ items }) {
  return (
    <section id="top" className="hero section-shell">
      <div className="hero-copy">
        <img className="hero-logo" src={assets.logo} alt="ForgeGrid Studio" />
        <h1>All nine ForgeGrid services, flyers, packages and prices in one place.</h1>
        <p>
          Design, websites, website management, apps, business systems, automation, tech setup, content management and personal branding
          are all searchable here with the exact flyer packages and price points.
        </p>
        <div className="hero-contact-panel">
          <div className="hero-contact-row">
            <span className="hero-contact-label">
              <Smartphone size={16} />
              WhatsApp
            </span>
            <a href="https://wa.me/263788302692">+263 788 302 692</a>
          </div>
          <div className="hero-contact-row">
            <span className="hero-contact-label">
              <Mail size={16} />
              Email
            </span>
            <a href="mailto:shawnmutogo5@gmail.com">shawnmutogo5@gmail.com</a>
          </div>
          <div className="hero-contact-row">
            <span className="hero-contact-label">
              <Globe2 size={16} />
              Website
            </span>
            <a href="https://www.forgegrid.studio">www.forgegrid.studio</a>
          </div>
        </div>
      </div>
      <div className="hero-stage" aria-label="Interactive 3D ForgeGrid service slideshow">
        <HeroScene items={items} />
      </div>
    </section>
  );
}

function ServiceCard({ service, active, onSelect }) {
  const Icon = service.icon;

  return (
    <button
      className={`service-card ${active ? "active" : ""}`}
      style={{ "--accent": "#12d9ff" }}
      type="button"
      onClick={() => onSelect(service.id)}
    >
      <span className="service-icon">
        <Icon size={24} />
      </span>
      <span className="service-card-copy">
        <strong>{service.title}</strong>
        <small>{service.short}</small>
      </span>
      <span className="service-price">{service.price}</span>
    </button>
  );
}

function Services({ allServices, filteredServices, query, onQueryChange }) {
  const [activeId, setActiveId] = useState(filteredServices[0]?.id ?? allServices[0].id);

  useEffect(() => {
    if (!filteredServices.length) {
      return;
    }
    if (!filteredServices.some((service) => service.id === activeId)) {
      setActiveId(filteredServices[0].id);
    }
  }, [activeId, filteredServices]);

  const active = filteredServices.find((service) => service.id === activeId) ?? filteredServices[0] ?? allServices[0];

  return (
    <section id="services" className="services section-shell">
      <div className="section-heading">
        <h2>Search the full ForgeGrid service catalog.</h2>
        <p>Every service flyer in the folder is represented here with packages, prices and add-ons written into the website.</p>
      </div>

      <div className="service-toolbar">
        <label className="service-search" htmlFor="service-search">
          <Search size={18} />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search services, packages, pricing, SEO, bots, websites, CVs..."
          />
        </label>
        <p className="service-results">
          {filteredServices.length} of {allServices.length} services showing
        </p>
      </div>

      {!filteredServices.length ? (
        <div className="service-empty">
          <h3>No service matched that search.</h3>
          <p>Try words like `website`, `automation`, `SEO`, `branding`, `dashboard`, `CV`, or `maintenance`.</p>
        </div>
      ) : (
        <div className="service-layout">
          <div className="service-list">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} active={service.id === active.id} onSelect={setActiveId} />
            ))}
          </div>
          <article className="service-preview" style={{ "--accent": "#12d9ff" }}>
            <div className="preview-media" style={{ backgroundImage: `url(${active.image})` }}>
              <img src={active.image} alt={`${active.title} ForgeGrid package preview`} />
            </div>
            <div className="preview-copy">
              <div className="preview-title">
                <active.icon size={28} />
                <h3>{active.title}</h3>
              </div>
              <p>{active.short}</p>
              <div className="preview-highlights">
                {active.highlights.map((highlight) => (
                  <span key={highlight}>{highlight}</span>
                ))}
              </div>
              <div className="preview-package-grid">
                {active.packages.slice(0, 4).map((pack) => (
                  <article key={`${active.id}-${pack.name}`} className="preview-package">
                    <div className="preview-package-head">
                      <strong>{pack.name}</strong>
                      <span>{pack.price}</span>
                    </div>
                    <ul>
                      {pack.features.slice(0, 3).map((feature) => (
                        <li key={feature}>
                          <Check size={15} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              {active.addOns.length > 0 ? (
                <div className="addon-chips">
                  {active.addOns.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              ) : null}
              <a className="inline-link" href={`https://wa.me/263788302692?text=${encodeURIComponent(`Hi ForgeGrid Studio, I want to ask about ${active.title}.`)}`}>
                Ask about {active.title}
                <ChevronRight size={18} />
              </a>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}

function Packages({ filteredServices }) {
  return (
    <section id="packages" className="packages section-shell">
      <div className="section-heading compact">
        <h2>All services, packages and prices.</h2>
        <p>The full written price list from the flyers, including the extra website services that were previously missing.</p>
      </div>
      {!filteredServices.length ? (
        <div className="service-empty">
          <h3>No packages to show for that search.</h3>
          <p>Clear or change the search to bring the matching service price cards back into view.</p>
        </div>
      ) : (
        <div className="directory-grid">
          {filteredServices.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.id} className="directory-card">
                <div className="directory-image">
                  <img src={service.image} alt={`${service.title} flyer`} />
                </div>
                <div className="directory-body">
                  <div className="directory-title">
                    <span className="directory-icon">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.short}</p>
                    </div>
                  </div>
                  <p className="directory-starting">{service.price}</p>
                  <div className="directory-packages">
                    {service.packages.map((pack) => (
                      <article key={`${service.id}-${pack.name}`} className="directory-package-row">
                        <div className="directory-package-head">
                          <strong>{pack.name}</strong>
                          <span>{pack.price}</span>
                        </div>
                        <ul>
                          {pack.features.map((feature) => (
                            <li key={feature}>
                              <Check size={14} />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                  {service.addOns.length > 0 ? (
                    <div className="directory-addons">
                      {service.addOns.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function WorkGallery({ items }) {
  const [current, setCurrent] = useState(0);
  const selected = items[current];

  return (
    <section id="work" className="work section-shell">
      <div className="section-heading">
        <h2>All nine service flyers in the site.</h2>
        <p>Browse the full flyer set one by one. The gallery and 3D hero both use the same nine service images from the folder.</p>
      </div>
      <div className="work-stage">
        <div className="work-viewport">
          <img src={selected.image} alt={`${selected.title} artwork`} />
        </div>
        <div className="work-controls">
          {items.map((service, index) => {
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                className={index === current ? "selected" : ""}
                onClick={() => setCurrent(index)}
                aria-label={`Show ${service.title}`}
              >
                <Icon size={18} />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["Discover", "We clarify the business goal, audience, workflow and which of the nine services fit best."],
    ["Package", "We match you to the right package, add-ons and pricing based on the flyer options."],
    ["Build", "The website, design, app, system, bot or setup is delivered with the agreed scope."],
    ["Support", "Maintenance, updates and ongoing help keep the work performing after launch."]
  ];

  return (
    <section className="process section-shell">
      <div className="process-panel">
        {steps.map(([title, body], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact section-shell">
      <div className="contact-copy">
        <h2>Let's bring your idea to life.</h2>
        <p>
          Message ForgeGrid Studio with the service you found in the catalog and we can quote the right package, add-ons and next steps.
        </p>
        <div className="contact-actions">
          <a className="primary-button" href="https://wa.me/263788302692">
            <Smartphone size={18} />
            WhatsApp +263 788 302 692
          </a>
          <a className="secondary-button" href="mailto:shawnmutogo5@gmail.com">
            <Mail size={18} />
            shawnmutogo5@gmail.com
          </a>
        </div>
      </div>
      <div className="contact-card">
        <div className="pulse-dot" />
        <h3>Ready-to-launch toolkit</h3>
        <ul>
          <li><Globe2 size={17} /> Websites and hosting</li>
          <li><ShieldCheck size={17} /> Secure systems</li>
          <li><Zap size={17} /> Automation workflows</li>
          <li><CalendarCheck size={17} /> Ongoing support</li>
          <li><Wrench size={17} /> Maintenance and updates</li>
        </ul>
        <a href="https://www.forgegrid.studio" className="website-link">
          www.forgegrid.studio
          <ExternalLink size={16} />
        </a>
      </div>
    </section>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredServices = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    if (!term) {
      return services;
    }

    return services.filter((service) => {
      const haystack = [
        service.title,
        service.short,
        service.price,
        ...service.highlights,
        ...service.addOns,
        ...service.packages.flatMap((pack) => [pack.name, pack.price, ...pack.features])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [deferredQuery]);

  return (
    <>
      <Header />
      <main>
        <Hero items={services} />
        <Services allServices={services} filteredServices={filteredServices} query={query} onQueryChange={setQuery} />
        <Packages filteredServices={filteredServices} />
        <WorkGallery items={services} />
        <Process />
        <Contact />
      </main>
      <footer>
        <span>ForgeGrid Studio</span>
        <span>9 services. Packages. Prices.</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
