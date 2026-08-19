import Sidebar from "@/components/company/dashboard/dashboard-sidebar";
import Topbar from "@/components/company/dashboard/Compnay-top-bar";

interface Props {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: Props) {
  return (
    <div
      className="
        flex
        min-h-screen
        bg-slate-50
      "
    >

      <Sidebar />

      <div
        className="
          flex
          flex-1
          flex-col
        "
      >

        <Topbar />

        <main
          className="
            flex-1
            overflow-y-auto
            p-8
          "
        >
          {children}
        </main>

      </div>

    </div>
  );
}