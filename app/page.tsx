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
    meta: "ML Inference Platform Efficiency · Menlo Park, CA · June–August 2026",
    description:
      "Built a production ML inference reliability platform across tens of thousands of serving jobs, reducing investigations from days or weeks to approximately 30 minutes. Architected a deterministic execution engine for AI-generated studies with schema validation, provenance caching, race-safe concurrency, and asynchronous scheduling. Developed LLM-agent workflows with 91% precision and 100% recall on routing evaluation, productionizing 876 runs and approximately 1.47 million classifications in two weeks."
  },
  {
    company: "Amazon Web Services",
    role: "Software Development Intern",
    meta: "Infrastructure Security · Seattle, WA · May–August 2025",
    description:
      "Built and deployed a production infrastructure-security platform managing millions of network devices across Amazon's global infrastructure. Designed serverless Python APIs with AWS Lambda, API Gateway, and Neptune to automate ACL validation, access-path verification, and role-based authorization."
  },
  {
    company: "Infocrunch",
    role: "Software Development Intern",
    meta: "Remote · June–August 2024",
    description:
      "Built production Flutter and React applications and a FastAPI/PostgreSQL data pipeline supporting workforce management across 3,500+ rural banks, including attendance, transaction, account, and payout tracking."
  }
];

const projects: Project[] = [
  {
    name: "GPT-2 Language Model from Scratch (PyTorch)",
    description:
      "Implementing a decoder-only transformer from first principles, including causal multi-head self-attention and autoregressive generation. Building a training pipeline with tokenization, AdamW, learning-rate scheduling, gradient accumulation, mixed precision, and checkpointing. Developing and benchmarking KV caching and batched decoding to study latency, throughput, and memory tradeoffs."
  },
  {
    name: "High-Performance ML Kernels (CUDA, Tensor Cores)",
    description:
      "Implemented CUDA WMMA convolution kernels using TF32 Tensor Cores on NVIDIA A40 GPUs. Fused convolution operations and optimized global-memory access, shared-memory tiling, warp execution, and thread-block decomposition to improve GPU throughput."
  },
  {
    name: "UNIX-like RISC-V Operating System",
    description:
      "Built a Unix-like RISC-V operating system with virtual memory, demand paging, system calls, ELF loading, and user/kernel isolation. Developed a block-based filesystem with caching and VIRTIO-backed storage, plus preemptive scheduling, context switching, pipes, and inter-process communication."
  }
];

const skills = [
  { label: "Languages", description: "Python, C++, C, Java" },
  {
    label: "ML / Systems",
    description:
      "PyTorch, CUDA, Tensor Cores, Pandas, OpenCV, Linux, Parallel Programming, Git"
  },
  {
    label: "Infrastructure",
    description:
      "AWS (Lambda, API Gateway, Neptune, CDK, CloudFormation, S3, VPC, IAM), FastAPI, PostgreSQL"
  }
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
            I&apos;m studying at the University of Illinois Urbana-Champaign and
            building systems across machine learning, infrastructure, and
            reliability. Recently, I built a production ML inference reliability
            platform at Meta and infrastructure-security systems at AWS.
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

        <Section label="Education" delay="320ms">
          <h3 className="font-medium text-neutral-950">
            University of Illinois Urbana-Champaign
          </h3>
          <p className="mt-1 text-sm leading-6 text-neutral-500">
            Champaign, IL · May 2027
          </p>
          <p className="mt-3 leading-7 text-neutral-700">
            M.S. in Computer Science
            <br />
            B.S. in Computer Engineering · GPA: 3.81/4.0
          </p>
          <p className="mt-3 leading-7 text-neutral-700">
            Coursework: Distributed Systems, High Performance
            Parallel Computing, Applied Machine Learning, Compilers, Parallel Programming, Operating
            Systems, Networking,  
          </p>
          <p className="mt-3 leading-7 text-neutral-700">
            Honors: James Scholar, Dean&apos;s List
          </p>
        </Section>

        <Section label="Skills" delay="420ms">
          <dl className="space-y-4">
            {skills.map((skill) => (
              <div key={skill.label}>
                <dt className="font-medium text-neutral-950">{skill.label}</dt>
                <dd className="mt-1 leading-7 text-neutral-700">
                  {skill.description}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <footer className="border-t border-neutral-200 py-8 text-sm text-neutral-500">
          <p>Srikar Palani · 2026</p>
        </footer>
      </div>
    </main>
  );
}
