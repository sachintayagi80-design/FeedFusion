// src/components/dashboard/Sidebar.tsx
import Link from 'next/link';

export const Sidebar = () => {
  return (
    // Ensure the main sidebar container has a dark background and consistent padding
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 transition-colors">
      
      {/* 1. FeedFusion Logo - Was black, now white in dark mode */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-2xl font-bold text-gray-950 dark:text-white">
          FeedFusion
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-2">
        
        {/* 2. Dashboard Link - Added text-gray-950 and dark:text-gray-100 */}
        <Link href="/" className="flex items-center gap-3 p-3 rounded-lg text-gray-950 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          <span className="text-xl">🏠</span>
          <span className="font-medium">Dashboard</span>
        </Link>
        
        {/* 3. Settings Link - Same contrast update */}
        <Link href="/settings" className="flex items-center gap-3 p-3 rounded-lg text-gray-950 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
          <span className="text-xl">⚙️</span>
          <span className="font-medium">Settings</span>
        </Link>
      </nav>

      {/* 4. The Profile Initial (N) - Usually needs to be white for contrast */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-center">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
          N
        </div>
      </div>
    </div>
  );
};