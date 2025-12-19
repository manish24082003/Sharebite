const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

// ✅ Create a new donation
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      email,
      donorName,
      country,
      state,
      district,
      address,
      meals,
      phone,
      donationDate,
      expiryTimeHours,
      notes,
      donationTimestamp,
      location, // ✅ Add this line
    } = req.body;

    const donation = new Donation({
      userId,
      email,
      donorName,
      country,
      state,
      district,
      address,
      meals,
      phone,
      donationDate,
      expiryTimeHours,
      notes,
      donationTimestamp: donationTimestamp || new Date(),
      location, // ✅ Save this to DB
    });

    await donation.save();
    res.status(201).json({ message: "Donation saved successfully", donation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving donation", error });
  }
});

// ✅ Get all donations for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const donations = await Donation.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json({ donations });
  } catch (err) {
    console.error("Error fetching donations:", err);
    res.status(500).json({ message: "Error fetching donations", error: err });
  }
});

// ✅ Delete a donation
router.delete("/:id", async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    res.json({ message: "Donation deleted successfully" });
  } catch (err) {
    console.error("Error deleting donation:", err);
    res.status(500).json({ message: "Error deleting donation", error: err });
  }
});

// ✅ Mark donation as received
router.put("/:id/receive", async (req, res) => {
  try {
    const { receiverId, receiverName, receiverPhone, receiverAddress } =
      req.body;

    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      {
        receiverId, // ✅ store logged-in user’s ID
        receiverName,
        receiverPhone,
        receiverAddress,
        isReceived: true,
      },
      { new: true }
    );

    res.json({ message: "Donation marked as received", donation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating donation", error });
  }
});

// ✅ Cancel receiving — allowed for donor or receiver (matched by email)
router.put("/:id/cancel", async (req, res) => {
  try {
    const { email } = req.body; // email from logged-in user

    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    const donation = await Donation.findById(req.params.id);
    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    // ✅ Allow cancel if logged-in user is either donor or receiver
    const isDonor = donation.email === email;
    const isReceiver = donation.receiverEmail === email;

    if (!isDonor && !isReceiver) {
      return res.status(403).json({
        message:
          "You are not authorized to cancel this donation. Only the donor or receiver can cancel.",
      });
    }

    // ✅ Reset receiver details
    donation.isReceived = false;
    donation.receiverId = null;
    donation.receiverName = null;
    donation.receiverPhone = null;
    donation.receiverAddress = null;
    donation.receiverEmail = null;

    await donation.save();

    res.json({ message: "Receiving cancelled successfully", donation });
  } catch (error) {
    console.error("Error cancelling donation:", error);
    res.status(500).json({ message: "Error cancelling receive", error });
  }
});


// ✅ Get all donations (for receiver dashboard)
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json({ donations });
  } catch (err) {
    console.error("Error fetching all donations:", err);
    res
      .status(500)
      .json({ message: "Error fetching all donations", error: err });
  }
});

module.exports = router;
