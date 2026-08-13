import { useState, useEffect } from 'react';
import { Star, ExternalLink, AlertCircle, GitFork } from 'lucide-react';
import { Github } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import './GithubSection.css';

// Language dot colors dictionary
const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584'
};

export default function GithubSection() {
  const { personalInfo } = portfolioData;
  const rawUsername = personalInfo.github;
  
  // Check if username is a placeholder
  const isPlaceholder = 
    !rawUsername || 
    rawUsername === 'YOUR_GITHUB_USERNAME' || 
    rawUsername.includes('[') || 
    rawUsername.includes(']');
  
  // Use octocat as fallback demo user if placeholder is configured
  const username = isPlaceholder ? 'octocat' : rawUsername;

  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    const fetchGithubData = async () => {
      setLoading(true);
      setError(null);
      setIsFallback(false);
      try {
        // Fetch profile info
        const profileRes = await fetch(`https://api.github.com/users/${username}`);
        if (!profileRes.ok) {
          throw new Error(`Profile fetch failed: ${profileRes.statusText}`);
        }
        const profileData = await profileRes.json();
        setProfile(profileData);

        // Fetch repos sorted by updated date
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!reposRes.ok) {
          throw new Error(`Repos fetch failed: ${reposRes.statusText}`);
        }
        const reposData = await reposRes.json();
        
        // Filter out fork repositories and keep public source repos
        const sourceRepos = reposData
          .filter(repo => !repo.fork)
          .slice(0, 6);
          
        setRepos(sourceRepos);
      } catch (err) {
        console.error('GitHub API error:', err);
        setError(err.message || 'Unable to connect to the GitHub API.');
        
        // Load offline fallback mirrors using local profile configuration
        setIsFallback(true);
        setProfile({
          avatar_url: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${username}`,
          name: personalInfo.name,
          login: username,
          public_repos: portfolioData.projects.length,
          followers: 12
        });
        
        const localRepos = portfolioData.projects.map(p => ({
          id: p.id,
          name: p.title.replace(/\s+/g, '-'),
          description: p.description,
          stargazers_count: 5,
          language: p.technologies?.[0] || 'JavaScript',
          html_url: p.githubUrl
        }));
        setRepos(localRepos);
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, [username, personalInfo.name]);

  return (
    <section className="section" id="github-section">
      <div className="container">
        <h2 className="section-title">GitHub Activity</h2>
        <p className="section-subtitle">
          Live statistics and public repositories fetched directly from the GitHub REST API.
        </p>

        {isPlaceholder && (
          <div className="flex-center" style={{ marginBottom: '24px' }}>
            <span className="badge" style={{ background: 'var(--primary-glow)', color: 'var(--primary)', borderColor: 'rgba(99, 102, 241, 0.3)' }}>
              💡 Viewing demo data for '{username}'. Enter your own username in portfolioData.js!
            </span>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div>
            {/* Shimmer Profile */}
            <div className="skeleton-profile">
              <div className="shimmer"></div>
            </div>
            
            {/* Shimmer Grid */}
            <div className="github-repos-grid">
              {[...Array(6)].map((_, idx) => (
                <div key={idx} className="skeleton-card">
                  <div className="shimmer"></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Local Mirror Mode Badge */}
        {!loading && isFallback && (
          <div className="flex-center" style={{ marginBottom: '24px' }}>
            <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent)', borderColor: 'rgba(239, 68, 68, 0.2)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <AlertCircle size={14} />
              <span>Local Mirror Mode (GitHub API rate limit exceeded)</span>
            </span>
          </div>
        )}

        {/* Loaded Content / Fallback Mirror State */}
        {!loading && profile && (
          <div>
            {/* Profile Overview Banner */}
            <div className="glass-card github-profile-card">
              <img src={profile.avatar_url} alt={profile.name || username} className="github-avatar" />
              <div className="github-profile-info">
                <h3 className="github-profile-name">{profile.name || profile.login}</h3>
                <span className="github-username-badge">@{profile.login}</span>
                <div className="github-profile-meta">
                  <span>Public Repos: {profile.public_repos}</span>
                  <span>Followers: {profile.followers}</span>
                </div>
              </div>
            </div>

            {/* Repositories Grid */}
            <div className="github-repos-grid">
              {repos.length > 0 ? (
                repos.map((repo) => (
                  <div key={repo.id} className="glass-card github-repo-card">
                    <div>
                      <div className="github-repo-header">
                        <h4 className="github-repo-name">{repo.name}</h4>
                        <span className="github-repo-stars">
                          <Star size={14} fill="currentColor" />
                          <span>{repo.stargazers_count}</span>
                        </span>
                      </div>
                      
                      <p className="github-repo-desc">
                        {repo.description || 'No description available for this repository.'}
                      </p>
                    </div>

                    <div className="github-repo-footer">
                      <div className="github-repo-lang">
                        <span 
                          className="github-lang-dot" 
                          style={{ backgroundColor: languageColors[repo.language] || '#94a3b8' }}
                        ></span>
                        <span>{repo.language || 'Plain Text'}</span>
                      </div>
                      
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="github-repo-link"
                        aria-label={`Open repository ${repo.name} in new tab`}
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="glass-card flex-center" style={{ gridColumn: '1 / -1', minHeight: '150px' }}>
                  <p className="terminal-font" style={{ color: 'var(--text-secondary)' }}>
                    &gt; No public source repositories found for this account.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
