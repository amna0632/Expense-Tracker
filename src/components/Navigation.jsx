import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  BarChart3,
  Target,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import {
  NavigationWrapper,
  NavigationInner,
  StyledNavLink,
} from "../styles/NavigationStyles";

const navItems = [
  {
    label: "Overview",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Balance",
    path: "/balance",
    icon: Wallet,
  },
  {
    label: "Transactions",
    path: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    label: "Budget",
    path: "/budget",
    icon: Target,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function Navigation() {
  return (
    <NavigationWrapper>
      <NavigationInner>
        {navItems.map(({ label, path, icon: Icon }) => (
          <StyledNavLink
            key={path}
            to={path}
            end={path === "/"}
          >
            <Icon size={15} />
            {label}
          </StyledNavLink>
        ))}
      </NavigationInner>
    </NavigationWrapper>
  );
}

export default Navigation;