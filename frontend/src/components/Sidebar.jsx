import React, { useEffect, useState } from "react";
import { href, Link, useLocation } from "react-router-dom";
import { dummyProfileData } from "../assets/asset";
import {
  CalendarIcon,
  ChevronRight,
  DollarSignIcon,
  FileTextIcon,
  LayoutDashboard,
  LogOut,
  LucideFileText,
  MenuIcon,
  Settings,
  User2Icon,
  UserIcon,
  UserRoundMinusIcon,
  XIcon,
} from "lucide-react";

const Sidebar = () => {
  const { pathname } = useLocation();
  const [username, setUserName] = useState("");
  const [mobileMenu, SetMobileMenu] = useState(false);
  const [role, setRole] = useState("");
  useEffect(() => {
    setUserName(dummyProfileData.firstName + "" + dummyProfileData.lastName);
  }, []);

  useEffect(() => {
    setRole(dummyProfileData.role);
  }, []);
  // close mobile menu in sidebar
  useEffect(() => {
    SetMobileMenu(false);
  }, [pathname]);


  const handleLogout=()=>{
    window.location.href="/login"
  }

  const navLists = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Teachers", href: "/teachers", icon: UserIcon },
    { name: "Students", href: "/students", icon: User2Icon },
    { name: "Leaves", href: "/leaves", icon: FileTextIcon },
    { name: "Attendance", href: "/attendance", icon: CalendarIcon },
    { name: "Fees", href: "/fees", icon: DollarSignIcon },
    { name: "Classes", href: "/classes", icon: UserRoundMinusIcon },
    { name: "Subjects", href: "/subjects", icon: LucideFileText },
    { name: "Settings", href: "/setting", icon: Settings },
  ];

  const sidebarContent = (
    <div>
      {/* header */}
      <div>
        <p className="text-slate-500 border-b border-fuchsia-300 p-3 flex items-center gap-4 text-center">
          Welcome, {username}!
          <XIcon
            size={24}
            onClick={() => SetMobileMenu(false)}
            className="border border-fuchsia-300 text-fuchsia-600 hover:scale-105 transition-all duration-300"
          />
        </p>
        {username && (
          <div className="flex items-center justify-between p-3 border-b border-fuchsia-300 gap-3">
            <span className="border bg-fuchsia-500 text-slate-100 px-3 py-1.5 font-semibold">
              {username.charAt(0).toUpperCase()}
            </span>
            <p className="text-slate-500 font-medium text-center">
              {role === "Admin"
                ? "Administration"
                : "welcome To Your Dashboard"}
            </p>
          </div>
        )}
      </div>

      {/* nav lists */}
      <div className="flex flex-col gap-3 mt-2">
        {navLists.map((list) => {
          const isActive = pathname.startsWith(list.href);
          return (
            <Link
              key={href}
              to={list.href}
              className={`flex items-center gap-3 p-3 rounded-lg text-slate-700 hover:bg-fuchsia-300 transition-all duration-300 relative ${isActive ? "bg-slate-400 text-white" : ""}`}
            >
              <div className="flex items-center justify-between gap-12">
                <div className="flex items-center gap-4">
                  <list.icon size={18} className="text-fuchsia-700" />
                  {list.name}
                </div>
                <div>
                  {isActive && (
                    <ChevronRight className="w-3.5 h-3.5 bg-fuchsia-600 text-white" />
                  )}
                </div>
              </div>

              {isActive && (
                <div className="absolute left-0 h-6 w-0.5 -transition-y-1/2 bg-fuchsia-700" />
              )}
            </Link>
          );
        })}
      </div>

      {/* logout */}
      <button onClick={handleLogout} className=" mt-5 w-full group">
        <div className="group-hover:scale-105 flex items-center justify-center gap-4 border border-slate-300 p-3 transition-all duration-300 group-hover:text-fuchsia-500">
          <p className=" font-medium"> Logout</p>

          <LogOut size={20} />
        </div>
      </button>
    </div>
  );

  return (
    <>
      {/* mobile menu icon */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-fuchsia-300 text-slate-500 border border-fuchsia-500 shadow-lg"
        onClick={() => SetMobileMenu(true)}
      >
        <MenuIcon size={20} />
      </button>

      {/*mobile overlay */}
      {mobileMenu && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => SetMobileMenu(false)}
        ></div>
      )}

      {/* sidebar desktop */}
      <div className="hidden lg:block w-64 h-full bg-slate-100 border-r border-slate-300 p-4 transition-all duration-300 z-50">
        <aside>{sidebarContent}</aside>
      </div>

      {/* sidebar mobileMenu */}
      <aside
        className={`lg:hidden fixed inset-y-0 left-0 w-72 flex flex-col bg-slate-100 border-r border-slate-300 z-50 p-4 transition-all duration-300 ${mobileMenu ? "translate-x-0" : "-translate-x-full"}`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export default Sidebar;
