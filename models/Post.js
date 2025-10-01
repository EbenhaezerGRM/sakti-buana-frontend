import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title.'],
  },
  content: {
    type: String,
    required: [true, 'Please provide content.'],
  },
  slug: {
    type: String,
    required: [true, 'Please provide a slug.'],
    unique: true,
  },
}, { timestamps: true });

export default mongoose.models?.Post || mongoose.model('Post', PostSchema);