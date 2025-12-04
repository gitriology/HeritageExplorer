import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export const getHeritageSites = async () => {
  try {
    const sitesCol = collection(db, "heritageSites");
    const snapshot = await getDocs(sitesCol);
    const sites = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    return sites;
  } catch (err) {
    console.log("Firestore fetch error:", err);
    return [];
  }
};
