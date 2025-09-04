import {
  ArchaeologyModel,
  LeadershipModel,
  MuseumsModel,
} from "../../../model/content.js";
import translate from "google-translate-api-x";

export const Connection = (req, res) => {
  res.status(200).send("Server is alive and working!");
};

export const UploadMuseumsdata = async (req, res) => {
  try {
    const { name, post, museums, address, email, contactNumber } = req.body;

    // Translate fields to Marathi
    const [nameMr, postMr, museumsMr, addressMr] = await Promise.all([
      translate(name, { to: "mr" }).then((res) => res.text),
      translate(post, { to: "mr" }).then((res) => res.text),
      translate(museums, { to: "mr" }).then((res) => res.text),
      translate(address, { to: "mr" }).then((res) => res.text),
    ]);

    const newMuseum = new MuseumsModel({
      name: { en: name, mr: nameMr },
      post: { en: post, mr: postMr },
      meuseums: { en: museums, mr: museumsMr },
      address: { en: address, mr: addressMr },
      email,
      contactNumber,
    });

    const saved = await newMuseum.save();

    return res
      .status(201)
      .json({ message: "Museum  data added successfully", data: saved });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "Email or contact number already exists" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const UploadArchaeologyrsdata = async (req, res) => {
  try {
    const { name, post, division, address, email, contactNumber } = req.body;

    const newArchaeology = new ArchaeologyModel({
      name,
      post,
      division,
      address,
      email,
      contactNumber,
    });

    const saved = await newArchaeology.save();

    return res
      .status(201)
      .json({ message: "Archaelogy data added successfully", data: saved });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "Email or contact number already exists" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

//Leadership API
export const uploadLeadershipdata = async (req, res) => {
  try {
    const { position, name, description, imageUrl, order } = req.body;

    // Validate required fields
    if (
      !position?.en?.trim() ||
      !position?.mr?.trim() ||
      !name?.en?.trim() ||
      !name?.mr?.trim()
    ) {
      return res
        .status(400)
        .json({ message: "Position and name are required." });
    }

    // Check for duplicate position
    const existing = await LeadershipModel.findOne({
      "position.en": position.en.trim(),
    });
    if (existing) {
      return res
        .status(409)
        .json({ message: "This position already exists in English." });
    }

    // Create new entry
    const newEntry = new LeadershipModel({
      position: {
        en: position.en.trim(),
        mr: position.mr.trim(),
      },
      name: {
        en: name.en.trim(),
        mr: name.mr.trim(),
      },
      description: {
        en: description?.en || "",
        mr: description?.mr || "",
      },
      imageUrl,
      order,
    });

    await newEntry.save();

    return res.status(201).json({
      message: "Leadership entry created successfully.",
      data: newEntry,
    });
  } catch (error) {
    console.error("Error creating leadership entry:", error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};
