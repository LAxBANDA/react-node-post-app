import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../redux/actions';

const Form = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && description) {
            const newPost = { name, description };
            dispatch(addPost(newPost));
            setName('');
            setDescription('');
        }
    };

    return (
        <form className="create-form" onSubmit={handleSubmit}>
            <div className="form-field">
                <label htmlFor="name">Nombre</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div className="form-field">
                <label htmlFor="description">Descripción</label>
                <input
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Crear</button>
        </form>
    );
};

export default Form;
