import { useState, useEffect } from "react";
import auth from "@react-native-firebase/auth";

const ERRORS: Record<string, string> = {
  "auth/user-not-found": "Aucun compte trouvé.",
  "auth/wrong-password": "Mot de passe incorrect.",
  "auth/email-already-in-use": "Email déjà utilisé.",
};

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return auth().onAuthStateChanged(u => { setUser(u as any); setLoading(false); });
  }, []);

  const signIn = async (email: string, password: string) => {
    try { await auth().signInWithEmailAndPassword(email, password); }
    catch (e: any) { setError(ERRORS[e.code] || "Erreur."); }
  };

  const signUp = async (email: string, password: string) => {
    try { await auth().createUserWithEmailAndPassword(email, password); }
    catch (e: any) { setError(ERRORS[e.code] || "Erreur."); }
  };

  return { user, loading, error, signIn, signUp, signOut: () => auth().signOut() };
}
