const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, default: null },
  category: {
    type: String,
    required: true,
    enum: ['Microcontrollers', 'Sensors', 'Displays', 'Power', 'Components', 'Modules', 'Tools']
  },
  image: { type: String, required: true },
  stock: { type: Number, default: 10 },
  tags: [{ type: String }],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
