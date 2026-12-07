const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-sub text-sm font-bold uppercase tracking-wider transition duration-200 ease-pass hover:-translate-y-0.5 md:text-base";

const variants = {
  // Dark text on the bright accents: white on green/orange fails AA.
  primary: "bg-pitch text-asphalt hover:shadow-[0_8px_30px_-6px_rgb(0_255_135/0.6)]",
  sunset: "bg-sunset text-asphalt hover:shadow-[0_8px_30px_-6px_rgb(255_138_61/0.6)]",
  ghost: "border border-chalk/40 text-chalk hover:border-pitch hover:text-pitch",
};

const isExternal = (href = "") => /^https?:\/\//.test(href);

export const Button = ({ href, variant = "primary", className = "", children, ...rest }) => {
  const external = isExternal(href);
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
};
