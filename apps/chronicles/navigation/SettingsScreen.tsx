import React from "react";
import {
    setEnvironment,
    useMadConfig,
    SettingsScreen,
    SettingsScreenConfiguration,
} from "@equinor/mad-core";
import { Button, Cell, Typography } from "@equinor/mad-components";
import { View } from "react-native";
import { useAppearancePreference } from "../hooks/AppearancePreference";

export const SampleSettingsScreen = () => {
    const currentConfig = useMadConfig();
    const { preference, setPreference } = useAppearancePreference();
    const appSpecificSettingsConfig: SettingsScreenConfiguration = [
        {
            items: [
                {
                    name: "custom",
                    key: "Appearance",
                    component: () => (
                        <Cell>
                            <View style={{ alignItems: "flex-start", gap: 8 }}>
                                <Typography group="cell" variant="title">
                                    Appearance
                                </Typography>
                                <Button.Toggle
                                    activeIndex={["system", "light", "dark"].indexOf(preference)}
                                >
                                    <Button
                                        title="System"
                                        onPress={() => setPreference("system")}
                                    />
                                    <Button title="Light" onPress={() => setPreference("light")} />
                                    <Button title="Dark" onPress={() => setPreference("dark")} />
                                </Button.Toggle>
                            </View>
                        </Cell>
                    ),
                },
                {
                    name: "navigation",
                    title: "navigation",
                    onPress: () => undefined,
                    iconName: "abacus",
                },
                {
                    name: "button",
                    title: "Button",
                    onPress: () => undefined,
                    iconName: "abacus",
                    color: "primary",
                },
                {
                    name: "switch",
                    title: "Test",
                    onChange: () => undefined,
                    isActive: true,
                    iconName: "abacus",
                },
                {
                    name: "custom",
                    key: "Custom",
                    component: () => (
                        <Cell>
                            <Typography>This is a custom setting</Typography>
                        </Cell>
                    ),
                },
                {
                    name: "custom",
                    key: "Environment",
                    component: () => (
                        <Cell
                            leftAdornment={
                                <Typography group="cell" variant="title" numberOfLines={1}>
                                    Select environment:
                                </Typography>
                            }
                            rightAdornment={
                                <Button.Toggle
                                    activeIndex={["dev", "test", "prod"].indexOf(
                                        currentConfig.currentEnvironment,
                                    )}
                                >
                                    <Button title="Dev" onPress={() => setEnvironment("dev")} />
                                    <Button title="Test" onPress={() => setEnvironment("test")} />
                                    <Button title="Prod" onPress={() => setEnvironment("prod")} />
                                </Button.Toggle>
                            }
                        />
                    ),
                },
            ],
        },
    ];

    return <SettingsScreen config={appSpecificSettingsConfig} />;
};
