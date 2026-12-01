import { PROJECTS, LANGUAGES, ME } from "../../content";
import { LANGUAGES_ES, ME_ES } from "../../content.es";
import { CV_SKILLS } from "./cvSkills";

export type CvLang = "en" | "es";
type Bilingual = { en: string; es: string };
type CvProjectCopy = { role: Bilingual; blurb: Bilingual };

// User-approved project reference months; not necessarily launch dates.
const PROJECT_MONTHS: Record<string, Bilingual> = {
  digeart: { en: "Feb 2026", es: "Feb 2026" },
  tonydecay: { en: "Feb 2026", es: "Feb 2026" },
  civiclick: { en: "Aug 2026", es: "Ago 2026" },
  silverback: { en: "Mar 2026", es: "Mar 2026" },
  brisol: { en: "Oct 2026", es: "Oct 2026" },
  ecolution: { en: "Mar 2025", es: "Mar 2025" },
};
const PROJECT_ORDER = ["digeart", "tonydecay", "civiclick", "silverback", "brisol", "ecolution"] as const;
const PROJECT_COPY: Record<(typeof PROJECT_ORDER)[number], CvProjectCopy> = {
  digeart: {
    role: { en: "Independent web application", es: "Aplicación web independiente" },
    blurb: {
      en: "Music discovery platform built with Next.js, Supabase and the YouTube API. Catalog of 70,000+ tracks, sets and samples from 200+ approved channels, with automated updates, an integrated player and user-created playlists.",
      es: "Plataforma de descubrimiento musical desarrollada con Next.js, Supabase y la API de YouTube. Catálogo de más de 70.000 pistas, sets y samples de 200+ canales aprobados, con actualización automatizada, reproductor integrado y playlists de usuarios.",
    },
  },
  tonydecay: {
    role: { en: "E-commerce and visual identity", es: "E-commerce e identidad visual" },
    blurb: {
      en: "Designed the artist's visual identity and developed an online store with Next.js, Supabase and PayPal payment integration. Built a custom dashboard for managing orders and shipments.",
      es: "Diseño de identidad visual y desarrollo de la tienda online del artista con Next.js, Supabase e integración de pagos PayPal. Panel personalizado para gestionar pedidos y envíos.",
    },
  },
  civiclick: {
    role: { en: "Frontend prototyping", es: "Prototipado frontend" },
    blurb: {
      en: "Responsive design and frontend prototype development for a civic engagement SaaS platform, using HTML, CSS and JavaScript for Design In DC.",
      es: "Diseño responsive y desarrollo de un prototipo frontend para una plataforma SaaS de participación ciudadana, con HTML, CSS y JavaScript para Design In DC.",
    },
  },
  silverback: {
    role: { en: "Shopify e-commerce", es: "E-commerce en Shopify" },
    blurb: {
      en: "Designed and developed a Shopify storefront for a martial arts apparel brand. Created custom layouts with Liquid, CSS and JavaScript and improved responsive navigation.",
      es: "Diseño y desarrollo de una tienda Shopify para una marca de ropa de artes marciales. Personalización con Liquid, CSS y JavaScript, y mejoras de navegación responsive.",
    },
  },
  brisol: {
    role: { en: "WordPress design and technical support", es: "Diseño y soporte técnico en WordPress" },
    blurb: {
      en: "Website design and technical support for a solar energy company using WordPress. Redesigned pages and integrated forms, alongside website recovery, database troubleshooting and security improvements.",
      es: "Diseño y soporte técnico del sitio WordPress de una empresa de energía solar. Rediseño de páginas e integración de formularios, además de recuperación del sitio, resolución de incidencias en la base de datos y mejoras de seguridad.",
    },
  },
  ecolution: {
    role: { en: "Web design and development", es: "Diseño y desarrollo web" },
    blurb: {
      en: "Designed and developed a website for an Australian solar energy company using WordPress and Elementor, covering navigation structure, page design and content organization.",
      es: "Diseño y desarrollo del sitio web de una empresa australiana de energía solar con WordPress y Elementor, incluyendo la estructura de navegación, el diseño de páginas y la organización de contenidos.",
    },
  },
};

export function getCvData(lang: CvLang) {
  const es = lang === "es";
  const pick = (value: Bilingual) => value[lang];
  const work = PROJECT_ORDER.map((slug) => {
    const project = PROJECTS.find((item) => item.slug === slug);
    if (!project) throw new Error(`Missing CV project: ${slug}`);
    const url = project.url;
    return {
      slug, title: project.title, year: PROJECT_MONTHS[slug]?.[lang] ?? String(project.year), url,
      host: url ? new URL(url).host.replace(/^www\./, "") : "",
      role: pick(PROJECT_COPY[slug].role),
      blurb: pick(PROJECT_COPY[slug].blurb),
    };
  });
  const jobs = [
    {
      title: es ? "Desarrollador web y diseñador" : "Web Developer & Designer",
      company: es ? "Trabajo para clientes" : "Client work",
      period: es ? "2020 - Presente" : "2020 - Present",
      blurb: es
        ? "Diseño independiente desde 2020, con desarrollo web desde 2023. Diseño y desarrollo de sitios web, tiendas online y productos digitales, desde UI/UX hasta integración de servicios, despliegue y mantenimiento."
        : "Independent design since 2020, expanding into web development in 2023. Deliver websites, e-commerce platforms and digital products for clients, covering UI/UX, development, integrations, deployment and maintenance.",
    },
    {
      title: es ? "Diseñador UI" : "UI Designer",
      company: es ? "Trabajo para Design In DC" : "Client work for Design In DC",
      period: "2025 - 2026",
      blurb: es
        ? "Colaboración con el equipo de la agencia en proyectos web para clientes, entregando interfaces responsive, prototipos interactivos y diseños preparados para desarrollo."
        : "Collaborated with an agency team on client-facing web projects, delivering responsive interfaces, interactive prototypes and development-ready designs.",
    },
  ];
  const skills = CV_SKILLS.map((group) => ({ label: es ? group.labelEs : group.label, items: es ? group.itemsEs : group.items }));
  const education = [
    {
      title: es ? "Desarrollo Full Stack - Python" : "Full Stack Development - Python",
      school: es ? "Coding Dojo LATAM (actualmente Skillnest)" : "Coding Dojo LATAM (now Skillnest)",
      lines: [es ? "Feb 2023 - Jun 2023 · Certificado de finalización" : "Feb 2023 - Jun 2023 · Certificate of completion"],
    },
    {
      title: es ? "Estudios universitarios" : "University Studies",
      school: "Universidad Peruana de Ciencias Aplicadas (UPC)",
      lines: es ? ["Estudios en Producción Musical (2018 - 2023)", "Estudios en Ingeniería Industrial (2013 - 2017)"] : ["Studies in Music Production (2018 - 2023)", "Studies in Industrial Engineering (2013 - 2017)"],
    },
  ];
  const languages = LANGUAGES.map((entry, index) => {
    const translation = es ? LANGUAGES_ES[entry.lang] : undefined;
    const name = translation?.lang ?? entry.lang;
    return `${es && index > 0 ? name.toLowerCase() : name} (${(translation?.level ?? entry.level).toLowerCase()})`;
  }).join(", ") + ".";
  return {
    name: ME.name, email: ME.email, location: ME.location,
    phone: "+51 990 028 077", phoneHref: "+51990028077",
    role: es ? ME_ES.role : ME.role, summary: es ? ME_ES.summary : ME.summary,
    github: ME.socials.github, linkedin: ME.socials.linkedin,
    work, jobs, skills, education, languages,
    headings: {
      work: es ? "Proyectos seleccionados" : "Selected Projects",
      experience: es ? "Experiencia profesional" : "Professional Experience",
      skills: es ? "Habilidades" : "Skills", education: es ? "Formación" : "Education", languages: es ? "Idiomas" : "Languages",
    },
  };
}
