import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import { fetchGithubUser } from './api';

const ErrorAlert = ({ message }) => (
    <div
        id="error-message"
       className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3 max-w-xl mx-auto"
        role="alert"
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
        <div>
            <p className="text-red-800 font-medium text-sm">User Not Found</p>
            <p className="text-red-600 text-sm mt-0.5">{message}</p>
        </div>
    </div>
);

const LoadingSkeleton= () => (
   <div className="glass-card animate-pulse">
       <div className="flex items-start gap-4 mb-4">
           <div className="w-20 h-20 rounded-full bg-gray-200 flex-shrink-0" />
           <div className="flex-1 space-y-2 pt-2">
               <div className="h-5 bg-gray-200 rounded w-3/4" />
               <div className="h-4 bg-gray-200 rounded w-1/2" />
           </div>
       </div>
       <div className="h-px bg-gray-200 mb-4" />
       <div className="grid grid-cols-3 gap-3">
           {[0, 1, 2].map((i) => (
               <div key={i} className="h-16 bg-gray-200 rounded-lg" />
           ))}
       </div>
   </div>
);

export default function App() {
 const [profile, setProfile] = useState(null);
 const [isLoading, setIsLoading] = useState(false);
 const [error, setError] = useState(null);

 const handleSearch = async (username) => {
       setIsLoading(true);
       setError(null);
       setProfile(null);

       try {
         const result = await fetchGithubUser(username);
           if (result.success) {
               setProfile(result.data);
           } else {
               setError(result.message || 'Something went wrong.');
           }
       } catch (err) {
         const message =
             err.response?.data?.message ||
               'Could not fetch user. Make sure the backend is running.';
           setError(message);
       } finally {
           setIsLoading(false);
       }
   };

  return (
       <div className="min-h-screen py-12 px-4">
           {/* Header */}
           <header className="max-w-3xl mx-auto mb-8 text-center">
               <h1 className="text-3xl font-bold text-gray-900">
                   GitHub User Search
               </h1>
           </header>

           {/* Search */}
           <div className="max-w-2xl mx-auto mb-8">
               <SearchBar onSearch={handleSearch} isLoading={isLoading} />
           </div>

           {/* States */}
           <div className="max-w-2xl mx-auto">
               {isLoading && <LoadingSkeleton />}
               {!isLoading && error && <ErrorAlert message={error} />}
               {!isLoading && profile && <ProfileCard profile={profile} />}

               {/* Empty state */}
               {!isLoading && !error && !profile && (
                   <div className="text-center text-gray-500 py-12">
                       <p className="text-4xl mb-3">🔍</p>
                       <p className="text-sm">Enter a GitHub username to search</p>
                   </div>
               )}
           </div>
       </div>
   );
}
