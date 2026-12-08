import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
  // Only the title (name) and content are required; the slug is generated from the title.
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  writer: { type: String, default: '' },
  readingTime: { type: String, default: '' },
  content: { type: String, required: true },
  bannerImage: { type: String, default: '' },
  
  // SEO FIELDS:
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' },
  canonicalUrl: { type: String, default: '' },       // ✅ ADDED
  schemaMarkup: { type: String, default: '' },       // ✅ ADDED
}, {
  timestamps: true,
});

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);