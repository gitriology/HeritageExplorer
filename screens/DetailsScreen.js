import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Linking,
  Alert,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Share,
  ImageBackground,
} from "react-native";
import { BookmarksContext } from "../contexts/BookmarksContext";
import * as Location from "expo-location";

// Map types to background images


export default function DetailsScreen({ route, navigation }) {
  const { site } = route.params;
  const { addBookmark, removeBookmark, bookmarks } = useContext(BookmarksContext);

  const [loading, setLoading] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    setIsBookmarked(bookmarks.some((b) => b.id === site.id));
  }, [bookmarks]);

  const handleToggleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(site.id);
      Alert.alert("Bookmark Removed", `${site.name} removed from bookmarks.`);
    } else {
      addBookmark(site);
      Alert.alert("Bookmark Added", `${site.name} added to bookmarks.`);
    }
  };

  const handleGetDirections = async () => {
    try {
      setLoading(true);
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return Alert.alert("Permission Denied");

      const { coords } = await Location.getCurrentPositionAsync({});
      const destLat = Number(site.latitude);
      const destLng = Number(site.longitude);

      if (!destLat || !destLng || isNaN(destLat) || isNaN(destLng)) {
        return Alert.alert("Invalid destination coordinates");
      }

      const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}`;
      Linking.openURL(mapsUrl);
    } catch (err) {
      console.log("Directions Error:", err);
      Alert.alert("Error fetching directions");
    } finally {
      setLoading(false);
    }
  };

  const handleMoreInfo = () => {
    const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(site.name)}`;
    Linking.openURL(wikiUrl).catch(() => {
      Alert.alert("Error", "Unable to open link");
    });
  };

  const handleShare = async () => {
    try {
      const message = `🌟 Discover this amazing heritage site with Heritage Explorer App! 🌟

🏛 Name: ${site.name}
📝 Description: ${site.description}

Learn more and explore: https://en.wikipedia.org/wiki/${encodeURIComponent(site.name)}

Shared via Heritage Explorer App 🚀
Happy exploring! 📍`;

      await Share.share({ message });
    } catch (error) {
      Alert.alert("Error", "Unable to share site info");
    }
  };

  // Select background based on site.type
  const bgImage = require("../assets/default_bg.jpg");

  return (
    <ImageBackground source={bgImage} style={styles.background} blurRadius={2}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        <Text style={styles.title}>{site.name}</Text>

        <View style={styles.card}>
          <Image source={{ uri: site.imageURL }} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{site.description}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Trivia</Text>
          <Text style={styles.triviaBox}>{site.trivia}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.button,
              isBookmarked ? styles.removeBookmarkBtn : styles.addBookmarkBtn,
            ]}
            onPress={handleToggleBookmark}
          >
            <Text style={styles.buttonText}>
              {isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleGetDirections}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Get Directions</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.moreInfoBtn]}
            onPress={handleMoreInfo}
          >
            <Text style={styles.buttonText}>More Info</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.exploreNearbyBtn]}
            onPress={() =>
              navigation.navigate("NearbyExplorer", { currentSite: site })
            }
          >
            <Text style={styles.buttonText}>Explore Nearby</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.shareBtn]}
            onPress={handleShare}
          >
            <Text style={styles.buttonText}>Share</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { flex: 1, padding: 10, backgroundColor: "rgba(0,0,0,0.2)" },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  image: { width: "100%", height: 180, borderRadius: 12, resizeMode: "cover" },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#333",
  },
  description: { fontSize: 15, color: "#555" },
  triviaBox: {
    fontSize: 15,
    padding: 10,
    backgroundColor: "#fef3c7",
    borderRadius: 8,
    color: "#333",
  },
  buttonContainer: { marginTop: 8, gap: 4 }, // reduced gap from 6 -> 4
  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 7, // reduced vertical padding
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 2, // reduced from 4 -> 2
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 13 },
  addBookmarkBtn: { backgroundColor: "#1e90ff" },
  removeBookmarkBtn: { backgroundColor: "#dc3545" },
  moreInfoBtn: { backgroundColor: "#007bff" },
  exploreNearbyBtn: { backgroundColor: "#ff6347" },
  shareBtn: { backgroundColor: "#32cd32" },
});
