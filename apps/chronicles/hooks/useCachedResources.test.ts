/// <reference types="jest" />

import { renderHook, waitFor } from "@testing-library/react-native";
import * as SplashScreen from "expo-splash-screen";
import useCachedResources from "./useCachedResources";

jest.mock("@equinor/mad-components", () => ({ useEDS: () => [true] }));
jest.mock("expo-splash-screen", () => ({
    preventAutoHideAsync: jest.fn().mockResolvedValue(undefined),
    hideAsync: jest.fn().mockResolvedValue(undefined),
}));

test("keeps the splash visible until the saved appearance is loaded", async () => {
    const { result, rerender } = renderHook(({ loaded }) => useCachedResources(loaded), {
        initialProps: { loaded: false },
    });

    await waitFor(() => expect(result.current).toBe(true));
    expect(SplashScreen.hideAsync).not.toHaveBeenCalled();
    rerender({ loaded: true });
    await waitFor(() => expect(SplashScreen.hideAsync).toHaveBeenCalledTimes(1));
});
