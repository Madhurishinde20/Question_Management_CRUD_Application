import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddQuestion from './Component/AddQue';
import QuestionList from './Component/QueList';
import EditQuestion from './Component/EditQue';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">View</Link> | <Link to="/add">Add</Link>
      </nav>
      <Routes>
        <Route path="/" element={<QuestionList />} />
        <Route path="/add" element={<AddQuestion />} />
        <Route path="/edit/:id" element={<EditQuestion />} />
      </Routes>
    </Router>
  );
}

export default App;
