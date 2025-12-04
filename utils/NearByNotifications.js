// utils/NearByNotifications.js
import * as Location from "expo-location";
import { Alert } from "react-native";
import { getHeritageSites } from "./getSites";
import { getDistance } from "geolib"; // npm install geolib

let alreadyAlerted = new Set();

export default async function startNearbyTracking(navigationRef) {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    console.log("Location permission denied");
    return null;
  }

  const sites = await getHeritageSites();

  const subscription = await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      distanceInterval: 50, // check every 50m
    },
    (location) => {
      const { latitude, longitude } = location.coords;

      sites.forEach((site) => {
        const dist = getDistance(
          { latitude, longitude },
          { latitude: site.latitude, longitude: site.longitude }
        );

        if (dist < 5000 && !alreadyAlerted.has(site.id)) {
          alreadyAlerted.add(site.id);

          Alert.alert(
            "Nearby Heritage Site",
            `You are near ${site.name}. Want to explore it?`,
            [
              { text: "Later", style: "cancel" },
              {
                text: "View",
                onPress: () =>
                  navigationRef.current?.navigate("Details", { site }),
              },
            ]
          );
        }
      });
    }
  );

  return subscription; // return subscription for cleanup
}
