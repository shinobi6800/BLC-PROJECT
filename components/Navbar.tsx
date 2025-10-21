"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

import Link from "next/link";
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button";
import { Menu, Search, ShoppingCart } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSerchMenuOpen, setIsSerchMenuOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    search: "",
  });

  const menuRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchMenuRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSerchMenuOpen) searchRef.current?.focus();
  }, [isSerchMenuOpen]);

  const handleToggleCategory = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      category: prev.category === category ? "" : category,
    }));
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (filters.search.trim()) params.set("search", filters.search.trim());
    if (filters.category) params.set("category", filters.category);

    const queryString = params.toString();
    router.push(`${pathname}${queryString ? `?${queryString}` : ""}`, {
      scroll: false,
    });
  };

  return (
    <>
      <nav className="fixed z-50 flex flex-col gap-4 w-full h-max p-4 border-b-2 bg-background border-border">
        <div className="flex items-center justify-between container mx-auto">
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={() => { setIsSerchMenuOpen(false); setIsMenuOpen((prev) => !prev) }}>
              <Menu/>
            </Button>
            <Button
              variant="ghost"
              size="icon"
            >
            </Button>
          </div>
          <Link href="/" className="text-2xl font-bold">drip</Link>
          <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={() => { setIsMenuOpen(false); setIsSerchMenuOpen((prev) => !prev) }}>
            <Search/>
          </Button>
          <Button variant="ghost" size="icon">
            <Link href="/cart">
              <ShoppingCart/>
            </Link>
          </Button>
        </div>
        </div>

        <div ref={menuRef} className={`${ isMenuOpen ? "flex" : "hidden" } flex-col gap-2 container mx-auto`}>
          {
            false ?
            <>
              <p className="px-4 text-center bg-secondary rounded-md">myemail@something.com</p>
              <Button variant="destructive" size="lg">
                <Link href="/auth/logout">Logout</Link>
              </Button>
            </>
            :
            <>
              <Button variant="link">
                <Link href="/auth/signup">Create an Account</Link>
              </Button>
              <Button size="lg">
                <Link href="/auth/login">Login</Link>
              </Button>
            </>
          }
        </div>

        <div ref={searchMenuRef} className={`${ isSerchMenuOpen ? "block" : "hidden" } container mx-auto`}>
          <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2">
            <Input
              ref={searchRef}
              placeholder="Search a product"
              className="p-6 border-2"
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
            />
          <div className="w-full overflow-x-scroll">
            <div className="flex gap-2">
              {
                [ "Hoodies" ].map((category, idx) =>
                  <Badge key={idx} variant={ filters.category === category ? "default" : "outline" } className="px-4 py-2" onClick={() => handleToggleCategory(category)}>
                    {category}
                  </Badge>
              )}
            </div>
          </div>
          <Button size="lg">
            Apply
          </Button>
        </form>
        </div>
      </nav>
      <div className="h-[70px]"></div>
    </>
  );
}
