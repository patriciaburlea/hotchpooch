"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import React, { ReactEventHandler, useEffect, useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import {
  CaretDownIcon,
  MoonIcon,
  RowsIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import styles from "@/app/navBar/navBar.module.css";
import { NavigationMenuLinkProps } from "@radix-ui/react-navigation-menu";
import { useTheme } from "next-themes";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "../../../public/assets/hotchpooch_logo.png";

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
    <NavigationMenu.Link asChild>
      <Link href={href}>{children}</Link>
    </NavigationMenu.Link>
  );
};

export default function NavBar() {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();
  const [orientation, setOrientation] = useState("horizontal");

  useEffect(() => {
    setOrientation(window.innerWidth < 700 ? "vertical" : "horizontal");
    const handleResize = () => {
      // Perform actions on window resize
      if (window.innerWidth < 700) {
        setOrientation("vertical");
      } else {
        setOrientation("horizontal");
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const HorizontalMenu = (
    <>
      <NavigationMenu.Item>
        <NavBarLogoLink asChild href="/">
          <div className={styles.LogoContainer}>
            <Image
              priority
              height={30}
              className={styles.Logo}
              src={logo}
              alt="navigate home"
            />
          </div>
        </NavBarLogoLink>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavBarLink
          additionalClass={
            pathname === "/home" || pathname === "/" ? styles.Active : ""
          }
          href="/home"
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
    </>
  );

  const DropdownMenu = (
    <>
      <NavigationMenu.Item className={styles.VerticalMenu}>
        <NavigationMenu.Trigger className={styles.NavigationMenuTrigger}>
          <RowsIcon />
          <CaretDownIcon className={styles.CarretDown} aria-hidden />
        </NavigationMenu.Trigger>
        <NavigationMenu.Content className={styles.NavigationMenuContent}>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <NavigationMenu.Item>
              <NavBarLink href="/">Home</NavBarLink>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavBarLink href="/about">About Us</NavBarLink>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavBarLink href="/product-list">Produse</NavBarLink>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavBarLink href="/contact-us">Contact</NavBarLink>
            </NavigationMenu.Item>
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
    </>
  );
  //do a fucling refactooor
  return (
    <NavigationMenu.Root className={styles.NavigationMenuRoot}>
      <NavigationMenu.List className={styles.NavigationMenuList}>
        {orientation === "horizontal" && HorizontalMenu}
        {orientation === "vertical" && DropdownMenu}
        {orientation === "vertical" && (
          <div className={styles.ViewportPosition}>
            <NavigationMenu.Viewport
              className={styles.NavigationMenuViewport}
            />
          </div>
        )}
        <NavigationMenu.Item className={styles.Switch}>
          <form>
            <div style={{ display: "flex", alignItems: "center" }}>
              {orientation === "horizontal" && (
                <span className={styles.Label} style={{ paddingRight: 15 }}>
                  Theme
                </span>
              )}
              <Switch.Root
                checked={theme === "dark"}
                onCheckedChange={() =>
                  setTheme(theme === "light" ? "dark" : "light")
                }
                className={styles.SwitchRoot}
              >
                <Switch.Thumb className={styles.SwitchThumb} id="theme" asChild>
                  {theme === "dark" ? (
                    <MoonIcon width="15px" className={styles.SwitchIcon} />
                  ) : (
                    <SunIcon width="15px" className={styles.SwitchIcon} />
                  )}
                </Switch.Thumb>
              </Switch.Root>
            </div>
          </form>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
