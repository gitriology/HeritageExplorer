export const uploadImageToCloudinary = async (imageUri) => {
  const cloudName = "dxeo9xwtr";
  const uploadPreset = "heritage_explorer";

  const formData = new FormData();
  formData.append("file", {
    uri: imageUri,
    type: "image/jpeg",
    name: "heritage.jpg",
  });
  formData.append("upload_preset", uploadPreset);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await response.json();
    return data.secure_url; // returns uploaded image URL
  } catch (error) {
    console.log("Cloudinary upload error:", error);
    return null;
  }
};
