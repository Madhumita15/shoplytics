
"use client";

import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { logout } from "@/stores/slices/auth.slice";
import {
  ClipboardList,
  LayoutDashboard,
  Newspaper,
  Package,
  Tags,
  Store,
  X,
  ShoppingBag,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

interface SidebarProps {
  onNavigate?: () => void;
}

const Sidebar = ({ onNavigate }: SidebarProps) => {
  const pathname = usePathname();
  const {accessToken, role, user} = useAppSeletor((state)=> state.auth)
  const reduxDispatch = useAppDispatch()
  const router = useRouter()

  const sidebarMenu = [
    {
      name: "Overview",
      Icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      name: "Product Management",
      Icon: Package,
      path: "/admin/product-management",
    },
    {
      name: "Product Categories",
      Icon: Tags,
      path: "/admin/category-management",
    },
    {
      name: "Blog Management",
      Icon: Newspaper,
      path: "/admin/blog-management",
    },
    {
      name: "Blog Categories",
      Icon: Tags,
      path: "/admin/blog-category-management",
    },
    {
      name: "Product Requests",
      Icon: ClipboardList,
      path: "/admin/product-request-management",
    },
    {
      name: "Vendor Requests",
      Icon: Store,
      path: "/admin/vendor-request-management",
    },
  ];

  const vendorSidebarMenu = [
    {
      name: "Overview",
      Icon: LayoutDashboard,
      path: "/vendor/dashboard",
    },
    {
      name: "Product Management",
      Icon: Package,
      path: "/vendor/product-management",
    },

  ]


  const handleLogout = async()=>{
    const response = await reduxDispatch(logout()).unwrap()
    if(response.success === true){
      toast.success(response.message)
       router.push("/login")
    }


  }


  return (
    <div className="flex h-full flex-col overflow-y-auto px-4 py-6">
      <div className="mb-9 flex items-center justify-between border-b border-white/10 px-2 pb-6">
        <Link
          href="/admin/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#b51898] to-[#E27E1A] shadow-lg shadow-[#b51898]/20">
            <ShoppingBag className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide text-[#96ACB7]">
              Shoplytics
            </h1>
            <p className="text-xs tracking-widest text-[#E27E1A]">
              {role === "admin" ? "ADMIN" : "VENDOR"} PANEL
            </p>
          </div>
        </Link>

        <button
          onClick={onNavigate}
          className="rounded-lg p-2 text-[#96ACB7] hover:bg-white/10 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#96ACB7]/40">
        Main Menu
      </div>

      <nav className="flex-1 space-y-2">
        {accessToken && role === "admin" && sidebarMenu.map((item) => {
          const isActive =
            pathname === item.path ||
            (item.path !== "/admin/dashboard" &&
              pathname.startsWith(`${item.path}/`));

          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={onNavigate}
              className={`group relative flex items-center gap-3 rounded-lg border-y border-r border-l-4 px-3 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "border-y-[#b51898]/40 border-r-[#b51898]/40 border-l-[#b51898] bg-[#b51898]/15 text-[#f0a0dc] shadow-md shadow-[#b51898]/5"
                  : "border-y-transparent border-r-transparent border-l-transparent text-[#96ACB7]/70 hover:border-y-white/10 hover:border-r-white/10 hover:border-l-[#E27E1A] hover:bg-white/5 hover:text-[#96ACB7]"
              }`}
            >
              <item.Icon
                size={19}
                className={`shrink-0 transition-colors ${
                  isActive
                    ? "text-[#b51898]"
                    : "text-[#96ACB7]/60 group-hover:text-[#E27E1A]"
                }`}
              />

              <span>{item.name}</span>

              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-[#E27E1A] shadow-[0_0_10px_#E27E1A]" />
              )}
            </Link>
          );
        })}

        {accessToken && role === "vendor" && vendorSidebarMenu.map((item) => {
          const isActive =
            pathname === item.path ||
            (item.path !== "/vendor/dashboard" &&
              pathname.startsWith(`${item.path}/`));

          return (
            <Link
              key={item.path}
              href={item.path}
              onClick={onNavigate}
              className={`group relative flex items-center gap-3 rounded-lg border-y border-r border-l-4 px-3 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "border-y-[#b51898]/40 border-r-[#b51898]/40 border-l-[#b51898] bg-[#b51898]/15 text-[#f0a0dc] shadow-md shadow-[#b51898]/5"
                  : "border-y-transparent border-r-transparent border-l-transparent text-[#96ACB7]/70 hover:border-y-white/10 hover:border-r-white/10 hover:border-l-[#E27E1A] hover:bg-white/5 hover:text-[#96ACB7]"
              }`}
            >
              <item.Icon
                size={19}
                className={`shrink-0 transition-colors ${
                  isActive
                    ? "text-[#b51898]"
                    : "text-[#96ACB7]/60 group-hover:text-[#E27E1A]"
                }`}
              />

              <span>{item.name}</span>

              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-[#E27E1A] shadow-[0_0_10px_#E27E1A]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-xl border border-[#E27E1A]/20 bg-gradient-to-br from-[#b51898]/10 to-[#E27E1A]/5 p-4">
        <p className="text-sm font-semibold text-[#96ACB7]">
          {accessToken && user && user.name || "shoplytics admin"}
        </p>
        <p className="mt-1 text-xs leading-5 text-[#96ACB7]/50">
          Manage your store, products, vendors and content from one place.
        </p>
        <Button className="w-full cursor-pointer" onClick={handleLogout}><LogOut /> Logout</Button>
      </div>
    </div>
  );
};

export default Sidebar;
