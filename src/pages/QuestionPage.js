import React from 'react';
import { Link } from 'react-router-dom';
import QuestionComponent from '../components/question/QuestionComponent';
import '../styles/QuestionPage.css';

function QuestionPage() {
  return (
    <div className="question-page">
      <div className="question-header">
        <div>
          <h1>❓ Question Page</h1>
          <p className="subtitle">Complete the assigned questions to finish this lab</p>
        </div>
        <Link to="/" className="back-btn">← Back to Home</Link>
      </div>

      <div className="question-content">
        <QuestionComponent />
      </div>

      <footer className="question-footer">
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/tasks">Tasks</Link>
        </nav>
        <p>© 2024 Stack Track Lab | Lab ID: 6</p>
      </footer>
    </div>
  );
}

export default QuestionPage;
