import Subscriber from "../models/Subscriber.js";

// @desc    Subscribe email
// @route   POST /api/subscribe
// @access  Public
export const addSubscriber = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const exists = await Subscriber.findOne({ email });

    if (exists) {
      return res.status(400).json({ message: "Email already subscribed" });
    }

    const subscriber = await Subscriber.create({ email });

    res.status(201).json({
      message: "Subscribed successfully",
      subscriber,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Subscription failed" });
  }
};
