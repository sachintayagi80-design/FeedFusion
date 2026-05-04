'use client';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { useGetNewsQuery } from '../store/services/newsApi';
import ContentCard from '../components/feed/ContentCard';

export default function DashboardPage() {
  const { categories } = useSelector((state: RootState) => state.preferences);
  
  // Failsafe: if no categories, default to 'general'
  const currentCategory = categories.length > 0 ? categories[0] : 'general';
  const { data, isLoading, error } = useGetNewsQuery(currentCategory);

  if (isLoading) return <p className="p-10 text-center font-semibold">Loading your personalized feed...</p>;
  if (error) return <p className="p-10 text-center text-red-500 font-medium">Error loading content. Please check your API key.</p>;

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold capitalize">{currentCategory} Feed</h1>
        <p className="text-slate-500">Based on your preferences</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.articles?.map((article: any, index: number) => (
          <ContentCard key={index} item={article} />
        ))}
      </div>
    </div>
  );
}