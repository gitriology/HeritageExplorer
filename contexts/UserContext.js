import React, { createContext, useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

export const UserContext = createContext();

const adminEmails = ["admin@email.com"]; // <-- Update admin emails here!

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const isAdmin = adminEmails.includes(currentUser.email);

        setUser({
          ...currentUser,
          role: isAdmin ? "admin" : "user",
        });
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, handleLogout, loading }}>
      {children}
    </UserContext.Provider>
  );
};
