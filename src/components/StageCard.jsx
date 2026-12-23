function StageCard() {
  return (
    <div className="w-full max-w-[455px] aspect-[0.83] bg-blue text-white p-7 shadow-[24px_28px_0_rgba(16,18,15,0.1)] rotate-1">
      <div>
        <span>The next chapter</span>
        <span>01/02</span>
      </div>
      <div>
        <div>{"</>"}</div>
      </div>
      <div>
        <small>I am a</small>
        <strong>Developer</strong>
      </div>
      <div>
        <button type="button">Teacher</button>
        <button type="button">Developer</button>
      </div>
    </div>
  );
}
export default StageCard;
