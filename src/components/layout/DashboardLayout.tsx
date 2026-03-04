import Sidebar from './Sidebar';
import Header from './Header';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header title={title} />
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar bg-bg-dark">
          {children}
        </div>
      </main>
    </div>
  );
}
