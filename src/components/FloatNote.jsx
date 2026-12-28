function FloatNote({ children, className }) {
  return (
    <div
      className={`absolute z-5 bg-white shadow-[0_12px_35px_rgba(16,18,15,0.15)] font-medium text-xs font-mono ${className}`}
    >
      {children}
    </div>
  );
}
export default FloatNote;
