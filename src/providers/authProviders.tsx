import { onAuthStateChanged, type User } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase";
import { ref, set } from "firebase/database";
import { realtimeDataBase } from "../firebase/firebase";

type AuthContextType = {
  user: User | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe=onAuthStateChanged(auth, async (currentUser) => {

      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        try {
          const userRef = ref(realtimeDataBase, `users/${currentUser.uid}`);

          await set(userRef, {
            email: currentUser.email,
            displayName: currentUser.displayName ?? "",
          });
        } catch (error) {
          console.error(error);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);