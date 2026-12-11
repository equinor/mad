# @equinor/mad-platform-docs

## 0.7.10

### Patch Changes

- f5c0dc4: Note - MAD package versions currently follows this convention: major for Expo changes,
  minor for

## 0.7.9

### Patch Changes

- 7c94990: eslint peer deps updated to allow apps to use later versions of eslint plugin. Removed
  replace workspace:\* script from release workflow to ensure packages are locked to existing
  versions to maintain backward compatibility. Also changed workspace:\* to workspace:~ which will
  not pin packages and instead allow patch upgrades. v7 and v8 typescript will be supported going
  forward

## 0.7.8

### Patch Changes

- 9c0ac83: Migrated from react-native-markdown-display to react-native-enriched-markdown since the
  former is not maintained any longer and includes vulnerabilities. Upgraded eslint libraries to fix
  vulnerabilities as well.
- 8b4b42a: Fixed an intermittent bug causing a blur UI on Menus and similar components. The issue
  was primarily reported on iOS 27 and seemed to be caused by the way Animation was implemented in
  the PopinContainer component. Made modifications to the animation scaling to fix the bug

## 0.7.7

### Patch Changes

- a3dc592: Skia Draw Peer dependencies updated

## 0.7.6

### Patch Changes

- 030b1d0: Packages upgraded to support expo 57
- fd0806d: Root Modal component updated

## 0.7.5

### Patch Changes

- bb939ed: Type support added back for navigation factories

## 0.7.4

### Patch Changes

- 481f3aa: Ok button issue fix. Moved OK button in scrollview

## 0.7.3

### Patch Changes

- 411860f: Toast message bug fix along with other minor fixes

## 0.7.2

### Patch Changes

- a6263b0: Minor UI bug fixes - SafeAreaView adding additional padding with banners

## 0.7.1

### Patch Changes

- 1967046: dependency and other bug fixes after upgrading to Expo 55

## 0.7.0

### Minor Changes

- 7ef5dfb: Expo Upgraded. Skia draw upgraded and will not support onLayout any longer. Instead, the
  onSize prop is to be used

### Patch Changes

- 85f9531: GHAS vulnerability fixes added

## 0.6.0

### Minor Changes

- 07f0174: Authentication package fix to accept scope after migration to expo auth session

## 0.5.0

### Minor Changes

- 7bf5e2b: React Native Architecture Upgrade -> Expo sdk upgraded to version 53

## 0.4.0

### Minor Changes

- 0a1a770: Added an offline banner feature.

## 0.3.1

### Patch Changes

- fc6505c: Add Replace step for all "workspace:\*" dependencies

## 0.3.0

### Minor Changes

- 0ef529f: Add mad-tag-ocr package

## 0.2.1

### Patch Changes

- 7c4eee0: Renamed `SelectMenu` component family to new `Select` component naming

## 0.2.0

### Minor Changes

- e103486: Added `Progress` to component docs and added `Button.Icon` props table

## 0.1.0

### Minor Changes

- bb29e94: Removed Docusaurus template sections

## 0.0.2

### Patch Changes

- 194fddf: Initial release
