'use client';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { toggleCategory, setDarkMode } from '../../store/slices/preferencesSlice';

const AVAILABLE_CATEGORIES = ['technology', 'sports', 'business', 'entertainment', 'science', 'health'];

export default function SettingsPage() {
  const dispatch = useDispatch();
  const { categories, darkMode } = useSelector((state: RootState) => state.preferences);

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">User Settings</h1>

      <section className="mb-10 p-6 border rounded-xl bg-white dark:bg-slate-900 shadow-sm">
        <h2 className="text-xl font-semibold mb-2">Content Preferences</h2>
        <p className="text-sm text-slate-500 mb-6">Select categories to follow</p>
        
        <div className="flex flex-wrap gap-3">
          {AVAILABLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => dispatch(toggleCategory(cat))}
              className={`px-4 py-2 rounded-full border transition-all font-medium ${
                categories.includes(cat)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-transparent text-slate-600 border-slate-300 hover:border-blue-400'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <section className="p-6 border rounded-xl bg-white dark:bg-slate-900 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <span className="font-medium text-slate-700 dark:text-slate-200">Dark Mode</span>
          <button
            onClick={() => dispatch(setDarkMode(!darkMode))}
            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors ${
              darkMode ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <div className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform ${
              darkMode ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>
        </div>
      </section>
    </div>
  );
}