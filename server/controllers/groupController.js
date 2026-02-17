import Group from "../models/group.js";
import crypto from "crypto";

// CREATE GROUP
export const createGroup = async (req, res) => {
  try {
    const { name, description, ownerId } = req.body;

    const inviteCode = crypto.randomBytes(4).toString("hex");

    const group = new Group({
      name,
      description,
      inviteCode,
      owner: ownerId,
      members: [ownerId],
    });

    await group.save();

    res.status(201).json({
      message: "Group created ✅",
      group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// JOIN GROUP
export const joinGroup = async (req, res) => {
  try {
    const { inviteCode, userId } = req.body;

    const group = await Group.findOne({ inviteCode });

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    if (!group.members.includes(userId)) {
      group.members.push(userId);
      await group.save();
    }

    res.json({ message: "Joined group ✅", group });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
