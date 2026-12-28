import Button from "./Button";
import StageCard from "./StageCard";
import FloatNote from "./FloatNote";

function Hero() {
  return (
    <section className="grid lg:grid-cols-2 items-center gap-12 min-h-[calc(100vh-80px)] px-6 md:px-12 lg:px-18 overflow-hidden">
      <div>
        <p className="flex items-center gap-[10px] mb-7 uppercase font-medium tracking-[0.13em] text-[10px] font-mono">
          <span
            className="w-2 h-2 rounded-full bg-green motion-safe:animate-pulse"
            aria-hidden="true"
          ></span>
          Available for opportunities
        </p>
        <h1 className="text-[clamp(54px,6.4vw,103px)] leading-[0.91] tracking-[-0.075em] font-semibold">
          I train ideas. I{" "}
          <em className="font-serif font-normal text-blue">code</em> solutions.
        </h1>
        <p className="max-w-[590px] mt-[30px] text-[clamp(16px,1.4vw,20px)] leading-[1.7] text-ink-soft">
          I'm a Full-Stack Developer with a background in Physical Education. I
          bring energy, discipline, and a strong drive to build digital
          experiences that move people.
        </p>
        <div className="flex items-center gap-7.5 mt-9">
          <Button href="#projects">Explore my work</Button>
          <a
            href="#about"
            className="font-bold text-xs pb-[7px] border-b border-ink"
          >
            Discover my story{" "}
            <span className="ml-[10px]" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-130 relative">
        <div
          aria-hidden="true"
          className="absolute size-[540px] rounded-full border border-ink/15"
        ></div>
        <div
          aria-hidden="true"
          className="absolute w-[650px] h-[330px] rounded-full border border-ink/15 rotate-[-30deg]"
        ></div>
        <StageCard />
        <FloatNote className="-right-[15px] top-[70px] py-[15px] px-[18px] rotate-[4deg] text-[20px] text-blue">
          <span aria-hidden="true">{"</>"}</span>
          <span className="block text-[8px] text-ink-soft mt-[3px]">
            learning mode
          </span>
        </FloatNote>
        <FloatNote className="-left-[24px] bottom-[75px] py-[14px] px-[17px] rotate-[-5deg] leading-[1.5] text-[9px]">
          <span
            aria-hidden="true"
            className="size-[7px] rounded-full bg-coral inline-block mr-[5px]"
          ></span>
          constant energy
        </FloatNote>
      </div>
    </section>
  );
}

export default Hero;
