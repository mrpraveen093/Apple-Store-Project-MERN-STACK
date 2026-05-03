import mongoose from 'mongoose';

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/apple-store';
await mongoose.connect(uri);
const orderSchema = new mongoose.Schema({ product: String, model: String, color: String, storage: String, quantity: Number, totalPrice: Number, timestamp: Date });
const Order = mongoose.model('Order', orderSchema);
const count = await Order.countDocuments();
const orders = await Order.find().sort({ timestamp: -1 }).limit(5);
console.log('count =', count);
console.log(JSON.stringify(orders, null, 2));
await mongoose.disconnect();
