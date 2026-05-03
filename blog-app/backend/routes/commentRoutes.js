const express = require('express');
const router = express.Router();
const {
  getCommentsByPost,
  createComment,
  deleteComment,
} = require('../controllers/commentController');

router.get('/:postId', getCommentsByPost);
router.post('/:postId', createComment);
router.delete('/:id', deleteComment);

module.exports = router;
