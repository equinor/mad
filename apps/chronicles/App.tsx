import React, { useEffect, useMemo } from "react";
import useCachedResources from "./hooks/useCachedResources";
import {
    AppearancePreferenceProvider,
    useAppearancePreference,
} from "./hooks/AppearancePreference";
import { useBreakpoint, EDSProvider } from "@equinor/mad-components";
import {
    Envelope,
    addTelemetryInitializer,
    trackCustom,
    ErrorBoundary,
    setOfflineBanner,
} from "@equinor/mad-core";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Navigation from "./navigation";
import { StatusBar } from "react-native";
import * as APP from "./app.json";

export default function App() {
    return (
        <AppearancePreferenceProvider>
            <AppContent />
        </AppearancePreferenceProvider>
    );
}

const AppContent = () => {
    const { isLoaded } = useAppearancePreference();
    const isLoadingComplete = useCachedResources(isLoaded);

    const breakpoint = useBreakpoint();
    const deviceType = useMemo(() => {
        return breakpoint === "xs" ? "phone" : "tablet";
    }, [breakpoint]);
    useEffect(() => {
        trackCustom("This is logging before the app is initialized");
        const appVersionEnvelope: Envelope = item => {
            if (item.data) {
                item.data["app-version"] = APP.expo.version;
            }
        };
        setOfflineBanner(true);
        addTelemetryInitializer(appVersionEnvelope);
    }, []);

    if (!isLoadingComplete || !isLoaded) {
        return null;
    } else {
        return (
            <SafeAreaProvider>
                <ThemedApp deviceType={deviceType} />
            </SafeAreaProvider>
        );
    }
};

const ThemedApp = ({ deviceType }: { deviceType: "phone" | "tablet" }) => {
    const { colorScheme } = useAppearancePreference();
    return (
        <EDSProvider colorScheme={colorScheme} density={deviceType}>
            <ErrorBoundary>
                <StatusBar barStyle={colorScheme === "dark" ? "light-content" : "dark-content"} />
                <Navigation colorScheme={colorScheme} />
            </ErrorBoundary>
        </EDSProvider>
    );
};
