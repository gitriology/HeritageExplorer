import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider as PaperProvider } from "react-native-paper";
import AppNavigator from "./navigation/AppNavigator";
import { BookmarksProvider } from "./contexts/BookmarksContext";
import { UserProvider } from "./contexts/UserContext";
import { NavigationContainer } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import * as Location from "expo-location";
import startNearbyTracking from "./utils/NearByNotifications";
import { navigationRef } from "./navigation/RootNavigation";

export default function App() {

  // Start nearby location monitoring
  // useEffect(() => {
  //   (async () => {
  //     const { status } = await Location.requestForegroundPermissionsAsync();
  //     if (status === "granted") {
  //       startNearbyTracking(navigationRef);
  //     } else {
  //       console.log("Location permission not granted");
  //     }
  //   })();
  // }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <PaperProvider>
        <UserProvider>
          <BookmarksProvider>
            <NavigationContainer ref={navigationRef}>
              <AppNavigator />
            </NavigationContainer>
          </BookmarksProvider>
        </UserProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
