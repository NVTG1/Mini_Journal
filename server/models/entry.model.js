import mongoose from 'mongoose';

// Entry Schema
const entrySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',  // Linking the entry to the user
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Model Creation
const Entry = mongoose.model('Entry', entrySchema);

export default Entry;