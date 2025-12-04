import { db } from "./firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { uploadImageToCloudinary } from "../utils/uploadToCloudinary";

export const addHeritageSite = async ({
  name,
  description = "",
  trivia = "",
  category = "",
  latitude,
  longitude,
  imageUri,
}) => {
  try {
    const imageURL = await uploadImageToCloudinary(imageUri);
    if (!imageURL) throw new Error("Image upload failed");

    const docRef = await addDoc(collection(db, "heritageSites"), {
      name,
      description,
      trivia,
      category,
      latitude,
      longitude,
      imageURL,
      createdAt: new Date(),
    });

    console.log("Heritage site added with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.log("Error adding heritage site:", error);
    throw error;
  }
};
