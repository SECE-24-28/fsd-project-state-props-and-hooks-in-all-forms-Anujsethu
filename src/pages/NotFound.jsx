import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound-content">
        <h1 className="notfound-code">404</h1>
        <h2 className="notfound-title">Page Not Found</h2>
        <p className="notfound-msg">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/dashboard" className="btn btn-primary"><Home size={16} /> Back to Dashboard</Link>
      </div>
    </div>
  );
}
