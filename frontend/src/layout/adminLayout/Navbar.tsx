
"use client";

import { useAppSeletor } from "@/services/helper/redux";
import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const {accessToken, role, user} = useAppSeletor((state)=> state.auth)
  return (
    <header className="z-30 flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 bg-[#25121f]/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg border border-white/10 bg-white/5 p-2 text-[#96ACB7] transition hover:border-[#b51898]/50 hover:bg-[#b51898]/10 hover:text-[#b51898] lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-base font-semibold text-[#96ACB7] sm:text-lg">
            {accessToken && user && user.name || "Admin Dashboard"}
          </h2>
          <p className="hidden text-xs text-[#96ACB7]/40 sm:block">
            Welcome to Shoplytics Management
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        {/* <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition focus-within:border-[#b51898]/60 md:flex">
          <Search size={17} className="text-[#96ACB7]/50" />
          <input
            type="text"
            placeholder="Search..."
            className="w-32 bg-transparent text-sm text-[#96ACB7] outline-none placeholder:text-[#96ACB7]/40 lg:w-44"
          />
        </div> */}

        {/* <button className="relative rounded-xl border border-white/10 bg-white/5 p-2.5 text-[#96ACB7] transition hover:border-[#b51898]/50 hover:bg-[#b51898]/10 hover:text-[#b51898]">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-[#25121f] bg-[#E27E1A]" />
        </button> */}

        <div className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 py-2 transition hover:border-[#b51898]/40 sm:px-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#b51898] to-[#E27E1A]">
            {
              user?.profile_image && (
                <Image src={user.profile_image} alt="profile" height={9} width={9} className="object-cover h-9 w-9 rounded-full"/>
              )
            }
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-[#96ACB7]">
              {accessToken && user && user.name || "Administrator"}
            </p>
            <p className="text-xs text-[#96ACB7]/40">Admin Account</p>
          </div>

          {/* <ChevronDown size={16} className="hidden text-[#96ACB7]/50 sm:block" /> */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
