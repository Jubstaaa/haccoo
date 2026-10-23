import { getTranslations, getLocale } from "next-intl/server";
import { HiChevronRight } from "react-icons/hi";

interface Project {
  id: number;
  key: string;
  tags: string[];
  statusKey: string;
  gradient: string;
  link: string | null;
}

const projects: Project[] = [
  {
    id: 1,
    key: "waqt",
    tags: ["Mobile", "Flutter", "Dart", "Firebase"],
    statusKey: "active",
    gradient: "from-blue-500 to-cyan-500",
    link: "https://waqt.haccoo.dev",
  },
  {
    id: 2,
    key: "haccoo",
    tags: ["Web", "Next.js", "Tailwind CSS", "TypeScript"],
    statusKey: "active",
    gradient: "from-emerald-500 to-teal-500",
    link: "https://haccoo.dev",
  },
  {
    id: 3,
    key: "dreamlio",
    tags: ["Mobile", "Flutter", "AI", "Firebase"],
    statusKey: "development",
    gradient: "from-purple-500 to-pink-500",
    link: null,
  },
  {
    id: 4,
    key: "medievalAge",
    tags: ["Mobile", "Game", "Strategy", "RPG"],
    statusKey: "development",
    gradient: "from-amber-500 to-orange-600",
    link: null,
  },
];

export async function Projects() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "projects" });

  return (
    <section id="projects" className="py-24 px-6">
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

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const Component = project.link ? "a" : "div";

            return (
              <Component
                key={project.id}
                {...(project.link ? {
                  href: project.link,
                  target: "_blank",
                  rel: "noopener noreferrer"
                } : {})}
                className={`group relative p-6 rounded-2xl bg-card border border-border transition-all duration-300 ${
                  project.link
                    ? "hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer"
                    : "cursor-default"
                }`}
              >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              <div className="relative">
                {/* Status badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      project.statusKey === "active"
                        ? "bg-emerald-500 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {t(`status.${project.statusKey}`)}
                  </span>
                </div>

                {/* Project name */}
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {t(`${project.key}.name`)}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {t(`${project.key}.description`)}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow icon */}
                {project.link && (
                  <div className="mt-4 flex items-center justify-end">
                    <HiChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                )}
              </div>
            </Component>
          );
        })}
        </div>
      </div>
    </section>
  );
}
