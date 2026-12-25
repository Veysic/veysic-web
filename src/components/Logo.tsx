type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
};

/** Logo en texto, con la misma tipografía fina que Veysic Plan. */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-baseline text-2xl tracking-wide ${className}`}>
      <span className="font-light text-[#C8C8CC]">Veysic</span>
    </span>
  );
}
