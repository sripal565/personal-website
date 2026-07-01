type LinkItem = {
  label: string;
  href: string;
};

type Experience = {
  company: string;
  role: string;
  meta: string;
  description: string;
};

type Project = {
  name: string;
  description: string;
};

const links: LinkItem[] = [
  { label: "Resume", href: "/resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/srikar-palani/" },
  { label: "Email", href: "mailto:srik.palani@gmail.com" }
];

const experiences: Experience[] = [
  {
    company: "Meta",
    role: "Software Engineering Intern",
    meta: "RecSys Inference Serving · Menlo Park · 2026",
    description:
      "Built deterministic tooling for SEV hypothesis validation across ML inference serving infrastructure. The tool turns declarative JSON specs into reproducible analysis pipelines over production telemetry, replacing non-deterministic agentic workflows."
  },
  {
    company: "Amazon Web Services",
    role: "Software Development Intern",
    meta: "Infrastructure Security · Seattle · 2025",
    description:
      "Built and deployed a production platform for network visibility and access control across Amazon's global infrastructure, with Python backend APIs and a React topology visualization interface."
  },
  {
    company: "Infocrunch",
    role: "Software Development Intern",
    meta: "Remote · 2024",
    description:
      "Built Flutter, React, and FastAPI tools supporting workforce management across 3,500+ rural banks."
  }
];

const projects: Project[] = [
  {
    name: "UNIX-like RISC-V Operating System",
    description:
      "Implemented virtual memory, demand paging, system calls, user/kernel isolation, a custom filesystem, VIRTIO-backed storage, preemptive scheduling, and pipes."
  },
  {
    name: "GPU-Accelerated Convolution",
    description:
      "Optimized CUDA convolution kernels with Tensor Cores, shared memory, warp tiling, and fused operations on NVIDIA A40 GPUs."
  }
];

const skills = [
  "C++",
  "Python",
  "C",
  "Java",
  "SystemVerilog",
  "RISC-V Assembly",
  "TypeScript",
  "AWS",
  "CUDA",
  "React",
  "Next.js",
  "FastAPI",
  "PostgreSQL"
];

function Section({
  label,
  children,
  delay = "0ms"
}: {
  label: string;
  children: React.ReactNode;
  delay?: string;
}) {
  return (
    <section
      className="section-enter border-t border-neutral-200 py-10 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-10 sm:py-12"
      style={{ animationDelay: delay }}
    >
      <h2 className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-neutral-500 sm:mb-0">
        {label}
      </h2>
      <div>{children}</div>
    </section>
  );
}

function ExperienceItem({ company, role, meta, description }: Experience) {
  return (
    <article className="quiet-row grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <div>
        <h3 className="font-medium text-neutral-950">{company}</h3>
        <p className="mt-1 text-sm leading-6 text-neutral-500">{role}</p>
      </div>
      <div>
        <p className="text-sm leading-6 text-neutral-500">{meta}</p>
        <p className="mt-3 leading-7 text-neutral-700">{description}</p>
      </div>
    </article>
  );
}

function ProjectItem({ name, description }: Project) {
  return (
    <article className="quiet-row py-5 first:pt-0 last:pb-0">
      <h3 className="font-medium text-neutral-950">{name}</h3>
      <p className="mt-3 leading-7 text-neutral-700">{description}</p>
    </article>
  );
}

function TextLink({ label, href }: LinkItem) {
  return (
    <a href={href} className="text-link text-neutral-950">
      {label}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white px-5 py-10 text-neutral-950 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="intro-enter pb-16 sm:pb-20">
          <p className="text-xl font-medium tracking-tight text-neutral-950">
            Srikar Palani
          </p>
          <p className="mt-1 flex items-center gap-3 text-sm lowercase tracking-wide text-neutral-500">
            software engineer
            <span aria-hidden="true" className="name-rule" />
          </p>

          <p className="mt-12 max-w-2xl text-[1.35rem] leading-9 tracking-[-0.01em] text-neutral-900 sm:text-2xl sm:leading-10">
            I&apos;m studying Computer Engineering at UIUC and building systems
            across infrastructure, reliability, and ML serving. Recently, I
            worked on deterministic incident-analysis tooling for Meta&apos;s
            RecSys inference serving team and production network visibility
            systems at AWS.
          </p>

          <nav
            aria-label="Primary links"
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm"
          >
            {links.map((link) => (
              <TextLink key={link.label} {...link} />
            ))}
          </nav>
        </header>

        <Section label="Experience" delay="120ms">
          <div className="divide-y divide-neutral-200">
            {experiences.map((experience) => (
              <ExperienceItem key={experience.company} {...experience} />
            ))}
          </div>
        </Section>

        <Section label="Projects" delay="220ms">
          <div className="divide-y divide-neutral-200">
            {projects.map((project) => (
              <ProjectItem key={project.name} {...project} />
            ))}
          </div>
        </Section>

        <Section label="Skills" delay="320ms">
          <p className="leading-7 text-neutral-700">{skills.join(", ")}</p>
        </Section>

        <footer className="border-t border-neutral-200 py-8 text-sm text-neutral-500">
          <p>Srikar Palani · 2026</p>
        </footer>
      </div>
    </main>
  );
}
