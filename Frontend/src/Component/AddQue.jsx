import React,{useState} from 'react';
import api from '../api';
import './addque.css';

function AddQuestion(){
    const[form,setForm]=useState({
        text:'',
        A:'',
        B:'',
        C:'',
        D:'',
        answer:'',
        category:'',
        difficulty:''
    });
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]: e.target.value});
    };

   const handleSubmit=async(e)=>{
     e.preventDefault();
     try{
        await api.post('/question',form);
        alert('Question added');
        setForm({
           text:'',
        A:'',
        B:'',
        C:'',
        D:'',
        answer:'',
        category:'',
        difficulty:'' 
        });
       }
       catch(error){
         console.error(error);
         alert("problem to add question");
       }
   };

   return (
  <div className="form-container">
    <h2>Add New Question</h2>
    <form onSubmit={handleSubmit} className="question-form">
      <input name="text" placeholder="Question" onChange={handleChange} value={form.text} />
      <input name="A" placeholder="Option A" onChange={handleChange} value={form.A} />
      <input name="B" placeholder="Option B" onChange={handleChange} value={form.B} />
      <input name="C" placeholder="Option C" onChange={handleChange} value={form.C} />
      <input name="D" placeholder="Option D" onChange={handleChange} value={form.D} />
      <input name="answer" placeholder="Correct Answer (A/B/C/D)" onChange={handleChange} value={form.answer} />
      <input name="category" placeholder="Category" onChange={handleChange} value={form.category} />
      <input name="difficulty" placeholder="Difficulty" onChange={handleChange} value={form.difficulty} />
      <button type="submit">➕ Add Question</button>
    </form>
  </div>
);
}
export default AddQuestion;
