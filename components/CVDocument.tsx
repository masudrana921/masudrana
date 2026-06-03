import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { Image as PdfImage } from "@react-pdf/renderer";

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

const experience = [
  {
    date: "Jan 2024 - Present",
    title: "Frontend Developer",
    company: "Freelance (Remote)",
    points: [
      "Developed responsive and interactive websites using Next.js, React, and Tailwind CSS.",
      "Converted Figma designs into pixel-perfect UI.",
      "Optimized performance and improved user experience.",
      "Collaborated with clients to deliver high-quality solutions.",
    ],
  },
  {
    date: "Aug 2023 - Dec 2023",
    title: "Frontend Developer Intern",
    company: "Programming Hero (Remote)",
    points: [
      "Built and maintained web applications using React.js.",
      "Worked on real-world projects and improved code quality.",
      "Learned frontend best practices for production projects.",
    ],
  },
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

const certifications = [
  "Meta Front-End Developer Professional Certificate",
  "JavaScript Algorithms and Data Structures",
  "React - The Complete Guide",
  "Next.js & React - Complete Guide",
];

export default function CVDocument() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>
          <View style={styles.sidebar}>
            <View style={styles.profileSection}>
              <PdfImage src="/image/ed.jpeg" style={styles.avatar} />
              <Text style={styles.name}>Masud Hossain</Text>
              <Text style={styles.title}>Frontend Developer</Text>
            </View>

            <Section title="Contact">
              <Info text="+880 1709 619193" />
              <Info text="masud921@gmail.com" />
              <Info text="Dhaka, Bangladesh" />
              <Info text="masudhossain.dev" />
              <Info text="github.com/masudrana921" />
            </Section>

            <Section title="Skills">
              {skills.map((skill, index) => (
                <View key={skill} style={styles.skillRow}>
                  <Text style={styles.skillLabel}>{skill}</Text>
                  <View style={styles.skillTrack}>
                    <View
                      style={[
                        styles.skillFill,
                        { width: `${90 - index * 4}%` },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </Section>

            <Section title="Education">
              <Text style={styles.sectionBodyStrong}>
                B.Sc. in Computer Science
              </Text>
              <Text style={styles.sectionBodyMuted}>
                National University, Bangladesh
              </Text>
              <Text style={styles.accentText}>2020 - 2024</Text>
            </Section>

            <Section title="Languages">
              <Row label="Bangla" value="Native" />
              <Row label="English" value="Professional" />
            </Section>
          </View>

          <View style={styles.main}>
            <Section title="Professional Summary" accent>
              <Text style={styles.summary}>
                Passionate Full Stack Web Developer with 3+ years of experience
                building modern, responsive, and user-friendly web
                applications. Proficient in React.js, Next.js, Node.js, and
                MongoDB. Strong problem-solving skills and a commitment to
                writing clean, scalable code.
              </Text>
            </Section>

            <Section title="Experience" accent>
              {experience.map((item) => (
                <View key={item.title} style={styles.timelineItem}>
                  <View style={styles.timelineDot} />
                  <View style={styles.timelineContent}>
                    <View style={styles.timelineHeader}>
                      <View>
                        <Text style={styles.entryTitle}>{item.title}</Text>
                        <Text style={styles.entryCompany}>{item.company}</Text>
                      </View>
                      <Text style={styles.entryDate}>{item.date}</Text>
                    </View>
                    <View style={styles.bulletList}>
                      {item.points.map((point) => (
                        <View key={point} style={styles.bulletRow}>
                          <Text style={styles.bullet}>•</Text>
                          <Text style={styles.bulletText}>{point}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              ))}
            </Section>

            <Section title="Projects" accent>
              {projects.map((project) => (
                <View key={project.title} style={styles.projectItem}>
                  <View style={styles.projectMarker} />
                  <View style={styles.projectContent}>
                    <View style={styles.timelineHeader}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.entryTitle}>{project.title}</Text>
                        <Text style={styles.entryCompany}>{project.stack}</Text>
                      </View>
                      <Link src={`https://${project.link}`} style={styles.link}>
                        {project.link}
                      </Link>
                    </View>
                    <Text style={styles.projectDescription}>
                      {project.desc}
                    </Text>
                  </View>
                </View>
              ))}
            </Section>

            <Section title="Certifications" accent>
              <View style={styles.certsGrid}>
                {certifications.map((item) => (
                  <View key={item} style={styles.certItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.certText}>{item}</Text>
                  </View>
                ))}
              </View>
            </Section>
          </View>
        </View>
      </Page>
    </Document>
  );
}

function Section({
  title,
  children,
  accent = false,
}: {
  title: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <View style={accent ? styles.mainSection : styles.sideSection}>
      <View style={styles.sectionHeadingRow}>
        <View style={styles.sectionHeadingDot} />
        <Text style={accent ? styles.mainSectionTitle : styles.sideSectionTitle}>
          {title}
        </Text>
        <View style={styles.sectionHeadingLine} />
      </View>
      <View>{children}</View>
    </View>
  );
}

function Info({ text }: { text: string }) {
  return (
    <Text style={styles.infoText}>• {text}</Text>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#f8fafc",
    padding: 20,
    fontFamily: "Helvetica",
    color: "#0f172a",
  },
  container: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#dbe4f0",
  },
  sidebar: {
    width: 175,
    backgroundColor: "#06233d",
    padding: 18,
    color: "#ffffff",
  },
  main: {
    flex: 1,
    padding: 20,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  name: {
    fontSize: 19,
    fontWeight: 700,
    textAlign: "center",
    textTransform: "uppercase",
    color: "#ffffff",
    lineHeight: 1.1,
  },
  title: {
    marginTop: 6,
    fontSize: 10.5,
    fontWeight: 700,
    textTransform: "uppercase",
    color: "#7dd3fc",
  },
  sideSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
  },
  mainSection: {
    marginBottom: 14,
  },
  sectionHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionHeadingDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#1d84e8",
    marginRight: 8,
  },
  sectionHeadingLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#cbd5e1",
    marginLeft: 8,
  },
  sideSectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    color: "#ffffff",
  },
  mainSectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    color: "#0f172a",
  },
  infoText: {
    fontSize: 8.5,
    lineHeight: 1.5,
    marginBottom: 5,
    color: "#e2e8f0",
  },
  skillRow: {
    marginBottom: 8,
  },
  skillLabel: {
    fontSize: 8.5,
    color: "#ffffff",
    marginBottom: 3,
  },
  skillTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.15)",
    overflow: "hidden",
  },
  skillFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#7dd3fc",
  },
  sectionBodyStrong: {
    fontSize: 9.5,
    fontWeight: 700,
    marginBottom: 4,
    color: "#ffffff",
  },
  sectionBodyMuted: {
    fontSize: 8.5,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 3,
  },
  accentText: {
    fontSize: 8.5,
    color: "#7dd3fc",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  rowLabel: {
    fontSize: 8.5,
    color: "#ffffff",
  },
  rowValue: {
    fontSize: 8.5,
    color: "#ffffff",
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.45,
    color: "#0f172a",
  },
  timelineItem: {
    flexDirection: "row",
    marginBottom: 14,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#1d84e8",
    marginTop: 6,
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: "#cbd5e1",
    paddingLeft: 14,
  },
  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 4,
  },
  entryTitle: {
    fontSize: 10.5,
    fontWeight: 700,
    color: "#0f172a",
    marginBottom: 2,
  },
  entryCompany: {
    fontSize: 9.25,
    color: "#1d4ed8",
  },
  entryDate: {
    fontSize: 8.5,
    color: "#475569",
    textAlign: "right",
    minWidth: 90,
  },
  bulletList: {
    marginTop: 4,
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 3,
  },
  bullet: {
    fontSize: 10,
    marginRight: 6,
    color: "#0f172a",
    lineHeight: 1.2,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.35,
    color: "#1f2937",
  },
  projectItem: {
    flexDirection: "row",
    marginBottom: 12,
  },
  projectMarker: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#1d84e8",
    marginTop: 6,
    marginRight: 12,
  },
  projectContent: {
    flex: 1,
    paddingLeft: 14,
    borderLeftWidth: 1,
    borderLeftColor: "#cbd5e1",
  },
  link: {
    fontSize: 8.5,
    color: "#1d4ed8",
    textDecoration: "none",
    textAlign: "right",
    minWidth: 120,
  },
  projectDescription: {
    fontSize: 9,
    lineHeight: 1.35,
    color: "#1f2937",
    marginTop: 2,
  },
  certsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  certItem: {
    width: "48%",
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 5,
  },
  certText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.35,
    color: "#1f2937",
  },
});
