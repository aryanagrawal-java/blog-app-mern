const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    text: {
      type: String,
      required: [true, 'Comment text is required'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', commentSchema);
