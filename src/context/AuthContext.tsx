import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { loadFirebase } from "../lib/firebaseLazy";
// PERF (2026-12-21): Firebase SDK loads lazily via loadFirebase() instead of
// static imports. Static imports pulled the ~991KB admin-panel chunk (which
// contained Firebase) into modulepreload on every public page. Behaviour is
// unchanged; auth state resolves a tick later, `loading` covers the gap.

export interface SavedProjectItem {
  id: string;
  projectId: string;
  title: string;
  category: string;
  imageUrl?: string;
  savedAt: string;
}

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  plotArea?: string;
  projectType: string;
  location?: string;
  message: string;
  status: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  savedProjects: SavedProjectItem[];
  userInquiries: InquiryItem[];
  signInGoogle: () => Promise<User | null>;
  signInGuest: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  toggleBookmark: (project: { id: string; title: string; category: string; imageUrl?: string }) => Promise<boolean>;
  isBookmarked: (projectId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [savedProjects, setSavedProjects] = useState<SavedProjectItem[]>([]);
  const [userInquiries, setUserInquiries] = useState<InquiryItem[]>([]);

  useEffect(() => {
    let unsubscribeAuth: (() => void) | undefined;
    let cancelled = false;
    // Defer the Firebase download until the browser is idle so it never
    // competes with first paint/LCP on public pages. Sign-in actions call
    // loadFirebase() directly and are not delayed.
    const start = () => loadFirebase()
      .then((fb) => {
        if (cancelled) return;
        unsubscribeAuth = fb.onAuthStateChanged(fb.auth, (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
      })
      .catch((err) => {
        console.warn("Firebase load notice:", err);
        if (!cancelled) setLoading(false);
      });
    const idleId = typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(start, { timeout: 3000 })
      : window.setTimeout(start, 1500);
    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId as number);
      else window.clearTimeout(idleId as number);
      unsubscribeAuth?.();
    };
  }, []);

  // Listen to user's saved projects
  useEffect(() => {
    if (!user) {
      setSavedProjects([]);
      return;
    }

    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    loadFirebase().then((fb) => {
      if (cancelled) return;
      const q = fb.query(
        fb.collection(fb.db, "saved_projects"),
        fb.where("userId", "==", user.uid)
      );
      unsubscribe = fb.onSnapshot(q, (snapshot) => {
      const items: SavedProjectItem[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as SavedProjectItem);
      });
        setSavedProjects(items);
      }, (error) => {
        console.warn("Saved projects snapshot notice:", error);
      });
    }).catch((err) => console.warn("Firebase load notice:", err));

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [user]);

  // Listen to user's inquiries
  useEffect(() => {
    if (!user) {
      setUserInquiries([]);
      return;
    }

    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    loadFirebase().then((fb) => {
      if (cancelled) return;
      const q = fb.query(
        fb.collection(fb.db, "inquiries"),
        fb.where("userId", "==", user.uid)
      );
      unsubscribe = fb.onSnapshot(q, (snapshot) => {
      const items: InquiryItem[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as InquiryItem);
      });
      // Sort newest first
      items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setUserInquiries(items);
      }, (error) => {
        console.warn("Inquiries snapshot notice:", error);
      });
    }).catch((err) => console.warn("Firebase load notice:", err));

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [user]);

  const signInGoogle = async () => {
    const fb = await loadFirebase();
    return await fb.signInWithGoogle();
  };

  const signInGuest = async () => {
    const fb = await loadFirebase();
    return await fb.loginAsGuest();
  };

  const signOutUser = async () => {
    const fb = await loadFirebase();
    await fb.logOut();
  };

  const toggleBookmark = async (project: { id: string; title: string; category: string; imageUrl?: string }) => {
    if (!user) {
      // Prompt sign in
      const loggedUser = await signInGoogle();
      if (!loggedUser) return false;
      const fb = await loadFirebase();
      return await fb.toggleSaveProject(loggedUser.uid, project);
    }
    const fb = await loadFirebase();
    return await fb.toggleSaveProject(user.uid, project);
  };

  const isBookmarked = (projectId: string) => {
    return savedProjects.some((p) => p.projectId === projectId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        savedProjects,
        userInquiries,
        signInGoogle,
        signInGuest,
        signOutUser,
        toggleBookmark,
        isBookmarked,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
