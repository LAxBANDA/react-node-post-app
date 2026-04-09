export const ADD_POST = 'ADD_POST';
export const REMOVE_POST = 'REMOVE_POST';
export const FETCH_POSTS = 'FETCH_POSTS';

export const addPost = (post) => {
    return async (dispatch) => {
        try {
            const response = await fetch('/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(post),
            });

            const data = await response.json();
            dispatch({
                type: ADD_POST,
                payload: data,
            });
        } catch (error) {
            console.error('Error creating post:', error);
        }
    };
};

export const removePost = (postId) => {
    return async (dispatch) => {
        try {
            await fetch(`/api/posts/${postId}`, {
                method: 'DELETE',
            });
            dispatch({
                type: REMOVE_POST,
                payload: postId,
            });
        } catch (error) {
            console.error('Error deleting post:', error);
        }
    };
};

const API_URL = process.env.REACT_APP_API_URL || '/api';

export const fetchPosts = () => {
    return async (dispatch) => {
        try {
            const response = await fetch(`${API_URL}/posts`);
            const data = await response.json();
            dispatch({
                type: FETCH_POSTS,
                payload: data,
            });
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    };
};
