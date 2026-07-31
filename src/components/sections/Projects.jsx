import { useState } from 'react'
import { ArrowUpRight, Bot, Phone, Satellite, ShieldCheck } from 'lucide-react'
import { projects } from '../../data/projects'
import { FaExternalLinkAlt } from 'react-icons/fa'
import { Lightbox } from '../Lightbox'

const icons = {
  phone: Phone,
  satellite: Satellite,
  bot: Bot,
  shieldCheck: ShieldCheck,
}

const ProjectImage = ({ project, onOpen }) => {
  if (project.image) {
    return (
      <button
        type="button"
        onClick={() => onOpen({ src: project.image, alt: project.title })}
        aria-label={`View larger screenshot of ${project.title}`}
        className="my-4 mt-4 mr-6 block shrink-0 cursor-pointer border-0 bg-transparent p-0 lg:mt-1 lg:mb-0"
      >
        <img
          src={project.image}
          alt={project.title}
          className="aspect-[4/3] h-[150px] w-[200px] rounded border border-[#8892b0]/20 object-contain shadow-lg"
        />
      </button>
    )
  }

  const Icon = icons[project.icon]
  return (
    <div className="my-4 mt-4 mr-6 flex aspect-[4/3] h-[150px] w-[200px] shrink-0 items-center justify-center rounded border border-[#8892b0]/20 bg-gradient-to-br from-[#112240] to-[#0a192f] shadow-lg lg:mt-1 lg:mb-0">
      {Icon && <Icon className="h-12 w-12 text-[#7dd3fc]" strokeWidth={1.5} />}
    </div>
  )
}

export const Projects = ({ sectionRefs }) => {
  const [lightboxImage, setLightboxImage] = useState(null)

  return (
    <section
      id="projects"
      ref={el => {
        sectionRefs.current.projects = el
      }}
    >
      <div className="xl:-ml-22">
        <h2 className="sticky top-0 z-10 -ml-10 w-screen bg-[#0a192f] py-4 pl-10 font-semibold text-[#ccd6f6] backdrop-blur-3xl md:-ml-12 lg:hidden">
          Projects
        </h2>

        <div className="lg:space-y-4">
          {projects.map(project => (
            <div
              key={project.title}
              className="flex flex-col rounded-lg py-6 transition hover:bg-[#112240] lg:-ml-6 lg:flex-row lg:items-start lg:space-x-8 lg:p-6"
            >
              {/* Image and content layout */}
              <div className="flex w-full flex-col-reverse transition-transform hover:scale-[1.01] md:flex-row">
                <ProjectImage project={project} onOpen={setLightboxImage} />
                <div className="md:max-w-4/5">
                  {project.links?.[0] ? (
                    <a
                      href={project.links[0].href}
                      {...(!project.links[0].href.startsWith('tel:') && {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      })}
                      className="group mb-2 flex items-center font-semibold text-[#ccd6f6]"
                    >
                      {project.title}
                      <ArrowUpRight className="ml-1 h-[14px] w-[14px] transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
                    </a>
                  ) : (
                    <h3 className="mb-2 font-semibold text-[#ccd6f6]">{project.title}</h3>
                  )}

                  <p className="mb-2 text-sm text-gray-400">{project.description}</p>

                  {/* External links */}
                  {project.links?.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-4 text-xs text-[#7dd3fc]">
                      {project.links.map(({ label, href }) => {
                        const isTel = href.startsWith('tel:')
                        return (
                          <a
                            key={label}
                            href={href}
                            {...(!isTel && { target: '_blank', rel: 'noopener noreferrer' })}
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            {label}
                            {isTel ? (
                              <Phone className="h-[10px] w-[10px]" />
                            ) : (
                              <FaExternalLinkAlt className="h-[10px] w-[10px]" />
                            )}
                          </a>
                        )
                      })}
                    </div>
                  )}

                  {project.note && (
                    <p className="mb-2 text-xs text-gray-500 italic">{project.note}</p>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(tech => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#0f2c3f] px-3 py-1 text-xs font-medium text-[#7dd3fc]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImage && (
        <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
      )}
    </section>
  )
}
