import {
  Mail,
  Phone,
  MapPin,
  Globe,
  User,
  Briefcase,
  Folder,
  Award,
  GraduationCap,
  Languages,
  Settings,
} from "lucide-react";
import Image from "next/image";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "Redux Toolkit",
  "Responsive Design",
  "Problem Solving",
];

const projects = [
  {
    title: "E-Commerce Website",
    stack: "Next.js, TypeScript, Tailwind CSS, Redux Toolkit",
    desc: "A modern e-commerce platform with product search, cart, authentication, and secure checkout.",
    link: "github.com/masudrana921/ecommerce",
  },
  {
    title: "Portfolio Website",
    stack: "Next.js, Tailwind CSS, Framer Motion",
    desc: "Personal portfolio website to showcase projects, skills, and experience.",
    link: "github.com/masudrana921/portfolio",
  },
  {
    title: "Task Management App",
    stack: "React.js, Firebase, Tailwind CSS",
    desc: "A task management application with authentication, CRUD operations, and real-time updates.",
    link: "github.com/masudrana921/task-manager",
  },
];

export default function CVPage() {
  return (
    <main className="min-h-screen bg-slate-200 px-4 py-10 text-slate-900">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-xl bg-white shadow-2xl md:grid-cols-[330px_1fr]">
        {/* Left Sidebar */}
        <aside className="bg-[#06233d] p-8 text-white">
          <div className="mb-8 text-center">
            <div className="relative mx-auto mb-6 h-40 w-40 overflow-hidden rounded-full border-4 border-white/80 bg-slate-300">
              <Image
                src="/image/ed.jpeg"
                alt="Masud Hossain"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>

            <h1 className="text-3xl font-extrabold uppercase tracking-wide">
              Masud Hossain
            </h1>
            <p className="mt-2 text-lg font-bold uppercase text-sky-400">
              Frontend Developer
            </p>
          </div>

          <SidebarSection title="Contact" icon={<User />}>
            <Info icon={<Phone />} text="+880 1709 619193" />
            <Info icon={<Mail />} text="masud921@gmail.com" />
            <Info icon={<MapPin />} text="Dhaka, Bangladesh" />
            <Info icon={<Globe />} text="masudhossain.dev" />
            <Info icon={<Globe />} text="github.com/masudrana921" />
          </SidebarSection>

          <SidebarSection title="Skills" icon={<Settings />}>
            <div className="space-y-3">
              {skills.map((skill, index) => (
                <div key={skill}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{skill}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15">
                    <div
                      className="h-2 rounded-full bg-sky-400"
                      style={{ width: `${90 - index * 4}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SidebarSection>

          <SidebarSection title="Tools & Technologies" icon={<Settings />}>
            <p className="leading-8 text-white/90">
              VS Code · Git · GitHub · ESLint · Prettier · Figma · Postman ·
              Chrome DevTools · Vercel · Netlify
            </p>
          </SidebarSection>

          <SidebarSection title="Education" icon={<GraduationCap />}>
            <h3 className="font-bold">B.Sc. in Computer Science</h3>
            <p className="mt-1 italic text-white/80">
              National University, Bangladesh
            </p>
            <p className="mt-1 text-sky-400">2020 - 2024</p>
          </SidebarSection>

          <SidebarSection title="Languages" icon={<Languages />}>
            <div className="flex justify-between">
              <span>Bangla</span>
              <span>Native</span>
            </div>
            <div className="flex justify-between">
              <span>English</span>
              <span>Professional</span>
            </div>
          </SidebarSection>
        </aside>

        {/* Right Content */}
        <section className="p-8 md:p-10">
          <ContentSection title="About Me" icon={<User />}>
            <p className="leading-8 text-slate-700">
              Motivated and detail-oriented Frontend Developer with a strong
              foundation in building responsive, user-friendly, and modern web
              applications. Passionate about clean code, performance, and
              delivering great user experiences.
            </p>
          </ContentSection>

          <ContentSection title="Experience" icon={<Briefcase />}>
            <TimelineItem
              date="Jan 2024 - Present"
              title="Frontend Developer"
              company="Freelance (Remote)"
              points={[
                "Developed responsive and interactive websites using Next.js, React, and Tailwind CSS.",
                "Converted Figma designs into pixel-perfect UI.",
                "Optimized performance and improved user experience.",
                "Collaborated with clients to deliver high-quality solutions.",
              ]}
            />

            <TimelineItem
              date="Aug 2023 - Dec 2023"
              title="Frontend Developer Intern"
              company="Programming Hero (Remote)"
              points={[
                "Built and maintained web applications using React.js.",
                "Worked on real-world projects and improved code quality.",
                "Learned frontend best practices for production projects.",
              ]}
            />
          </ContentSection>

          <ContentSection title="Projects" icon={<Folder />}>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.title}>
                  <h3 className="text-lg font-extrabold">{project.title}</h3>
                  <p className="mt-1 font-bold text-blue-700">
                    {project.stack}
                  </p>
                  <p className="mt-2 leading-7 text-slate-700">
                    {project.desc}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-blue-700">
                    <Globe className="h-4 w-4" />
                    {project.link}
                  </p>
                </div>
              ))}
            </div>
          </ContentSection>

          <ContentSection title="Certifications" icon={<Award />}>
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              <li>Meta Front-End Developer Professional Certificate</li>
              <li>JavaScript Algorithms and Data Structures</li>
              <li>React - The Complete Guide</li>
              <li>Next.js & React - Complete Guide</li>
            </ul>
          </ContentSection>
        </section>
      </div>
    </main>
  );
}

function SidebarSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-white/20 py-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-extrabold uppercase">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#06233d] [&_svg]:h-5 [&_svg]:w-5">
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function Info({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <p className="mb-3 flex items-center gap-3 text-sm text-white/90">
      <span className="[&_svg]:h-4 [&_svg]:w-4">{icon}</span>
      <span className="break-all">{text}</span>
    </p>
  );
}

function ContentSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-slate-300 py-6 first:pt-0 last:border-b-0">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-extrabold uppercase text-[#06233d]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#06233d] text-white [&_svg]:h-5 [&_svg]:w-5">
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function TimelineItem({
  date,
  title,
  company,
  points,
}: {
  date: string;
  title: string;
  company: string;
  points: string[];
}) {
  return (
    <div className="mb-8 grid gap-4 md:grid-cols-[150px_1fr]">
      <p className="font-bold text-blue-700">{date}</p>

      <div className="border-l border-slate-300 pl-6">
        <h3 className="text-lg font-extrabold">{title}</h3>
        <p className="mt-1 font-bold text-blue-700">{company}</p>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
