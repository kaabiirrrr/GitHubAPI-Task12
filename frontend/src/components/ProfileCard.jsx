const GitHubIcon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3.405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0.315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
);

const CalendarIcon= () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const RepoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const ExternalLinkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

function StatCard({ icon, label, value }) {
    return (
        <div className="stat-card">
            <div className="flex justify-center mb-1 text-blue-600">{icon}</div>
            <div className="text-lg font-semibold text-gray-900">{value.toLocaleString()}</div>
            <div className="text-xs text-gray-500 font-medium mt-0.5">{label}</div>
        </div>
    );
}

function formatDate(dateStr) {
   const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function ProfileCard({ profile }) {
   return (
       <div className="glass-card">
           {/* Avatar + Name Section */}
           <div className="flex items-start gap-4 mb-4">
               <img
                   id="avatar-img"
                   src={profile.avatar}
                   alt={`${profile.username} avatar`}
                  className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 flex-shrink-0"
               />
               <div className="flex-1 min-w-0">
                   <h2 id="profile-name" className="text-xl font-bold text-gray-900 leading-tight truncate">
                       {profile.name || profile.username}
                   </h2>
                   <p id="profile-username" className="text-blue-600 font-medium text-sm mt-0.5">
                       @{profile.username}
                   </p>
                   {profile.bio && (
                       <p id="profile-bio" className="text-gray-600 text-sm mt-2 leading-relaxed line-clamp-3">
                           {profile.bio}
                       </p>
                   )}
               </div>
           </div>

           {/* Divider */}
           <div className="h-px bg-gray-200 mb-4" />

           {/* Stats */}
           <div className="grid grid-cols-3 gap-3 mb-4">
               <StatCard icon={<UsersIcon />} label="Followers" value={profile.followers} />
               <StatCard icon={<UsersIcon />} label="Following" value={profile.following} />
               <StatCard icon={<RepoIcon />} label="Repos" value={profile.publicRepos} />
           </div>

           {/* Joined date */}
           <div className="flex items-center gap-2 text-gray-600 text-sm mb-4 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
               <CalendarIcon />
               <span>
                   Joined <span className="text-gray-900 font-medium">{formatDate(profile.created_at)}</span>
               </span>
           </div>

           {/* CTA Button */}
           <a
               id="profile-link"
               href={profile.profileUrl}
               target="_blank"
               rel="noopener noreferrer"
              className="profile-btn"
           >
               <GitHubIcon />
               <span>View GitHub Profile</span>
               <ExternalLinkIcon />
           </a>
       </div>
   );
}
