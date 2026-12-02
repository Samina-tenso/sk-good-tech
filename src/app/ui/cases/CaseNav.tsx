import Link from "next/link";
interface CaseItemProps {
  slug: string;
  title: string;
}

type CaseNavProps = {
  prev?: CaseItemProps;
  next?: CaseItemProps;
};
const CaseNav = ({ prev, next }: CaseNavProps) => {
  return (
    <nav className="case-nav">
      <ul>
        {prev && (
          <li>
            <Link href={`#${prev.slug}-overview`}>{prev.title} Overview</Link>
          </li>
        )}
        {next && (
          <li>
            <Link href={`#${next.slug}-overview`}>{next.title} Overview</Link>
          </li>
        )}
      </ul>
    </nav>
  );
};
export default CaseNav;
