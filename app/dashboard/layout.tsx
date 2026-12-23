import type { ReactNode } from "react";
import Container from "@/components/Container";
import DashboardNav from "@/components/DashboardNav";

interface DashboardLayoutProps {
  children: ReactNode;
  missions: ReactNode;
  crew: ReactNode;
  statistics: ReactNode;
}

export default function DashboardLayout({
  children,
  missions,
  crew,
  statistics,
}: DashboardLayoutProps) {
  return (
    <Container className="py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold">Mission Control</h1>
        <DashboardNav />
      </div>

      {children}

      <div className="mt-6">{statistics}</div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {missions}
        {crew}
      </div>
    </Container>
  );
}
