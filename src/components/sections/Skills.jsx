import { skills } from '../../data/skills'

export const Skills = ({ sectionRefs }) => {
  return (
    <section
      id="skills"
      ref={el => {
        sectionRefs.current.skills = el
      }}
    >
      <div className="xl:-ml-22">
        <h2 className="sticky top-0 z-10 -ml-10 w-screen bg-[#0a192f] py-4 pl-10 font-semibold text-[#ccd6f6] backdrop-blur-3xl md:-ml-12 lg:hidden">
          Skills
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {skills.map(({ category, items }) => (
            <div key={category}>
              <h3 className="mb-3 text-xs font-medium tracking-widest text-gray-400 uppercase">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map(item => (
                  <span
                    key={item}
                    className="rounded-full bg-[#0f2c3f] px-2 py-0.5 text-[10px] font-medium text-[#7dd3fc] sm:px-3 sm:py-1 sm:text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
