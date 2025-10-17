import mongoose from 'mongoose';
const ItemSchema = new mongoose.Schema(
    {
        id: {type: String, required: true, unique: true, trim: true},
        name: {type: String, required: true, trim: true},
    },
    {timestamps: true}
);

export default mongoose.model('Item', ItemSchema);