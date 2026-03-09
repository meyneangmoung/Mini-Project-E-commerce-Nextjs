import Image from "next/image";
import programmer from "../../public/programmer.jpg";
export default function AboutUsPage() {
  return (
    <div>
      <section className="min-h-screen  text-white py-16 px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="w-full md:w-5/12 flex justify-center h-full md:justify-end">
          <Image
            src={programmer}
            alt="About Me"
            className="w-72 h-96 md:w-80 lg:w-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        <div className="w-full md:w-7/12 text-center md:text-left relative">
          <div className="absolute left-[40%] -top-6 md:-left-16  lg:top-0 md:top-6 rotate-0 md:rotate-[-90deg] text-sm tracking-widest">
            <div className="flex items-center justify-center gap-2">
              <div className="w-16 h-[2px] bg-gray-800 dark:bg-white"></div>
              <p className="dark:text-white text-gray-800">MORE ABOUT</p>
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4 pl-10">
            A Passionate <p className="text-green-500">Software Developer</p>
          </h2>

          <p className="text-gray-600 dark:text-white mb-6 text-sm md:text-base leading-relaxed max-w-2xl mx-auto md:mx-0">
            I’m{" "}
            <span className="text-xl font-bold  underline text-blue-500">
              Moung Meyneang
            </span>
            As a Software Developer with expertise in Vue.js and Laravel, I
            specialize in building full-stack web applications from concept to
            deployment. I have hands-on experience with frontend state
            management, backend development, database design, and API
            integration to ensure smooth and reliable systems.
          </p>

          <div className="flex flex-col  sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#"
              className="bg-tertiary dark:text-white text-gray-600 font-semibold py-2 px-4 rounded-lg hover:bg-tertiary/80 text-center"
            >
              See Projects
            </a>
            <a
              href="#"
              className="border border-tertiary dark:text-white text-gray-600 font-semibold py-2 px-4 rounded-lg hover:bg-tertiary/10 text-center"
            >
              More Details
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
