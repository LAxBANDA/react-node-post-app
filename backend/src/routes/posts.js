const express = require('express');
const PostsController = require('../controllers/postsController');

const router = express.Router();

function setPostRoutes(app, db) {
    const postsController = new PostsController(db);

    router.post('/', postsController.createPost.bind(postsController));
    router.delete('/:id', postsController.deletePost.bind(postsController));
    router.get('/', postsController.getPosts.bind(postsController));

    app.use('/api/posts', router);
}

module.exports = {
    setPostRoutes,
};