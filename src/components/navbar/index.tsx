import Link from "next/link";
import './index.scss';

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <Link href="/">Home</Link>
        <Link href="/">Filmes</Link>
      </div>
      <img src="logo.png" alt="Logo" />
      <div className="navbar-right">
        <Link href="/">Notas</Link>
        <Link href="/">Trends</Link>
      </div>
    </div>
  );
}