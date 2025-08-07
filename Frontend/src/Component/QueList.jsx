import React,{useEffect,useState} from 'react';
import api from '../api';
import './quelist.css';
import{Link} from 'react-router-dom';

function QuestionList(){
    const[questions,setQuestions]=useState([]);
    const[search,setSearch]=useState('');

    const fetchQuestion=async ()=>{
        const res=await api.get('/question?q='+ search);
        console.log(res.data);
        setQuestions(res.data);
    };

    useEffect(()=>{
       fetchQuestion();
    },[search]);

    const handleDelete=async(id)=>{
      if (window.confirm("Delete this question?")) {
      await api.delete(`/question/${id}`);
      fetchQuestion(); 
    }
  };

return (
  <div className="question-list-container">
    <h2>Question List</h2>
    <input
      className="search-input"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <table className="question-table">
      <thead>
        <tr>
          <th>Question</th><th>A</th><th>B</th><th>C</th><th>D</th>
          <th>Answer</th><th>Category</th><th>Difficulty</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {questions.length === 0 ? (
          <tr>
            <td colSpan="9" className="no-results">No results</td>
          </tr>
        ) : (
          questions.map((q) => (
            <tr key={q.id}>
              <td>{q.text}</td>
              <td>{q.A}</td>
              <td>{q.B}</td>
              <td>{q.C}</td>
              <td>{q.D}</td>
              <td>{q.answer}</td>
              <td>{q.category}</td>
              <td>{q.difficulty}</td>
              <td>
                <Link to={`/edit/${q.id}`} className="edit-link">Edit</Link> |{' '}
                <button className="delete-button" onClick={() => handleDelete(q.id)}>Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
);

}

export default QuestionList;