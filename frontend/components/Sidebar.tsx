"use client";

import { Button } from "@/components/ui/button";
import { LayoutDashboard, PlusCircle, ListChecks, Users, BarChart2, Settings } from "lucide-react";
import Link from "next/link";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Create Task", icon: PlusCircle, href: "/tasks/create" },
  { name: "My Tasks", icon: ListChecks, href: "/tasks" },
  { name: "Employees", icon: Users, href: "/employees" },
  { name: "Reports", icon: BarChart2, href: "/reports" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-brand-primary-dark text-white p-4">
      <div className="space-y-2">
        {navItems.map((item) => (
          <Link key={item.name} href={item.href} passHref>
            <Button
              variant="ghost"
              className="w-full justify-start space-x-2 hover:bg-brand-forest-green"
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}