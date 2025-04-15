"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import React, { ReactEventHandler, useEffect, useState } from "react";

import styles from "@/app/navBar/navBar.module.css";
import { NavigationMenuLinkProps } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "../../../public/assets/hotchpooch_logo.png";
import { clsx } from "clsx";

type LinkProps = NavigationMenuLinkProps & {
  children: React.ReactNode;
  href: string;
  className?: string;
  onSelect?: ReactEventHandler<HTMLAnchorElement> | undefined;
};

const NavBarLink = ({
  href,
  children,
  additionalClass,
}: LinkProps & { additionalClass?: string }) => {
  return (
    <NavigationMenu.Link asChild>
      <Link
        className={`${styles.NavigationMenuLink} ${additionalClass}`}
        href={href}
      >
        {children}
      </Link>
    </NavigationMenu.Link>
  );
};

const NavBarLogoLink = ({ href, children }: LinkProps) => {
  return (
    <NavigationMenu.Link asChild className={styles.Logo}>
      <Link href={href}>{children}</Link>
    </NavigationMenu.Link>
  );
};

export default function NavBar() {
  const pathname = usePathname();
  const [hideOnScroll, setHideOnScroll] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Show if scrolling up, hide if scrolling down
      if (currentScroll > lastScroll && currentScroll > 50) {
        setHideOnScroll(true);
      } else {
        setHideOnScroll(false);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <NavigationMenu.Root
      className={clsx(
        styles.NavigationMenuRoot,
        hideOnScroll ? styles.Hide : ""
      )}
    >
      <NavigationMenu.List className={styles.NavigationMenuList}>
        <NavigationMenu.Item>
          <NavBarLink
            additionalClass={pathname === "/" ? styles.Active : ""}
            href="/"
          >
            Home
          </NavBarLink>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavBarLink
            additionalClass={pathname === "/about" ? styles.Active : ""}
            href="/about"
          >
            Povestea
          </NavBarLink>
        </NavigationMenu.Item>
        <NavBarLogoLink href="/">
          <Image priority height={40} src={logo} alt="navigate home" />
        </NavBarLogoLink>
        <NavigationMenu.Item>
          <NavBarLink
            additionalClass={pathname === "/product-list" ? styles.Active : ""}
            href="/product-list"
          >
            Produsele noastre
          </NavBarLink>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavBarLink
            additionalClass={pathname === "/contact-us" ? styles.Active : ""}
            href="/contact-us"
          >
            Contact
          </NavBarLink>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
