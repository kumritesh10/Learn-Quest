import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface User {
  id: string;
  name: string;
  email: string;
  level: number;
  avatarColor: string;
}

interface AppState {
  isLoggedIn: boolean;
  user: User | null;
  xp: number;
  streak: number;
  hearts: number;
  gems: number;
  completedLessons: string[];
}

interface AppContextValue extends AppState {
  login: (email: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  addXP: (amount: number) => void;
  loseHeart: () => void;
  restoreHearts: () => void;
  completeLesson: (lessonId: string) => void;
}

const AVATAR_COLORS = [
  "#58CC02",
  "#1cb0f6",
  "#ce82ff",
  "#FFD700",
  "#FF4B4B",
  "#FF9600",
];

const defaultState: AppState = {
  isLoggedIn: false,
  user: null,
  xp: 0,
  streak: 0,
  hearts: 5,
  gems: 500,
  completedLessons: [],
};

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = "@geniuss_app_state";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          const saved = JSON.parse(raw) as AppState;
          setState(saved);
        } catch {
          // ignore corrupt data
        }
      }
    });
  }, []);

  const save = useCallback((next: AppState) => {
    setState(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const login = useCallback(
    async (email: string, name: string) => {
      const user: User = {
        id: Date.now().toString(),
        name,
        email,
        level: 1,
        avatarColor:
          AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      };
      save({
        ...state,
        isLoggedIn: true,
        user,
        xp: 0,
        streak: 1,
        hearts: 5,
        gems: 500,
        completedLessons: [],
      });
    },
    [state, save]
  );

  const logout = useCallback(async () => {
    save(defaultState);
  }, [save]);

  const addXP = useCallback(
    (amount: number) => {
      save({ ...state, xp: state.xp + amount, gems: state.gems + amount });
    },
    [state, save]
  );

  const loseHeart = useCallback(() => {
    save({ ...state, hearts: Math.max(0, state.hearts - 1) });
  }, [state, save]);

  const restoreHearts = useCallback(() => {
    save({ ...state, hearts: 5 });
  }, [state, save]);

  const completeLesson = useCallback(
    (lessonId: string) => {
      if (!state.completedLessons.includes(lessonId)) {
        save({
          ...state,
          completedLessons: [...state.completedLessons, lessonId],
          xp: state.xp + 10,
          streak: state.streak + 1,
        });
      }
    },
    [state, save]
  );

  return (
    <AppContext.Provider
      value={{
        ...state,
        login,
        logout,
        addXP,
        loseHeart,
        restoreHearts,
        completeLesson,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
