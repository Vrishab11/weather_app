// components/Navbar.tsx
import React from "react";
import { Home, Search, Cloud, Settings } from "lucide-react";

const NavItem = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <div className="flex flex-col items-center text-white hover:text-blue-300 cursor-pointer group">
    <div className="text-2xl">{icon}</div>
    <span className="text-xs mt-1 group-hover:opacity-100 opacity-0 transition-all">{label}</span>
  </div>
);

function Navbar() {
  return (
    <div className="hidden md:flex fixed top-15 left-0 h-[calc(100%-1.5rem)] w-20 flex-col items-center bg-white/10 backdrop-blur-md shadow-lg py-6 space-y-8 z-50 rounded-r-2xl">
      <NavItem icon={<Home />} label="Home" />
      <NavItem icon={<Search />} label="Search" />
      <NavItem icon={<Cloud />} label="Forecast" />
      <NavItem icon={<Settings />} label="Settings" />
    </div>
  )
}

export default Navbar

