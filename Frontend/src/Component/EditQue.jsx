import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import './edit.css';

function EditQuestion() {
  const [form, setForm] = useState({ text:'', A:'', B:'', C:'', D:'', answer:'', category:'', difficulty:'' });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/question').then(res => {
      const q = res.data.find(q => q.id === parseInt(id));
      if (q) setForm(q);
    });
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.put(`/question/${id}`, form);
    alert("Updated");
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="text" placeholder="question" onChange={handleChange} value={form.text} />
      <input name="A" placeholder="option A" onChange={handleChange} value={form.A} />
      <input name="B" placeholder="option B" onChange={handleChange} value={form.B} />
      <input name="C" placeholder="option C" onChange={handleChange} value={form.C} />
      <input name="D" placeholder="option D" onChange={handleChange} value={form.D} />
      <input name="answer" placeholder="Correct (A/B/C/D)" onChange={handleChange} value={form.answer} />
      <input name="category" placeholder="Category" onChange={handleChange} value={form.category} />
      <input name="difficulty" placeholder="Difficulty" onChange={handleChange} value={form.difficulty} />
      <button type="submit">Update</button>
    </form>
  );
}

export default EditQuestion;
