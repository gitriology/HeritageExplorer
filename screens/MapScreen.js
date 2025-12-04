import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  ActivityIndicator,
  Text,
  TextInput,
  Button,
  TouchableOpacity,
  Modal,
  FlatList,
  Alert,
  Image,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { getDocs, collection } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import startNearbyTracking from "../utils/NearByNotifications";
import { navigationRef } from "../navigation/RootNavigation";

export default function MapScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [sites, setSites] = useState([]);
  const [filteredSites, setFilteredSites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const categoryEmojis = {
    Fort: "🏰",
    Palace: "👑",
    Temple: "🛕",
    Statue: "🗿",
    Natural: "🌳",
    Museum: "🏛️",
    "Historical Site": "📍",
  };

  const emojiMap = {
    Fort: "1f3f0",
    Palace: "1f451",
    Temple: "1f6d5",
    Statue: "1f5ff",
    Natural: "1f333",
    Museum: "1f3db",
    "Historical Site": "1f4cd",
  };

  // Fetch user location and heritage sites
  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setErrorMsg("Permission to access location was denied.");
          setLocation({ latitude: 12.9716, longitude: 77.5946 });
        } else {
          const loc = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
          });
          setLocation(loc.coords);
        }
      } catch (err) {
        console.log("Location error:", err);
        setErrorMsg("Could not get your location, using default location.");
        setLocation({ latitude: 12.9716, longitude: 77.5946 });
      }

      try {
        const querySnapshot = await getDocs(collection(db, "heritageSites"));
        const sitesData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSites(sitesData);
        setFilteredSites(sitesData);
      } catch (err) {
        console.log("Firestore fetch error:", err);
        setErrorMsg("Failed to load heritage sites.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Filter sites
  useEffect(() => {
    const results = sites.filter((site) => {
      const matchesName = site.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesCategory =
        selectedCategories.length > 0
          ? selectedCategories.includes(site.category)
          : true;
      return matchesName && matchesCategory;
    });
    setFilteredSites(results);
  }, [searchText, selectedCategories, sites]);

  // Nearby notifications (only when MapScreen is active)
  useEffect(() => {
    let subscription;
    (async () => {
      subscription = await startNearbyTracking(navigationRef);
    })();
    return () => {
      if (subscription && subscription.remove) subscription.remove();
    };
  }, []);

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const resetFilters = () => {
    setSearchText("");
    setSelectedCategories([]);
  };

  const handleSearch = () => {
    if (filteredSites.length > 0) {
      Alert.alert("Success", "Found and loaded on map!");
    } else {
      Alert.alert("Not Found", "No matching heritage sites found.");
    }
  };

  if (!location || loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

      {/* Search input + button */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search heritage sites..."
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
        <Button title="Search" onPress={handleSearch} />
      </View>

      {/* Category dropdown */}
      <TouchableOpacity
        style={styles.dropdownToggle}
        onPress={() => setDropdownVisible(!dropdownVisible)}
      >
        <Text>
          {selectedCategories.length > 0
            ? `Selected: ${selectedCategories.join(", ")}`
            : "Select Categories"}
        </Text>
      </TouchableOpacity>

      <Modal
        transparent
        visible={dropdownVisible}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dropdown}>
            <FlatList
              data={Object.keys(categoryEmojis)}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                const selected = selectedCategories.includes(item);
                return (
                  <TouchableOpacity
                    style={[
                      styles.checkbox,
                      { backgroundColor: selected ? "#4caf50" : "#fff" },
                    ]}
                    onPress={() => toggleCategory(item)}
                  >
                    <Text
                      style={{
                        color: selected ? "#fff" : "#000",
                        fontSize: 14,
                      }}
                    >
                      {categoryEmojis[item]} {item}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
            <Button title="Close" onPress={() => setDropdownVisible(false)} />
          </View>
        </View>
      </Modal>

      <Button title="Reset Filters" onPress={resetFilters} />

      <MapView
        style={styles.map}
        region={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      >
        {/* User marker */}
        <Marker
          coordinate={location}
          title="You are here"
          description="Current Location"
          pinColor="blue"
        />

        {/* Heritage site markers */}
        {filteredSites.map((site) => (
          <Marker
            key={site.id}
            coordinate={{ latitude: site.latitude, longitude: site.longitude }}
            onPress={() => navigation.navigate("Details", { site })}
          >
            <Image
              source={{
                uri: `https://twemoji.maxcdn.com/v/latest/72x72/${
                  emojiMap[site.category] || "1f4cd"
                }.png`,
              }}
              style={{ width: 40, height: 40 }}
            />
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    borderBottomWidth: 1,
    marginVertical: 5,
    padding: 5,
    borderRadius: 5,
    marginRight: 5,
  },
  errorText: {
    color: "red",
    textAlign: "center",
    margin: 5,
  },
  dropdownToggle: {
    borderWidth: 1,
    padding: 10,
    margin: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  dropdown: {
    width: 250,
    maxHeight: 300,
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 10,
  },
  checkbox: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    marginBottom: 4,
  },
});
