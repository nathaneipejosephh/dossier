import { FloatingNavbar } from "@/components/layout/floating-navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FloatingNavbar />
      <main className="min-h-screen pt-16">{children}</main>
    </>
  );
}
