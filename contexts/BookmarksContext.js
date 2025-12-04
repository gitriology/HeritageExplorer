// contexts/BookmarksContext.js
import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const BookmarksContext = createContext();

export const BookmarksProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  // Load bookmarks from AsyncStorage on mount
  useEffect(() => {
    const loadBookmarks = async () => {
      try {
        const data = await AsyncStorage.getItem("bookmarks");
        if (data) setBookmarks(JSON.parse(data));
      } catch (error) {
        console.log("Error loading bookmarks:", error);
      }
    };
    loadBookmarks();
  }, []);

  // Save bookmarks to AsyncStorage whenever bookmarks change
  useEffect(() => {
    const saveBookmarks = async () => {
      try {
        await AsyncStorage.setItem("bookmarks", JSON.stringify(bookmarks));
      } catch (error) {
        console.log("Error saving bookmarks:", error);
      }
    };
    saveBookmarks();
  }, [bookmarks]);

  // Add bookmark (skip duplicates)
  const addBookmark = (site) => {
    setBookmarks((prev) => {
      if (prev.find((b) => b.id === site.id)) return prev; // skip duplicates
      return [...prev, site];
    });
  };

  // Remove bookmark
  const removeBookmark = (siteId) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== siteId));
  };

  return (
    <BookmarksContext.Provider value={{ bookmarks, addBookmark, removeBookmark }}>
      {children}
    </BookmarksContext.Provider>
  );
};
