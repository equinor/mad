/// <reference types="jest" />

import React from "react";
import { Appearance, Button, Platform, Text } from "react-native";
import mockAsyncStorage from "@react-native-async-storage/async-storage/jest/async-storage-mock";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, configure, fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { AppearancePreferenceProvider, useAppearancePreference } from "./AppearancePreference";

jest.mock("@react-native-async-storage/async-storage", () => mockAsyncStorage);
jest.mock("./useColorScheme", () => () => mockSystemColorScheme);

let mockSystemColorScheme: "light" | "dark" = "light";

configure({ asyncUtilTimeout: 10000 });

const Consumer = () => {
    const { colorScheme, isLoaded, preference, setPreference } = useAppearancePreference();
    return (
        <>
            <Text>{`${preference}:${colorScheme}`}</Text>
            <Text>{isLoaded ? "loaded" : "loading"}</Text>
            <Button title="Dark" onPress={() => setPreference("dark")} />
            <Button title="Light" onPress={() => setPreference("light")} />
            <Button title="System" onPress={() => setPreference("system")} />
        </>
    );
};

const App = () => (
    <AppearancePreferenceProvider>
        <Consumer />
    </AppearancePreferenceProvider>
);

beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
    jest.spyOn(Appearance, "setColorScheme").mockImplementation(() => undefined);
    mockSystemColorScheme = "light";
});

afterEach(() => {
    jest.restoreAllMocks();
});

test("follows the system by default and restores that behavior after an override", async () => {
    const { rerender } = render(<App />);
    await screen.findByText("loaded");
    expect(screen.getByText("system:light")).toBeTruthy();

    mockSystemColorScheme = "dark";
    rerender(<App />);
    expect(screen.getByText("system:dark")).toBeTruthy();

    fireEvent.press(screen.getByText("Dark"));
    expect(screen.getByText("dark:dark")).toBeTruthy();
    await waitFor(() =>
        expect(AsyncStorage.setItem).toHaveBeenCalledWith("chronicles.appearance", "dark"),
    );
    expect(Appearance.setColorScheme).toHaveBeenCalledWith("dark");

    mockSystemColorScheme = "dark";
    fireEvent.press(screen.getByText("System"));
    rerender(<App />);
    expect(screen.getByText("system:dark")).toBeTruthy();
    await waitFor(() =>
        expect(AsyncStorage.setItem).toHaveBeenLastCalledWith("chronicles.appearance", "system"),
    );
    expect(Appearance.setColorScheme).toHaveBeenLastCalledWith("unspecified");
});

test("restores a saved preference and keeps rapid changes in order", async () => {
    await AsyncStorage.setItem("chronicles.appearance", "dark");
    render(<App />);
    await screen.findByText("loaded");
    expect(screen.getByText("dark:dark")).toBeTruthy();
    jest.clearAllMocks();
    fireEvent.press(screen.getByText("Light"));
    fireEvent.press(screen.getByText("Dark"));
    await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledTimes(2));
    await waitFor(() =>
        expect(AsyncStorage.setItem).toHaveBeenLastCalledWith("chronicles.appearance", "dark"),
    );
    await waitFor(async () =>
        expect(await AsyncStorage.getItem("chronicles.appearance")).toBe("dark"),
    );
});

test("applies the app theme without calling the unsupported web appearance override", async () => {
    jest.replaceProperty(Platform, "OS", "web");
    render(<App />);
    await screen.findByText("loaded");
    expect(screen.getByText("system:light")).toBeTruthy();
    fireEvent.press(screen.getByText("Dark"));
    expect(screen.getByText("dark:dark")).toBeTruthy();
    expect(Appearance.setColorScheme).not.toHaveBeenCalled();
});

test("does not overwrite a new choice with a delayed saved preference", async () => {
    let resolveRead: (value: string | null) => void = () => undefined;
    jest.mocked(AsyncStorage.getItem).mockImplementationOnce(
        () =>
            new Promise(resolve => {
                resolveRead = resolve;
            }),
    );
    render(<App />);
    expect(screen.getByText("system:light")).toBeTruthy();
    fireEvent.press(screen.getByText("Light"));
    await act(async () => {
        resolveRead("dark");
        await Promise.resolve();
    });
    expect(screen.getByText("light:light")).toBeTruthy();
});
