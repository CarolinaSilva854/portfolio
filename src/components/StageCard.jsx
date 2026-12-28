import { useState } from "react";

function StageCard() {
  const [mode, setMode] = useState("developer");
  return (
    <div
      className={`flex flex-col w-full max-w-[455px] aspect-[0.83] text-white p-7 shadow-[24px_28px_0_rgba(16,18,15,0.1)] transition duration-500 relative z-3 ${mode === "teacher" ? "bg-coral -rotate-1" : "bg-blue rotate-1"}`}
    >
      {/*TopLine*/}
      <div className="flex justify-between font-mono font-normal uppercase text-[9px] tracking-[0.12em]">
        <span>The next chapter</span>
        <span>01/02</span>
      </div>
      {/*Identity visual*/}
      <div className="flex-1 flex items-center justify-center">
        {/*Ring*/}
        <div className="size-[245px] rounded-full border border-white/60 flex items-center justify-center motion-safe:animate-slow-spin relative">
          {/*Inner ring*/}
          <div className="absolute inset-[22px] rounded-full border border-white/20"></div>
          {/*Outer ring*/}
          <div className="absolute -inset-[24px] rounded-full border border-dashed border-white/20"></div>
          {/*Satellites*/}
          <span
            aria-hidden="true"
            className={`absolute size-[14px] top-[5px] left-[55px] rounded-full bg-white border-3 ${mode === "teacher" ? "border-coral" : "border-blue"}`}
          ></span>
          <span
            aria-hidden="true"
            className={`absolute size-[14px] -right-[3px] bottom-[73px] rounded-full bg-white border-3 ${mode === "teacher" ? "border-coral" : "border-blue"}`}
          ></span>
          <span
            aria-hidden="true"
            className={`absolute size-[9px] left-[10px] bottom-[36px] rounded-full bg-white border-3 ${mode === "teacher" ? "border-coral" : "border-blue"}`}
          ></span>
          {/*Circle lime*/}
          <div className="size-[105px] rounded-full bg-lime text-ink flex items-center justify-center font-mono text-3xl motion-safe:animate-reverse-spin">
            {"</>"}
          </div>
        </div>
      </div>
      {/*Stage Role */}
      <div className="flex flex-col mb-4">
        <small className="font-mono uppercase opacity-70 text-[10px]">
          I am a
        </small>
        <strong className="text-[35px] tracking-[-0.05em]">
          {mode === "developer" ? "Developer" : "Teacher"}
        </strong>
      </div>
      {/*Mode Switch*/}
      <div className="grid grid-cols-2 h-[47px] bg-black/20 p-1">
        <button
          type="button"
          onClick={() => setMode("teacher")}
          className={`font-mono text-[10px] uppercase cursor-pointer ${mode === "teacher" ? "bg-lime text-ink" : "text-white/55"}`}
        >
          Teacher
        </button>
        <button
          type="button"
          onClick={() => setMode("developer")}
          className={`font-mono text-[10px] uppercase cursor-pointer ${mode === "developer" ? "bg-lime text-ink" : "text-white/55"}`}
        >
          Developer
        </button>
      </div>
    </div>
  );
}
export default StageCard;
