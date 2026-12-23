function StageCard() {
  return (
    <div className="flex flex-col w-full max-w-[455px] aspect-[0.83] bg-blue text-white p-7 shadow-[24px_28px_0_rgba(16,18,15,0.1)] rotate-1">
      {/*TopLine*/}
      <div className="flex justify-between font-mono font-normal uppercase text-[9px] tracking-[0.12em]">
        <span>The next chapter</span>
        <span>01/02</span>
      </div>
      {/*Identity visual*/}
      <div className="flex-1 flex items-center justify-center">
        {/*Ring*/}
        <div className="size-[245px] rounded-full border border-white/60 flex items-center justify-center">
          {/*Circle lime*/}
          <div className="size-[105px] rounded-full bg-lime text-ink flex items-center justify-center font-mono text-3xl">
            {"</>"}
          </div>
        </div>
      </div>
      {/*Stage Role */}
      <div className="flex flex-col mb-4">
        <small className="font-mono uppercase opacity-70 text-[10px]">
          I am a
        </small>
        <strong className="text-[35px] tracking-[-0.05em]">Developer</strong>
      </div>
      {/*Mode Switch*/}
      <div>
        <button type="button">Teacher</button>
        <button type="button">Developer</button>
      </div>
    </div>
  );
}
export default StageCard;
