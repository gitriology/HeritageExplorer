import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { getHeritageSites } from "../utils/getSites";

// Map category to Twemoji CDN codes
const emojiMap = {
  Fort: "1f3f0",
  Palace: "1f451",
  Temple: "1f6d5",
  Statue: "1f5ff",
  Natural: "1f333",
  Museum: "1f3db",
  "Historical Site": "1f4cd",
};

// Haversine formula for distance in km
const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default function NearbyExplorerScreen({ route, navigation }) {
  const { currentSite } = route.params;
  const [sites, setSites] = useState([]);
  const [nearbySites, setNearbySites] = useState([]);

  // Fetch heritage sites
  useEffect(() => {
    const fetchSites = async () => {
      const allSites = await getHeritageSites();
      setSites(
        allSites.map((s) => ({
          ...s,
          latitude: Number(s.latitude),
          longitude: Number(s.longitude),
        }))
      );
    };
    fetchSites();
  }, []);

  // Calculate nearby sites
  useEffect(() => {
    if (!sites.length) return;

    const nearby = sites
      .filter((s) => s.id !== currentSite.id)
      .map((s) => ({
        ...s,
        distance: getDistanceFromLatLonInKm(
          currentSite.latitude,
          currentSite.longitude,
          s.latitude,
          s.longitude
        ),
      }))
      .filter((s) => s.distance <= 5) // within 5 km
      .sort((a, b) => a.distance - b.distance);

    setNearbySites(nearby);
  }, [sites]);

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: currentSite.latitude,
          longitude: currentSite.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Current site marker */}
        <Marker
          coordinate={{
            latitude: currentSite.latitude,
            longitude: currentSite.longitude,
          }}
          title={currentSite.name}
        >
          <Image
            source={{
              uri: currentSite.image || `https://twemoji.maxcdn.com/v/latest/72x72/${emojiMap[currentSite.category] || "1f4cd"}.png`,
            }}
            style={{ width: 45, height: 45 }}
          />
        </Marker>

        {/* Nearby site markers */}
        {nearbySites.map((site) => (
          <Marker
            key={site.id}
            coordinate={{ latitude: site.latitude, longitude: site.longitude }}
            onPress={() => navigation.navigate("Details", { site })}
          >
            <Image
              source={{
                uri: site.image || `https://twemoji.maxcdn.com/v/latest/72x72/${emojiMap[site.category] || "1f4cd"}.png`,
              }}
              style={{ width: 40, height: 40 }}
            />
          </Marker>
        ))}

        {/* Polyline connecting trail */}
        <Polyline
          coordinates={[currentSite, ...nearbySites].map((s) => ({
            latitude: s.latitude,
            longitude: s.longitude,
          }))}
          strokeColor="#ff6347"
          strokeWidth={3}
        />
      </MapView>

      {/* Flat list of nearby sites */}
      <FlatList
        data={nearbySites}
        keyExtractor={(item) => item.id.toString()}
        style={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => navigation.navigate("Details", { site: item })}
          >
            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
            <Text>{item.distance.toFixed(2)} km away</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    position: "absolute",
    bottom: 0,
    backgroundColor: "#fff",
    width: "100%",
    maxHeight: 200,
  },
  listItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});
