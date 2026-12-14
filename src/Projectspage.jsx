import { navigateTo } from './navigation.js';
import careerhelpi from './careerhelpi.png';
export default function Projectspage() {
    return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'darkblue',
        padding: '24px'
      }}
    >
      <h1 style={{fontFamily: 'Arial, sans-serif', fontWeight: 'bold', color: '#ffffff', marginBottom: '40px' }}>
        <div>
          <button onClick={() => navigateTo('/')}>
            Go to Homepage
          </button>
        </div>
        Projects Page
      </h1>
      <section>
        <h2 style={{ color: '#f8faff', marginBottom: '20px' }}>Career Helpi</h2>
        <p style={{ color: '#ffffff', marginBottom: '20px' }}>
          Collaborated with a team of developers to create a website that helps students find
          career opportunities based on their skills and interests using ChatGPT API.
        </p>
        <img
          src={careerhelpi}
          alt="Career Helpi"
          style={{ maxWidth: '100%', height: '300px', marginBottom: '20px' }}
        />
      </section>
      <section>
        <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>Sensify Website Redesign</h2>
        <p style={{ color: '#ffffff', marginBottom: '20px' }}>
          Collaborated with a team of developers to redesign a website belonging to Sensify,
          a research company affliated with the University of Delaware.
        </p>
      </section>
      <section>
        <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>Discord Bot Development</h2>
        <p style={{ color: '#ffffff', marginBottom: '20px' }}>
          Collaborated with a team of developers to maintain and develop channels for a discord bot
          used by a community of over 4000 users.
        </p>
      </section>
      <section>
        <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>Word Extension</h2>
        <p style={{ color: '#ffffff', marginBottom: '20px' }}>
          Created a browser extension that defines any highlighted word(s) on a webpage.
          </p>
      </section>
      <section>
        <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>Github Website</h2>
        <p style={{ color: '#ffffff', marginBottom: '20px' }}>
          Created this website to showcase what I did.
        </p>
      </section>
    </main>
  );
}