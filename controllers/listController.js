import List from "../models/list.js";
import jwt from "jsonwebtoken";

export async function createList(req, res) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { title, location, description, price, images } = req.body;

    const newList = new List({
      title,
      location,
      description,
      price,
      images,
      userId: decoded.id,
      userName: `${decoded.firstName} ${decoded.lastName}`,
    });

    const savedList = await newList.save();
    res.status(201).json(savedList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create listing" });
  }
}

export async function getList(req, res) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const lists = await List.find({ userId: decoded.id }); 
    res.json(lists);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to retrieve travel experiences" });
  }
}

export async function getAllLists(req, res) {
  try {
    const lists = await List.find().sort({ createdAt: -1 });
    res.json(lists);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to retrieve travel experiences" });
  }
}

export async function updateList(req, res) {
  try {
    const id = req.params.id;
    const updated = await List.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update experience" });
  }
}

export async function deleteList(req, res) {
  try {
    const id = req.params.id;
    await List.findByIdAndDelete(id);
    res.json({ message: "Experience deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete experience" });
  }
}

export async function likeList(req, res) {
  try {
    const { userId } = req.body;
    const { id } = req.params;

    const list = await List.findById(id);
    if (!list) return res.status(404).json({ message: "Experience not found" });

    if (list.likes.includes(userId)) {
      list.likes = list.likes.filter(uid => uid !== userId);
    } else {
      list.likes.push(userId);
    }

    await list.save();
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to like/unlike experience" });
  }
}

// export async function likeList(req, res) {
//   try {
//     const { userId } = req.body;
//     const { id } = req.params;

//     const list = await List.findById(id);
//     if (!list) {
//       return res.status(404).json({ message: "Experience not found" });
//     }

//     const alreadyLiked = list.likes.some(
//       (uid) => uid.toString() === userId
//     );

//     if (alreadyLiked) {
//       // remove like
//       list.likes = list.likes.filter(
//         (uid) => uid.toString() !== userId
//       );
//     } else {
//       // add like
//       list.likes.push(userId);
//     }

//     await list.save();

//     res.json(list);

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to like/unlike experience" });
//   }
// }