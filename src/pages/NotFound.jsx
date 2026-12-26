import { Link } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';

const NotFound = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '40px 20px' }}>
      <Navbar />
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '4rem', marginBottom: '10px', color: 'var(--primary)' }}>
        404
      </h1>
      <h2 style={{ marginBottom: '12px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '460px', marginBottom: '24px' }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
