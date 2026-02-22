import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <AdminSidebar />
        <main className="flex-1 ml-64 bg-background">
          <div className="p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

