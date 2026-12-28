function Button({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center py-[13px] px-[18px] bg-ink text-white hover:bg-blue hover:-translate-y-0.5 transition duration-250 gap-4 group text-[13px] font-semibold"
    >
      {children}
      <span
        aria-hidden="true"
        className="group-hover:translate-x-1 transition duration-250"
      >
        →
      </span>
    </a>
  );
}

export default Button;
