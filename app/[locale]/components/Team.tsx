import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineGlobeAlt, HiOutlineMail } from "react-icons/hi";

interface TeamMember {
  id: number;
  key: string;
  gradient: string;
  github: string;
  linkedin: string;
  avatar: string;
  website: string | null;
  email: string;
  skills: string[];
}

const team: TeamMember[] = [
  {
    id: 1,
    key: "hakan",
    gradient: "from-blue-500 to-cyan-500",
    github: "https://github.com/hakanberkbalcilar",
    linkedin: "https://www.linkedin.com/in/hakanberkbalcilar/",
    avatar: "https://github.com/hakanberkbalcilar.png",
    website: "https://hakanberkbalcilar-com.vercel.app",
    email: "hakanberkbalcilar@gmail.com",
    skills: ["Flutter", "Kotlin", ".NET Core", "REST API", "SQL/NoSQL"],
  },
  {
    id: 2,
    key: "ilker",
    gradient: "from-purple-500 to-pink-500",
    github: "https://github.com/Jubstaaa",
    linkedin: "https://www.linkedin.com/in/ilker-balcilar/",
    avatar: "https://github.com/Jubstaaa.png",
    website: "https://ilkerbalcilar.com",
    email: "ilkerbalcilar@gmail.com",
    skills: ["Node.js", "React", "Next.js", "TypeScript", "PostgreSQL"],
  },
];

export async function Team() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "team" });

  return (
    <section id="team" className="py-24 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member) => (
            <div
              key={member.id}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              <div className="relative">
                {/* Avatar */}
                <div className="mb-6">
                  <Image
                    src={member.avatar}
                    alt={t(`members.${member.key}.name`)}
                    width={80}
                    height={80}
                    sizes="80px"
                    className="w-20 h-20 rounded-full object-cover ring-2 ring-border"
                    priority={member.id === 1}
                  />
                </div>

                {/* Name and role */}
                <h3 className="text-2xl font-bold mb-2">
                  {t(`members.${member.key}.name`)}
                </h3>
                <p className="text-sm font-semibold text-primary mb-4">
                  {t(`members.${member.key}.role`)}
                </p>

                {/* Bio */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {t(`members.${member.key}.bio`)}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Social links */}
                <div className="flex gap-3">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                    title={t("social.github")}
                  >
                    <FaGithub className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                    title={t("social.linkedin")}
                  >
                    <FaLinkedin className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors" />
                  </a>
                  {member.website && (
                    <a
                      href={member.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                      title={t("social.website")}
                    >
                      <HiOutlineGlobeAlt className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors" />
                    </a>
                  )}
                  <a
                    href={`mailto:${member.email}`}
                    className="w-10 h-10 rounded-lg bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/social"
                    title={t("social.email")}
                  >
                    <HiOutlineMail className="w-5 h-5 text-muted-foreground group-hover/social:text-primary transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
