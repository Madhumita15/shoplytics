
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Heart,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navbarMenu = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = (
    <>
      {navbarMenu.map((menu) => (
        <Link
          href={menu.path}
          key={menu.name}
          onClick={closeMenu}
          aria-current={isActive(menu.path) ? "page" : undefined}
          className={`relative cursor-pointer py-2 text-base font-medium transition-all duration-300 ${
            isActive(menu.path)
              ? "text-[#e85acb] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#b51898]"
              : "text-[#96ACB7] hover:text-white"
          }`}
        >
          {menu.name}
        </Link>
      ))}
    </>
  );

  const authButtons = (
    <>
      <Link href="/login" onClick={closeMenu}>
        <Button
          variant="outline"
          className="w-full cursor-pointer border-[#b51898]/60 bg-transparent text-base text-white hover:bg-[#b51898]/15 hover:text-white"
        >
          Login
        </Button>
      </Link>

      <Link href="/register" onClick={closeMenu}>
        <Button className="w-full cursor-pointer bg-[#b51898] text-base text-white hover:bg-[#96127d]">
          Register Customer
        </Button>
      </Link>

      <Link href="/vendor/register" onClick={closeMenu}>
        <Button className="w-full cursor-pointer border border-[#b51898] bg-transparent text-base text-[#e85acb] hover:bg-[#b51898] hover:text-white">
          Register Vendor
        </Button>
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#b51898]/20 bg-[#341d2d] shadow-lg shadow-black/10">

      
<div className="mx-auto flex max-w-[1440px] items-center px-8 py-4 xl:px-12">

  {/* Logo */}
  <Link
    href="/"
    className="flex shrink-0 cursor-pointer items-center gap-2"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b51898] text-xl font-bold text-white">
      S
    </div>

    <h1 className="text-2xl font-bold tracking-wide text-white">
      Shop<span className="text-[#b51898]">Lytics</span>
    </h1>
  </Link>

  {/* Desktop Navigation */}
  <nav className="ml-auto hidden items-center gap-8 lg:flex xl:gap-10 2xl:gap-12">
    {navLinks}
  </nav>

  {/* Right Actions */}
  <div className="ml-12 flex shrink-0 items-center gap-3 xl:ml-16 xl:gap-4">

    {/* Wishlist */}
    <Link href="/wishlist" aria-label="Wishlist">
      <div className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#b51898] transition-all hover:bg-[#96127d]">
        <Heart size={22} className="text-white" />
      </div>
    </Link>

    {/* Cart */}
    <Link href="/cart" aria-label="Shopping cart">
      <div className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#b51898] transition-all hover:bg-[#96127d]">
        <ShoppingCart size={22} className="text-white" />

        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#341d2d] bg-white text-xs font-bold text-[#b51898]">
          0
        </span>
      </div>
    </Link>

    {/* Desktop Authentication */}
    <div className="ml-3 hidden items-center gap-2 xl:flex">
      {authButtons}
    </div>

    {/* Mobile / Tablet Menu */}
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setIsMenuOpen(!isMenuOpen)}
      aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      aria-expanded={isMenuOpen}
      className="cursor-pointer text-white hover:bg-[#b51898]/20 hover:text-white lg:hidden"
    >
      {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
    </Button>
  </div>
</div>


      {/* Mobile and Tablet Dropdown */}
      {isMenuOpen && (
        <div className="border-t border-[#b51898]/20 bg-[#341d2d] px-6 py-5 shadow-xl lg:hidden">

          <nav className="flex flex-col gap-3">
            {navLinks}
          </nav>

          <div className="mt-5 flex flex-col gap-3 border-t border-[#b51898]/20 pt-5 sm:flex-row sm:flex-wrap">
            {authButtons}
          </div>

        </div>
      )}
    </header>
  );
};

export default Navbar;
