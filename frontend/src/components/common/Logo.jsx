import { Link } from 'react-router-dom';

export default function Logo({ to = '/', small = false }) {
  return (
    <Link
      to={to}
      className={`brand ${small ? 'brand-small' : ''}`.trim()}
      aria-label="QueryShield home"
    >
      <img src="/logo.svg" alt="" width={small ? 30 : 38} height={small ? 30 : 38} />
      <span>QueryShield</span>
    </Link>
  );
}