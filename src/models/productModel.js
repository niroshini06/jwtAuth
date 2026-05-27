import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
      unique: true,
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);