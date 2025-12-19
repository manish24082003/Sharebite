const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    userId: String,
    email: String,
    donorName: String,
    country: String,
    state: String,
    district: String,
    address: String,
    meals: Number,
    phone: String,
    donationDate: Date,
    expiryTimeHours: Number,
    notes: String,

    location: String,

    donationTimestamp: { type: Date, default: Date.now },

    // ✅ Receiver details
    isReceived: { type: Boolean, default: false },
    receiverId: String,
    receiverName: String,
    receiverPhone: String,
    receiverAddress: String,
    receiverEmail: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
