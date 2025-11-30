import { Home } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const title = "Breadcrumb with Border";

type Crumb = { label: string; href?: string; icon?: React.ReactNode; current?: boolean };

interface Props {
  items?: Crumb[];
  className?: string;
}

// add h-full + items-center so the breadcrumb vertically centers in the header
const DefaultItems: Crumb[] = [
  { label: "Home", href: "/", icon: <Home className="size-4" /> },
  { label: "Components", href: "/components" },
  { label: "Breadcrumb", current: true },
];

const BreadcrumbBlock = ({ items = DefaultItems, className = "flex items-center h-full w-fit rounded-lg border px-3 py-2" }: Props) => (
  <Breadcrumb className={className}>
    <BreadcrumbList>
      {items.map((item, i) => (
        <BreadcrumbItem key={i}>
          {item.href && !item.current ? (
            <BreadcrumbLink href={item.href}>
              {item.icon ? item.icon : item.label}
            </BreadcrumbLink>
          ) : item.current ? (
            <BreadcrumbPage>{item.label}</BreadcrumbPage>
          ) : (
            <BreadcrumbLink href={item.href ?? "#"}>
              {item.icon ? item.icon : item.label}
            </BreadcrumbLink>
          )}
          {i < items.length - 1 && <BreadcrumbSeparator />}
        </BreadcrumbItem>
      ))}
    </BreadcrumbList>
  </Breadcrumb>
);

export default BreadcrumbBlock;
