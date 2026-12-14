import React, { useMemo } from "react";
import { View } from "react-native";
import { Token, useToken } from "@equinor/mad-components";
import { EnrichedMarkdownText, type MarkdownStyle } from "react-native-enriched-markdown";

export type Release = {
    app: string;
    version: string;
    modified: string;
    releaseNote: string;
    releaseDate: string;
};

type ChangeLogProps = {
    release: Release;
};

export const ChangeLog = ({ release }: ChangeLogProps) => {
    const token = useToken();
    const markdownStyle = useMemo(() => createMarkdownStyle(token), [token]);
    return (
        <View>
            <EnrichedMarkdownText markdownStyle={markdownStyle} markdown={release.releaseNote} />
        </View>
    );
};

/**
 * Diameter of the unordered-list bullet, in points. The library draws a filled
 * shape of this size, so it must stay small relative to the font size.
 */
const BULLET_SIZE = 6;

// Built against the `MarkdownStyle` type (not an RN StyleSheet) so invalid or
// misinterpreted style keys fail at compile time.
const createMarkdownStyle = (theme: Token): MarkdownStyle => {
    const { fontFamily, fontSize, lineHeight } = theme.typography.basic.p;
    const textColor = theme.colors.text.primary;
    const body = { fontFamily, fontSize, lineHeight, color: textColor };
    // The library's defaults are hard-coded light-theme colours, so every element that
    // renders text or a background needs a theme colour to stay readable in dark mode.
    const heading = { color: textColor };

    return {
        paragraph: body,
        h1: heading,
        h2: heading,
        h3: heading,
        h4: heading,
        h5: heading,
        h6: heading,
        strong: { color: textColor },
        em: { color: textColor },
        underline: { color: textColor },
        strikethrough: { color: theme.colors.text.tertiary },
        link: { color: theme.colors.interactive.primary, underline: true },
        code: {
            color: textColor,
            backgroundColor: theme.colors.container.elevation.raised,
            borderColor: theme.colors.border.medium,
        },
        list: {
            ...body,
            bulletSize: BULLET_SIZE,
            bulletColor: textColor,
            markerColor: textColor,
            gapWidth: theme.spacing.textField.paddingHorizontal,
            marginLeft: theme.spacing.textField.paddingHorizontal,
            marginTop: theme.spacing.textField.paddingVertical,
            marginBottom: theme.spacing.textField.paddingVertical,
        },
        blockquote: {
            ...body,
            color: theme.colors.text.secondary,
            backgroundColor: "transparent",
            borderColor: theme.colors.border.medium,
            borderWidth: theme.geometry.border.borderWidth,
            gapWidth: theme.spacing.textField.paddingHorizontal,
        },
        thematicBreak: { color: theme.colors.border.medium },
        table: {
            color: textColor,
            headerTextColor: textColor,
            headerBackgroundColor: theme.colors.container.background,
            rowEvenBackgroundColor: theme.colors.container.default,
            rowOddBackgroundColor: theme.colors.container.default,
            borderColor: theme.colors.border.medium,
        },
        taskList: { checkedColor: theme.colors.interactive.primary, checkedTextColor: textColor },
        inlineMath: { color: textColor },
        math: { color: textColor, backgroundColor: "transparent" },
    };
};
