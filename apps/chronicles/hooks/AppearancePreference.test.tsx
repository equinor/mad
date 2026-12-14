/// <reference types="jest" />

import React from "react";
import { Appearance, Button, Platform, Text } from "react-native";
import mockAsyncStorage from "@react-native-async-storage/async-storage/jest/async-storage-mock";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { AppearancePreferenceProvider, useAppearancePreference } from "./AppearancePreference";

jest.mock("@react-native-async-storage/async-storage", () => mockAsyncStorage);
jest.mock("./useColorScheme", () => () => mockSystemColorScheme);

let mockSystemColorScheme: "light" | "dark" = "light";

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

// The first render loads React Native's lazily-required modules, which can take longer than a
// test's timeout on a busy CI runner. Pay that one-off cost here instead of in the first test.
beforeAll(async () => {
    render(<App />).unmount();
    await AsyncStorage.clear();
}, 120000);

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
    const app = render(<App />);
    await act(async () => {
        await Promise.resolve();
    });
    expect(screen.getByText("loaded")).toBeTruthy();
    expect(screen.getByText("system:light")).toBeTruthy();

    mockSystemColorScheme = "dark";
    app.rerender(<App />);
    expect(screen.getByText("system:dark")).toBeTruthy();

    await act(async () => {
        fireEvent.press(screen.getByText("Dark"));
        await Promise.resolve();
    });
    expect(screen.getByText("dark:dark")).toBeTruthy();
    expect(AsyncStorage.setItem).toHaveBeenCalledWith("chronicles.appearance", "dark");
    expect(Appearance.setColorScheme).toHaveBeenCalledWith("dark");

    mockSystemColorScheme = "dark";
    await act(async () => {
        fireEvent.press(screen.getByText("System"));
        await Promise.resolve();
    });
    expect(screen.getByText("system:dark")).toBeTruthy();
    expect(AsyncStorage.setItem).toHaveBeenLastCalledWith("chronicles.appearance", "system");
    expect(Appearance.setColorScheme).toHaveBeenLastCalledWith("unspecified");
});

test("restores a saved preference and keeps rapid changes in order", async () => {
    await AsyncStorage.setItem("chronicles.appearance", "dark");
    render(<App />);
    await act(async () => {
        await Promise.resolve();
    });
    expect(screen.getByText("loaded")).toBeTruthy();
    expect(screen.getByText("dark:dark")).toBeTruthy();
    jest.clearAllMocks();
    await act(async () => {
        fireEvent.press(screen.getByText("Light"));
        fireEvent.press(screen.getByText("Dark"));
        await Promise.resolve();
    });
    expect(AsyncStorage.setItem).toHaveBeenCalledTimes(2);
    expect(AsyncStorage.setItem).toHaveBeenLastCalledWith("chronicles.appearance", "dark");
    expect(await AsyncStorage.getItem("chronicles.appearance")).toBe("dark");
});

test("applies the app theme without calling the unsupported web appearance override", async () => {
    jest.replaceProperty(Platform, "OS", "web");
    render(<App />);
    await act(async () => {
        await Promise.resolve();
    });
    expect(screen.getByText("loaded")).toBeTruthy();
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
