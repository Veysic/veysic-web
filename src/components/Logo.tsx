type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
};

export default function Logo({ className = "", variant = "dark" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-navy-900";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="34" height="34" rx="9" className="fill-navy-900" />
        <path
          d="M8 10.5 15.5 24 17 20.5 11 10.5H8Z"
          className="fill-mint-400"
        />
        <path
          d="M26 10.5 18.5 24 17 20.5 23 10.5H26Z"
          className="fill-white"
        />
      </svg>
      <span className={`font-display text-xl font-bold tracking-tight ${textColor}`}>
        Veysic
      </span>
    </span>
  );
}
