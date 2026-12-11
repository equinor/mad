import React from "react";
import { LoginScreen } from "@equinor/mad-core";
import { useIsFocused } from "@react-navigation/native";
import { StatusBar } from "react-native";

export const SampleLoginScreen = () => {
    const isFocused = useIsFocused();
    return (
        <>
            {/* Core's login screen has a light background even in dark mode. */}
            {isFocused && <StatusBar barStyle="dark-content" />}
            <LoginScreen
                onAuthenticationSuccessful={() => console.log("Yay!")}
                onAuthenticationFailed={() => console.log("Nay!")}
            />
        </>
    );
};
