import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removePost } from '../redux/actions';

const PostList = ({ filter }) => {
    const posts = useSelector((state) => state.posts);
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        dispatch(removePost(id));
    };

    const visiblePosts = filter
        ? posts.filter((post) => post.name.toLowerCase().includes(filter.toLowerCase()))
        : posts;

    return (
        <div className="post-list-container">
            <table className="posts-table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {visiblePosts.length === 0 ? (
                        <tr>
                            <td colSpan="3" className="empty-row">
                                No hay posts disponibles
                            </td>
                        </tr>
                    ) : (
                        visiblePosts.map((post) => (
                            <tr key={post.id || `${post.name}-${post.description}`}>
                                <td>{post.name}</td>
                                <td>{post.description}</td>
                                <td>
                                    <button className="delete-button" onClick={() => handleDelete(post.id)}>
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default PostList;
