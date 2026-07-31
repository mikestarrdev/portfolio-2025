export const About = ({ sectionRefs }) => {
  return (
    <section
      id="about"
      ref={el => {
        sectionRefs.current.about = el
      }}
    >
      <div className="text-base xl:-ml-22">
        <h2 className="sticky top-0 z-10 -ml-10 flex w-screen bg-[#0a192f] py-4 pl-10 font-semibold text-[#ccd6f6] backdrop-blur-3xl md:mb-0 md:-ml-12 lg:hidden">
          About
        </h2>
        <p>
          I'm an AI engineer building agents and LLM-integrated applications: voice AI
          receptionists, autonomous workflow agents, and computer vision pipelines that turn
          unstructured data into usable products.
        </p>
        <br />
        <p>
          That's backed by years of full-stack engineering experience. I've contributed core
          features to a peer-to-peer trading platform that processed over $4B in volume, and I hold
          a full-stack coding bootcamp certification covering the web stack end to end, from React
          UIs to backend APIs.
        </p>
        <br />
        <p>
          Currently, I run freelance web development and technical consulting through Tech
          Marketing LLC, building AI agents and applications for clients and independent projects
          alike. See below for what I've built.
        </p>
      </div>
    </section>
  )
}
