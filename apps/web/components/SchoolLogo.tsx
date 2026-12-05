import Image from "next/image";
import Link from "next/link";
import logo from "../public/images/logo.jpeg";

export function SchoolLogo({
  inverted = false,
  onClick,
}: {
  inverted?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex min-h-11 items-center gap-3"
      aria-label="SMK PU Negeri Bandung, beranda"
    >
      <Image src={logo} alt="" className="h-15 w-auto shrink-0" />
      <span
        className={`text-sm leading-tight font-extrabold ${inverted ? "text-white" : "text-slate-950"}`}
      >
        SMK PU Negeri
        <br />
        Bandung
      </span>
    </Link>
  );
}
