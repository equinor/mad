import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance, Platform } from "react-native";
import useColorScheme from "./useColorScheme";

type AppearancePreference = "system" | "light" | "dark";

type AppearanceContextValue = {
    preference: AppearancePreference;
    colorScheme: "light" | "dark";
    isLoaded: boolean;
    setPreference: (preference: AppearancePreference) => void;
};

const STORAGE_KEY = "chronicles.appearance";
const AppearanceContext = createContext<AppearanceContextValue | undefined>(undefined);

export const AppearancePreferenceProvider = ({ children }: React.PropsWithChildren) => {
    const systemColorScheme = useColorScheme();
    const [preference, setPreferenceState] = useState<AppearancePreference>("system");
    const [loaded, setLoaded] = useState(false);
    const changed = useRef(false);
    const pendingWrite = useRef(Promise.resolve());

    useEffect(() => {
        let mounted = true;
        AsyncStorage.getItem(STORAGE_KEY)
            .then(value => {
                if (!mounted || changed.current || value === null) return;
                if (value === "system" || value === "light" || value === "dark") {
                    setPreferenceState(value);
                } else {
                    console.error("Invalid saved Chronicles appearance preference:", value);
                }
            })
            .catch(error =>
                console.error("Failed to load Chronicles appearance preference:", error),
            )
            .finally(() => {
                if (mounted) setLoaded(true);
            });
        return () => {
            mounted = false;
        };
    }, []);

    useEffect(() => {
        if (loaded && Platform.OS !== "web") {
            Appearance.setColorScheme(preference === "system" ? "unspecified" : preference);
        }
    }, [loaded, preference]);

    const setPreference = useCallback((value: AppearancePreference) => {
        changed.current = true;
        setPreferenceState(value);
        pendingWrite.current = pendingWrite.current
            .then(() => AsyncStorage.setItem(STORAGE_KEY, value))
            .catch(error =>
                console.error("Failed to save Chronicles appearance preference:", error),
            );
    }, []);

    return (
        <AppearanceContext.Provider
            value={{
                preference,
                isLoaded: loaded,
                colorScheme:
                    preference === "system"
                        ? systemColorScheme === "dark"
                            ? "dark"
                            : "light"
                        : preference,
                setPreference,
            }}
        >
            {children}
        </AppearanceContext.Provider>
    );
};

export const useAppearancePreference = () => {
    const context = useContext(AppearanceContext);
    if (!context) throw new Error("useAppearancePreference requires AppearancePreferenceProvider");
    return context;
};
