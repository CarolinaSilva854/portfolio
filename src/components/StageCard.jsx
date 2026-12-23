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
        <div>{"</>"}</div>
      </div>
      {/*Stage Role */}
      <div>
        <small>I am a</small>
        <strong>Developer</strong>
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
