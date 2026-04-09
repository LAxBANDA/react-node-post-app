import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchPosts } from './redux/actions';
import Form from './components/Form';
import Filter from './components/Filter';
import PostList from './components/PostList';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Mis Posts</h1>
      </header>

      <section className="filter-section">
        <Filter filter={filterText} onFilterChange={setFilterText} />
      </section>

      <section className="posts-section">
        <PostList filter={filterText} />
      </section>

      <section className="create-section">
        <Form />
      </section>
    </div>
  );
}

export default App;
