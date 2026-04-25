import postService from "../services/postService.js";

class PostController {
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async showCreateForm(req, res) {
    try {
      const users = await postService.getUsers();
      res.render("new-post", { users });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const { userId, title, content, hashtags, imageUrl } = req.body;

      const hashtagsArray =
        typeof hashtags === "string" && hashtags.trim().length > 0
          ? hashtags
              .split(",")
              .map((h) => h.trim())
              .filter(Boolean)
          : [];

      await postService.createPost(userId, {
        title,
        content,
        hashtags: hashtagsArray,
        imageUrl,
      });

      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async showEditForm(req, res) {
    try {
      const { id } = req.params;
      const post = await postService.getPostById(id);
      const users = await postService.getUsers();
      if (!post) return res.status(404).json({ error: "Post no encontrado" });

      res.render("edit-post", { post, users });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { userId, title, content, hashtags, imageUrl } = req.body;

      const hashtagsArray =
        typeof hashtags === "string" && hashtags.trim().length > 0
          ? hashtags
              .split(",")
              .map((h) => h.trim())
              .filter(Boolean)
          : [];

      await postService.updatePost(id, {
        title,
        content,
        user: userId,
        hashtags: hashtagsArray,
        imageUrl,
      });

      res.redirect("/posts");
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      await postService.deletePost(id);
      res.redirect("/posts");
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new PostController();

