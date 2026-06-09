const mongoose = require('mongoose');

// MongoDB Connection Initialization
const initDb = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is not defined in environment variables.");
    }
    await mongoose.connect(uri);
    console.log("Connected to MongoDB Atlas successfully.");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    throw err;
  }
};

// User Schema Definition
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  mobile: String,
  address: String,
  aadhar_number: String,
  created_at: { type: Date, default: Date.now }
});

const UserModel = mongoose.model('User', userSchema);

// User CRUD Helpers (Maintaining same interface as SQLite version)
const User = {
  create: async (userData) => {
    const user = new UserModel(userData);
    const result = await user.save();
    return { id: result._id };
  },

  findAll: async () => {
    return await UserModel.find().sort({ created_at: -1 }).lean();
  },

  findById: async (id) => {
    const user = await UserModel.findById(id).lean();
    if (user) {
      // Convert MongoDB _id to id for compatibility with the frontend
      return { ...user, id: user._id };
    }
    return null;
  },

  update: async (id, userData) => {
    const result = await UserModel.findByIdAndUpdate(id, userData, { new: true });
    return { changes: result ? 1 : 0 };
  },

  delete: async (id) => {
    const result = await UserModel.findByIdAndDelete(id);
    return { changes: result ? 1 : 0 };
  }
};

module.exports = {
  initDb,
  User
};
