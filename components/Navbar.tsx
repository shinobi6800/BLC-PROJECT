"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  LogOut,
  ShoppingCart,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { createClient } from "@/lib/supabase/client";

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const [user, setUser] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUser(data.user);
        setIsLoggedIn(true);
      }
    };
    getUser();
  }, [supabase.auth]);

  const [isSearchMenuOpen, setIsSearchMenuOpen] = useState(false);
  const [filters, setFilters] = useState({ category: "", search: "" });
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchMenuOpen) searchRef.current?.focus();
  }, [isSearchMenuOpen]);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (filters.search.trim()) params.set("search", filters.search.trim());
    if (filters.category) params.set("category", filters.category);
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setUser(null);
    router.refresh();
  };

  return (
    <>
      <nav className="fixed z-50 flex flex-col gap-4 w-full p-4 border-b bg-background border-border">
        <div className="flex items-center justify-between container mx-auto">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            Drip
          </Link>

          {/* Right-aligned section */}
          <div className="flex items-center gap-4 ml-auto">
            {/* Search bar (large screens) */}
            {isLoggedIn && (
              <form
                onSubmit={handleSearchSubmit}
                className="hidden md:flex items-center overflow-hidden border rounded-md"
              >
                <Input
                  placeholder="Search products..."
                  className="border-none focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-5 w-64"
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, search: e.target.value }))
                  }
                />
                <Button
                  type="submit"
                  size="icon"
                  className="rounded-none border-none bg-transparent hover:bg-accent"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </form>
            )}

            {/* Auth state buttons */}
            {!isLoggedIn ? (
              <>
                <Button variant="link" asChild>
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </>
            ) : (
              <>
                {/* Mobile search toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setIsSearchMenuOpen((prev) => !prev)}
                >
                  <Search />
                </Button>

                {/* Cart */}
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/cart">
                    <ShoppingCart />
                  </Link>
                </Button>

                {/* User Avatar Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full hover:bg-accent"
                    >
                      <Avatar className="h-8 w-8 border">
                        <AvatarImage src="" alt="User avatar" />
                        <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span className="font-medium">John Doe</span>
                        <span className="text-xs text-muted-foreground truncate">
                          {user?.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" /> Log Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}
          </div>
        </div>

        {/* Mobile Search Menu */}
        {isLoggedIn && (
          <div
            className={`${
              isSearchMenuOpen ? "block" : "hidden"
            } md:hidden container mx-auto`}
          >
            <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2">
              <Input
                ref={searchRef}
                placeholder="Search products..."
                className="p-5 border-2"
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
              />

              <div className="w-full overflow-x-scroll">
                <div className="flex gap-2 py-1">
                  {["Hoodies", "Shoes", "Pants"].map((category, idx) => (
                    <Badge
                      key={idx}
                      variant={
                        filters.category === category ? "default" : "outline"
                      }
                      className="px-4 py-2 cursor-pointer"
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          category:
                            prev.category === category ? "" : category,
                        }))
                      }
                    >
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button size="lg" type="submit">
                Apply
              </Button>
            </form>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-[70px]" />
    </>
  );
}
