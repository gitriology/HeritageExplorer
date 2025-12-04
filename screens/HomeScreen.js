import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { UserContext } from "../contexts/UserContext";

export default function HomeScreen({ navigation }) {
  const { user, handleLogout } = useContext(UserContext);

  // Hardcoded Admin Email List
  const adminEmails = ["admin@email.com"]; // <-- CHANGE TO YOUR ADMIN EMAIL

  const isAdmin = user && adminEmails.includes(user.email);

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Explore Heritage Sites</Text>

        {!user ? (
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.loginButton]}
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.welcomeText}>
  Welcome, {user.email.split("@")[0]}
</Text>


            {/* Explore Map for both admin & user */}
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("Map")}
            >
              <Text style={styles.buttonText}>Explore Map</Text>
            </TouchableOpacity>

            {/* Admin Only Button */}
            {isAdmin && (
              <TouchableOpacity
                style={[styles.button, styles.adminBtn]}
                onPress={() => navigation.navigate("AdminUpload")}
              >
                <Text style={styles.buttonText}>Upload Heritage Site</Text>
              </TouchableOpacity>
            )}

            {/* Normal User Only Button */}
            {!isAdmin && (
              <TouchableOpacity
                style={[styles.button, styles.bookmarkBtn]}
                onPress={() => navigation.navigate("Bookmarks")}
              >
                <Text style={styles.buttonText}>Bookmarks</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.button, styles.logoutButton]}
              onPress={handleLogout}
            >
              <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, justifyContent: "center" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 40,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FFA500",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 5,
    marginTop: 10,
  },
  loginButton: {
    backgroundColor: "#28a745",
    marginTop: 20,
  },
  bookmarkBtn: {
    backgroundColor: "#FFA500",
  },
  adminBtn: {
    backgroundColor: "#007bff",
  },
  logoutButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  welcomeText: {
    fontSize: 20,
    color: "#fff",
    marginBottom: 20,
  },
});
