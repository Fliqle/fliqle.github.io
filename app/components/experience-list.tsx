import { getExperience } from "../content/experience";
import { ZoomableImage } from "./zoomable-image";

export function ExperienceList({ locale }: { locale: Parameters<typeof getExperience>[0] }) {
  return (
    <>
      {getExperience(locale).map((entry) => (
        <article key={entry.period} className="md:flex">
          <p className="min-w-[120px] mt-2 text-sm text-gray-500 dark:text-gray-400">{entry.period}</p>

          <div className="relative pl-0 sm:pl-10">
            <div className="absolute left-0 top-4 h-full w-px bg-gray-200 hidden sm:block"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full absolute left-[-4px] top-4 hidden sm:block"></div>

            <h2 className="editorial-section-title mb-2 mt-2 sm:mt-0">
              {entry.company}
            </h2>

            <div className="text-sm text-gray-500 dark:text-gray-400 space-y-4">
              <p>
                {entry.role}
              </p>
            </div>

            <ZoomableImage
              src={entry.image}
              alt={entry.alt}
              sizes="(max-width: 692px) 100vw, 692px"
              className="rounded-xl mt-3 mb-3 w-full h-auto"
            />

            <ul className="list-disc list-outside text-gray-700 dark:text-gray-300 mt-2 space-y-2 mb-12 px-4">
              {entry.highlights.map((highlight, index) => (
                <li key={index}>
                  {typeof highlight === "string" ? highlight : (
                    <>
                      {highlight.before}{" "}
                      <a href={highlight.href} className="text-blue-500 hover:text-blue-800 dark:text-blue-400">
                        {highlight.label}
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </>
  );
}
