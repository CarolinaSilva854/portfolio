function FloatNote({ children, className }) {
  return (
    <div
      className={`absolute top-0 right-0 w-[calc(100%-20px)] max-w-[calc(100%-20px)] md:max-w-[calc(100%-40px)] lg:max-w-[calc(100%-72px)] bg-black/90 text-white text-[10px] font-mono tracking-[0.12em] uppercase p-3 rounded-bl-lg ${className}`}
    >
      {children}
    </div>
  );
}
export default FloatNote;
