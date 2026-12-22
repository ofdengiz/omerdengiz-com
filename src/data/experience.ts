/**
 * experience.ts: professional history and education.
 *
 * SOURCE OF TRUTH: Omer_Dengiz_Resume.pdf (revision 2026-09-23), transcribed
 * verbatim: including the Interac bullets, which were reworded for the
 * Canadian market and then carried back into the PDF so both surfaces read
 * identically. Verified by extracting the PDF text and diffing it against
 * this file.
 *
 * The rule: the site and the resume must never make different claims, and
 * should not even use different words. If you edit a bullet here, regenerate
 * the PDF in the same sitting: see the resume workflow in README.md.
 *
 * Shape notes:
 *   - `start` / `end` are display strings because the resume shows "Sep 2025",
 *     not an ISO timestamp. `startISO` / `endISO` drive <time> and sorting.
 *   - `end: null` means current.
 */

export interface Role {
  title: string;
  org: string;
  location: string;
  start: string;
  end: string | null;
  /** ISO yyyy-mm for machine-readable <time> and sorting. */
  startISO: string;
  endISO: string | null;
  /** Resume bullets, verbatim. */
  bullets: string[];
  /** Short tech list surfaced as mono labels. Drawn from the bullets only. */
  stack?: string[];
}

export interface Education {
  credential: string;
  institution: string;
  location: string;
  end: string;
  endISO: string;
  /**
   * True once the credential has actually been conferred. Drives past-tense
   * framing ("Graduated") rather than an ambiguous bare date, which reads as
   * "expected" to a recruiter scanning quickly.
   */
  conferred?: boolean;
  /** Honours and marks exactly as the resume states them. */
  marks?: string[];
  description?: string;
  /** Broad subject areas: deliberately not tool-specific. */
  areas?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  /**
   * Validity window, when the credential has one.
   *
   * Stated rather than omitted: AWS certifications expire after three years,
   * and presenting one with no date implies it is current indefinitely. The
   * resume qualifies them, so the site must too. A recruiter comparing the
   * two should not find the site making the stronger claim.
   */
  validity?: string;
  /**
   * 'course' for training that carries a certification's name without being
   * one. Cisco's "CCNA: Switching, Routing and Wireless Essentials" is a
   * Networking Academy course, not the CCNA exam; listing it beside the AWS
   * certifications unmarked would read as the stronger claim.
   */
  kind?: 'course';
  /** Verification URL if one exists. */
  href?: string;
}

/* -------------------------------------------------------------------------- */

export const roles: Role[] = [
  {
    title: 'System Engineering Intern',
    org: 'Interac Corp.',
    location: 'Toronto, ON',
    start: 'Sep 2025',
    end: 'Dec 2025',
    startISO: '2025-09',
    endISO: '2025-12',
    bullets: [
      'Monitored distributed systems and triaged incidents through ServiceNow alongside senior engineers, documenting resolutions.',
      'Built a Python proof of concept that extracts device inventory from vendor APIs against a validation schema, laying the groundwork to retire manual tracking.',
      'Maintained internal runbooks and wiki procedures, shortening onboarding for new team members.',
    ],
    stack: ['Python', 'REST APIs', 'ServiceNow', 'Runbooks'],
  },
  {
    title: 'DevOps Engineer',
    org: 'Nioyatech LLC',
    location: 'Remote from Ottawa, ON (US-based employer)',
    start: 'Nov 2022',
    end: 'May 2024',
    startISO: '2022-11',
    endISO: '2024-05',
    // Ansible leads, matching the resume: configuration management is the
    // closest thing in this role to the operations work being targeted.
    bullets: [
      'Authored Ansible playbooks and roles for configuration, patching and compliance baselines across 30+ Linux servers.',
      'Provisioned three multi-tier AWS environments (VPC, EC2, RDS, EKS) with Terraform and CloudFormation.',
      'Built Jenkins CI/CD pipelines for 20+ microservices with zero-downtime releases to Kubernetes.',
      'Set up Prometheus and Grafana monitoring and traced failing pods and database connections through logs and metrics.',
    ],
    stack: ['AWS', 'Terraform', 'CloudFormation', 'Ansible', 'Jenkins', 'Kubernetes', 'Prometheus', 'Grafana'],
  },
];

export const education: Education[] = [
  {
    credential: 'Computer Systems Technician – Networking',
    institution: 'Algonquin College',
    location: 'Ottawa, ON',
    end: 'Apr 2026',
    endISO: '2026-04',
    conferred: true,
    marks: ['Graduated with Honours', 'GPA 3.75 / 4.0'],
    description:
      'Two-year diploma covering enterprise networking, systems and server administration, virtualization and storage, cloud infrastructure, scripting and automation, and information security.',
    areas: [
      'Routing & Switching',
      'Network Security',
      'Windows & Linux Admin',
      'Virtualization',
      'Cloud Infrastructure',
      'Scripting & Automation',
      'Databases',
    ],
  },
  {
    credential: 'Bachelor of Arts, Chinese Language',
    institution: 'Nanjing University',
    location: 'Nanjing, China',
    end: 'Jun 2016',
    endISO: '2016-06',
    conferred: true,
    description:
      'Four-year immersive program in Mandarin Chinese language, literature, and culture, building the communication skills that support work across multicultural engineering and operations teams.',
  },
];

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    validity: 'Aug 2023 – Aug 2026, expired',
    // href: 'https://www.credly.com/badges/...',   ← add verification link
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    validity: 'Jul 2023 – Jul 2026, expired',
    // href: 'https://www.credly.com/badges/...',
  },
  {
    name: 'CCNA: Switching, Routing and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    kind: 'course',
  },
];

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Turkish', level: 'Native' },
  { name: 'Mandarin Chinese', level: 'Fluent (HSK 6)' },
];
