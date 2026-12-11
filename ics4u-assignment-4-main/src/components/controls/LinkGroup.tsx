import { TabNav } from "@radix-ui/themes";
import { NavLink, useLocation } from "react-router-dom";

type LinkGroupProps = {
  options: Array<{
    label: string;
    to: string;
    match: string;
  }>;
};

export const LinkGroup = ({ options }: LinkGroupProps) => {
  const { pathname } = useLocation();

  return (
    <TabNav.Root>
      {options.map((item) => {
        const isActive = pathname.includes(item.match);

        return (
          <TabNav.Link active={isActive} asChild key={item.to}>
            <NavLink replace to={item.to}>
              {item.label}
            </NavLink>
          </TabNav.Link>
        );
      })}
    </TabNav.Root>
  );
};
