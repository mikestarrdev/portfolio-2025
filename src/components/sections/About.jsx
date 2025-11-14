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
          I'm a frontend developer focused on building fast, conversion-optimized web experiences
          using TypeScript and React-based interfaces.
        </p>
        <br />
        <p>
          In 2022, I completed a full-stack coding bootcamp with over 600 hours of hands-on
          coursework, gaining practical experience across the web stack from responsive React UIs to
          backend logic with Node.js and APIs.
        </p>
        <br />
        <p>
          Currently, I'm designing the full technical interface and website for Starberry System, an
          AgTech company developing vertical farming technology for premium strawberry production.
        </p>
        <br />
        <p>
          Previously, I built internal tools for a trading platform that processed over $4B in
          volume, enabling affiliate marketers to launch and scale campaigns efficiently. My
          experience spans ad funnels, attribution tracking, and UI development.
        </p>
        <br />
        <p>
          When I'm not coding, I'm trail running, weightlifting, cold plunging, testing campaigns,
          or exploring new AI tools.
        </p>
      </div>
    </section>
  )
}
