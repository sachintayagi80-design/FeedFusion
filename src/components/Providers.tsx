'use client';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { darkMode } = useSelector((state: RootState) => state.preferences);
  
  return (
    <html lang="en" className={darkMode ? 'dark' : ''}>
      <body className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeWrapper>{children}</ThemeWrapper>
    </Provider>
  );
}