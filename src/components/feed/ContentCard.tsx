import { motion } from 'framer-motion';

export default function ContentCard({ item }: { item: any }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      // Added dark:border-gray-800 to make the card edges look cleaner in dark mode
      className="p-4 border dark:border-gray-800 rounded-xl shadow-md bg-white dark:bg-gray-900 transition-colors"
    >
      {item.urlToImage && (
        <img src={item.urlToImage} alt={item.title} className="w-full h-40 object-cover rounded-lg mb-3" />
      )}
      
      {/* ADDED: text-gray-900 for light mode and dark:text-white for visibility in dark mode */}
      <h3 className="font-bold text-lg line-clamp-2 text-gray-900 dark:text-white">
        {item.title}
      </h3>
      
      {/* IMPROVED: text-gray-400 is usually good, but text-gray-300 pops a bit better on gray-900 */}
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-3">
        {item.description}
      </p>
      
      <a 
        href={item.url} 
        target="_blank" 
        // ADDED: dark:text-blue-400 to make the link a bit brighter in dark mode
        className="inline-block mt-4 text-blue-500 dark:text-blue-400 font-medium hover:underline"
      >
        Read More →
      </a>
    </motion.div>
  );
}