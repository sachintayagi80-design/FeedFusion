import "./globals.css";
import Providers from "../components/Providers";
import { Sidebar } from "../components/dashboard/Sidebar"; // Adjust path if needed

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="flex min-h-screen">
        {/* This puts the sidebar on the left of EVERY page */}
        <aside className="w-64 border-r bg-slate-50 dark:bg-slate-900">
          <Sidebar />
        </aside>

        {/* This is where the actual page content (Dashboard or Settings) appears */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </Providers>
  );
}