// navigation/RootNavigation.js
import { createNavigationContainerRef } from "@react-navigation/native";

// Create a ref to be used for navigation outside components
export const navigationRef = createNavigationContainerRef();

// Optional helper function (makes it easier to navigate)
export function navigate(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}
