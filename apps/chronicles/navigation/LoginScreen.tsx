import React from "react";
import { LoginScreen } from "@equinor/mad-core";
import { useIsFocused } from "@react-navigation/native";
import { StatusBar } from "react-native";

export const SampleLoginScreen = () => {
    const isFocused = useIsFocused();
    return (
        <>
            {isFocused && <StatusBar barStyle="dark-content" />}
            <LoginScreen
                onAuthenticationSuccessful={() => console.log("Yay!")}
                onAuthenticationFailed={() => console.log("Nay!")}
            />
        </>
    );
};
