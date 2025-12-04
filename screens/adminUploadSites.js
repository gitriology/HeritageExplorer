import React, { useState, useContext } from "react";
import {
  View,
  TextInput,
  Button,
  Image,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";
import { addHeritageSite } from "../firebase/addHeritageSite";
import { UserContext } from "../contexts/UserContext";

export default function AdminUploadSites({ navigation }) {
  const { user } = useContext(UserContext);

  const [image, setImage] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [trivia, setTrivia] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [state, setState] = useState("Karnataka");
  const [country, setCountry] = useState("India");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);

  const adminEmails = ["admin@email.com"];

  const categoryEmojis = {
    "Fort": "🏰",
    "Palace": "👑",
    "Temple": "🛕",
    "Statue": "🗿",
    "Natural": "🌳",
    "Museum": "🏛️",
    "Historical Site": "📍"
  };

  if (!user || !adminEmails.includes(user.email)) {
    return (
      <View style={styles.center}>
        <Button title="Not authorized" disabled />
      </View>
    );
  }

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const fetchCoordinates = async () => {
    if (!name || !city || !state || !country) {
      Alert.alert("Missing Fields", "Please fill Name, City, State, and Country");
      return;
    }

    try {
      setLoadingLocation(true);
      const query = encodeURIComponent(`${name}, ${city}, ${state}, ${country}`);
      const url = `https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`;

      const response = await fetch(url, {
        headers: { "User-Agent": "heritage-app/1.0" },
      });

      const data = await response.json();

      if (!data || data.length === 0) {
        Alert.alert(
          "Not Found",
          "Couldn't locate this heritage site. You can manually enter latitude and longitude."
        );
        return;
      }

      const result = data[0];
      const lat = parseFloat(result.lat);
      const lon = parseFloat(result.lon);

      if (!lat || !lon) {
        Alert.alert(
          "Invalid Data",
          "Could not extract proper coordinates. Please enter manually."
        );
        return;
      }

      setLatitude(lat.toString());
      setLongitude(lon.toString());
      Alert.alert("Location Found", "Coordinates auto-filled successfully!");
    } catch (error) {
      console.log("Geocoding error:", error);
      Alert.alert("Error", "Failed to fetch coordinates. Enter manually.");
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleUpload = async () => {
    if (!image || !name || !latitude || !longitude) {
      Alert.alert("Missing Fields", "Image, Name, and Location are required.");
      return;
    }

    try {
      await addHeritageSite({
        name,
        description,
        trivia,
        category,
        city,
        state,
        country,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        imageUri: image,
      });

      Alert.alert("Success", "Heritage site uploaded!");
      setImage(null);
      setName("");
      setDescription("");
      setTrivia("");
      setCategory("");
      setLatitude("");
      setLongitude("");
    } catch (err) {
      Alert.alert("Upload Failed", err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <KeyboardAwareScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 50 }}
        enableOnAndroid={true}
        extraScrollHeight={30}
        keyboardOpeningTime={0}
        showsVerticalScrollIndicator={true}
      >
        <Button title="Pick Image" onPress={pickImage} />
        {image && <Image source={{ uri: image }} style={styles.img} />}

        <TextInput
          placeholder="Site Name *"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          placeholder="City *"
          style={styles.input}
          value={city}
          onChangeText={setCity}
        />
        <TextInput
          placeholder="State *"
          style={styles.input}
          value={state}
          onChangeText={setState}
        />
        <TextInput
          placeholder="Country *"
          style={styles.input}
          value={country}
          onChangeText={setCountry}
        />

        <Button title="Get Coordinates" onPress={fetchCoordinates} />
        {loadingLocation && <ActivityIndicator size="small" style={{ marginVertical: 8 }} />}

        <TextInput
          placeholder="Description"
          style={styles.input}
          value={description}
          onChangeText={setDescription}
        />
        <TextInput
          placeholder="Trivia"
          style={styles.input}
          value={trivia}
          onChangeText={setTrivia}
        />

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={category}
            onValueChange={(itemValue) => setCategory(itemValue)}
            mode="dropdown"
          >
            <Picker.Item label="Select Category" value="" />
            {Object.keys(categoryEmojis).map((cat) => (
              <Picker.Item
                key={cat}
                label={`${categoryEmojis[cat]} ${cat}`}
                value={cat}
              />
            ))}
          </Picker>
        </View>

        <TextInput
          placeholder="Latitude"
          style={styles.input}
          value={latitude}
          onChangeText={setLatitude}
        />
        <TextInput
          placeholder="Longitude"
          style={styles.input}
          value={longitude}
          onChangeText={setLongitude}
        />

        <View style={{ marginBottom: 30 }}>
          <Button title="Upload Heritage Site" onPress={handleUpload} />
        </View>
      </KeyboardAwareScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  img: { width: "100%", height: 200, marginVertical: 10, borderRadius: 8 },
  input: { borderBottomWidth: 1, marginVertical: 10, padding: 5 },
  pickerContainer: { borderBottomWidth: 1, marginVertical: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
