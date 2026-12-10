import React from 'react';
import { userData } from '../github-portfolio/data/user-data.js';
import { navigateTo } from './navigation.js';

const pageStyle = {
  minHeight: '100vh',
  backgroundColor: '#071329',
  color: '#f8fafc',
  padding: '32px 24px',
  fontFamily: 'Arial, sans-serif'
};

const linkStyle = {
  color: '#7dd3fc',
  textDecoration: 'none'
};

async function fetchGitHubJson(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed (${response.status}).`);
  }

  return response.json();
}

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = React.useState(null);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const controller = new AbortController();
    const username = encodeURIComponent(userData.githubUser);

    Promise.all([
      fetchGitHubJson(`https://api.github.com/users/${username}`, controller.signal),
      fetchGitHubJson(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, controller.signal)
    ])
      .then(([profile, repositories]) => {
        const popularRepositories = repositories
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 8);

        setPortfolio({ profile, repositories: popularRepositories });
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load GitHub data.');
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <main style={pageStyle}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <button onClick={() => navigateTo('/')} style={{ marginBottom: '28px' }}>
          Home
        </button>

        <header style={{ marginBottom: '36px' }}>
          <p style={{ color: '#7dd3fc', marginBottom: '8px' }}>GITHUB PORTFOLIO</p>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', margin: '0 0 12px' }}>
            {portfolio?.profile.name || userData.githubUser}
          </h1>
          {portfolio && (
            <>
              {portfolio.profile.bio && (
                <p style={{ color: '#cbd5e1', fontSize: '1.1rem' }}>{portfolio.profile.bio}</p>
              )}
              <p style={{ color: '#94a3b8' }}>
                {portfolio.profile.public_repos} public repositories
                {' | '}
                {portfolio.profile.followers} followers
              </p>
              <a href={userData.github} target="_blank" rel="noreferrer" style={linkStyle}>
                Visit GitHub profile
              </a>
            </>
          )}
        </header>

        {error ? (
          <p role="alert" style={{ color: '#fca5a5' }}>
            Could not load the GitHub portfolio: {error}
          </p>
        ) : !portfolio ? (
          <p role="status" style={{ color: '#cbd5e1' }}>Loading GitHub portfolio...</p>
        ) : (
          <section aria-labelledby="repositories-heading">
            <h2 id="repositories-heading" style={{ marginBottom: '18px' }}>Featured repositories</h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '16px'
              }}
            >
              {portfolio.repositories.map((repository) => (
                <article
                  key={repository.id}
                  style={{
                    backgroundColor: '#10213b',
                    border: '1px solid #263a57',
                    borderRadius: '12px',
                    padding: '20px'
                  }}
                >
                  <h3 style={{ margin: '0 0 10px' }}>
                    <a href={repository.html_url} target="_blank" rel="noreferrer" style={linkStyle}>
                      {repository.name}
                    </a>
                  </h3>
                  <p style={{ minHeight: '48px', color: '#cbd5e1', lineHeight: 1.5 }}>
                    {repository.description || 'No description provided.'}
                  </p>
                  <p style={{ color: '#94a3b8', marginBottom: 0 }}>
                    {repository.language || 'No language listed'}
                    {' | Stars: '}
                    {repository.stargazers_count}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
