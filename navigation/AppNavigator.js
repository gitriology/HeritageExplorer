import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import MapScreen from "../screens/MapScreen";
import RegisterScreen from "../screens/RegisterScreen";
import LoginScreen from "../screens/LoginScreen";
import AdminUploadScreen from "../screens/adminUploadSites";
import DetailsScreen from "../screens/DetailsScreen";
import BookmarksScreen from "../screens/BookMarksScreen";
import NearbyExplorerScreen from "../screens/NearbyExplorerScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Map" component={MapScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="AdminUpload" component={AdminUploadScreen} />
      <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="NearbyExplorer" component={NearbyExplorerScreen} options={{ title: "Explore Nearby" }}/>
    </Stack.Navigator>
  );
}
