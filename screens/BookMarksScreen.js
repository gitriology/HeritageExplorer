import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ImageBackground,
} from "react-native";
import { BookmarksContext } from "../contexts/BookmarksContext";
import { Swipeable } from "react-native-gesture-handler";

export default function BookmarksScreen({ navigation }) {
  const { bookmarks, removeBookmark } = useContext(BookmarksContext);

  // Render right action (Delete button)
  const renderRightActions = (progress, dragX, id) => {
    const scale = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [1, 0],
      extrapolate: "clamp",
    });

    return (
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => removeBookmark(id)}
      >
        <Animated.Text
          style={{
            color: "#fff",
            fontWeight: "bold",
            transform: [{ scale }],
          }}
        >
          Delete
        </Animated.Text>
      </TouchableOpacity>
    );
  };

  const renderItem = ({ item }) => (
    <Swipeable
      renderRightActions={(progress, dragX) =>
        renderRightActions(progress, dragX, item.id)
      }
    >
      <View style={styles.card}>
        <Image source={{ uri: item.imageURL }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.title}>{item.name}</Text>
          <Text numberOfLines={2} style={styles.description}>
            {item.description}
          </Text>
          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.viewButton}
              onPress={() => navigation.navigate("Details", { site: item })}
            >
              <Text style={styles.viewButtonText}>View</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Swipeable>
  );

  return (
    <ImageBackground
      source={require("../assets/background_bg.jpg")}
      style={styles.background}
      blurRadius={2}
    >
      {!bookmarks.length ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No bookmarks yet.</Text>
          <Text style={styles.emptyText}>
            Tap on any heritage site to bookmark it!
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 15 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  card: {
    flexDirection: "row",
    marginBottom: 18,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.95)",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: 120,
    height: 120,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    resizeMode: "cover",
  },
  info: {
    flex: 1,
    padding: 14,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginVertical: 6,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  viewButton: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  viewButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    borderRadius: 12,
    marginVertical: 8,
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },
});
