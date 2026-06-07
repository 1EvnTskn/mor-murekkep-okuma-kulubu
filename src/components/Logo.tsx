import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  linked?: boolean;
  className?: string;
}

const sizes = {
  sm: "h-16 w-16",
  md: "h-20 w-20 md:h-24 md:w-24",
  lg: "h-32 w-32 md:h-36 md:w-36",
};

export function Logo({ size = "sm", linked = false, className = "" }: LogoProps) {
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="Mor Mürekkep Okuma Kulübü logosu"
      className={`${sizes[size]} object-contain ${className}`}
      width={160}
      height={160}
    />
  );

  if (linked) {
    return (
      <Link href="/" className="inline-block transition-opacity hover:opacity-90">
        {image}
      </Link>
    );
  }

  return image;
}
