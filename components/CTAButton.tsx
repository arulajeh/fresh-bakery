import Link from "next/link";

interface CTAButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "small" | "medium" | "large";
  external?: boolean;
}

export default function CTAButton({
  href,
  label,
  variant = "primary",
  size = "medium",
  external = true,
}: CTAButtonProps) {
  const baseStyles = "font-semibold rounded-lg transition-colors duration-200 text-center inline-block";

  const variantStyles = {
    primary: "bg-orange hover:bg-orange/90 text-white",
    secondary: "bg-warmBrown hover:bg-warmBrown/90 text-white",
    outline: "border-2 border-warmBrown text-warmBrown hover:bg-warmBrown hover:text-white",
  };

  const sizeStyles = {
    small: "py-2 px-4 text-sm",
    medium: "py-3 px-6 text-base",
    large: "py-4 px-8 text-lg",
  };

  const className = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
