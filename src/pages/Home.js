import React from 'react';
import QuestionComponent from '../components/question/QuestionComponent';

// TODO: Replace placeholder values with actual student and lab identifiers
const STUDENT_ID = '24WH5A0502';
const LAB_ID = '6';

function Home() {
  return (
    <div>
      <h1>Stack Track Lab</h1>
      <p>Student ID: {STUDENT_ID}</p>
      <p>Lab ID: {LAB_ID}</p>
      <QuestionComponent />
    </div>
  );
}

export default Home;
