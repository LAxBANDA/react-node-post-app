class PostsController {
    constructor(db) {
        this.db = db;
    }

    async createPost(req, res) {
        const { name, description } = req.body;
        try {
            const result = await this.db.query(
                'INSERT INTO posts (name, description) VALUES ($1, $2) RETURNING id, name, description',
                [name, description]
            );
            res.status(201).json(result.rows[0]);
        } catch (error) {
            console.error('Error creating post:', error);
            res.status(500).json({ error: 'Error creating post' });
        }
    }

    async deletePost(req, res) {
        const { id } = req.params;
        try {
            const result = await this.db.query(
                'DELETE FROM posts WHERE id = $1 RETURNING id, name, description',
                [id]
            );
            if (result.rowCount) {
                res.status(200).json(result.rows[0]);
            } else {
                res.status(404).json({ error: 'Post not found' });
            }
        } catch (error) {
            console.error('Error deleting post:', error);
            res.status(500).json({ error: 'Error deleting post' });
        }
    }

    async getPosts(req, res) {
        try {
            const result = await this.db.query('SELECT id, name, description FROM posts ORDER BY id DESC');
            res.status(200).json(result.rows);
        } catch (error) {
            console.error('Error fetching posts:', error);
            res.status(500).json({ error: 'Error fetching posts' });
        }
    }
}

module.exports = PostsController;