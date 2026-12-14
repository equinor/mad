# @equinor/mad-chronicles

## 1.7.6

### Patch Changes

- f9c0e95: Fix the web Docker build for Radix (Node 20 and Yarn 4), and make the `use:*` environment
  scripts work on macOS and Linux.
- Updated dependencies [0974385]
- Updated dependencies [efe55f3]
- Updated dependencies [efe55f3]
    - @equinor/mad-auth@0.8.4
    - @equinor/mad-core@0.21.6

## 1.7.5

### Patch Changes

- 7c94990: eslint peer deps updated to allow apps to use later versions of eslint plugin. Removed
  replace workspace:\* script from release workflow to ensure packages are locked to existing
  versions to maintain backward compatibility. Also changed workspace:\* to workspace:~ which will
  not pin packages and instead allow patch upgrades. v7 and v8 typescript will be supported going
  forward
- 552edef: Buttons that are quickly disabled after being pressed freeze their visual on press state.
  Made changes in the Pressable Component to resolve this issue.
- Updated dependencies [7c94990]
- Updated dependencies [552edef]
    - @equinor/mad-components@0.26.3
    - @equinor/mad-navigation@0.8.3
    - @equinor/react-native-skia-draw@0.8.3
    - @equinor/mad-auth@0.8.3
    - @equinor/mad-core@0.21.5
    - @equinor/mad-dfw@0.8.3

## 1.7.4

### Patch Changes

- 5f4caf2: Have fixed the Banner is displayed outside of safe area view on devices >= iPhone 14 bug
  and one minor typography change which is missing in error boundary component and changed the path
  for toast emitter which is being called from different package.
- Updated dependencies [5f4caf2]
    - @equinor/mad-core@0.21.4

## 1.7.3

### Patch Changes

- Updated dependencies [a668a87]
    - @equinor/mad-core@0.21.3

## 1.7.2

### Patch Changes

- 9c0ac83: Migrated from react-native-markdown-display to react-native-enriched-markdown since the
  former is not maintained any longer and includes vulnerabilities. Upgraded eslint libraries to fix
  vulnerabilities as well.
- 8b4b42a: Fixed an intermittent bug causing a blur UI on Menus and similar components. The issue
  was primarily reported on iOS 27 and seemed to be caused by the way Animation was implemented in
  the PopinContainer component. Made modifications to the animation scaling to fix the bug
- Updated dependencies [9c0ac83]
- Updated dependencies [8b4b42a]
    - @equinor/mad-components@0.26.2
    - @equinor/mad-navigation@0.8.2
    - @equinor/react-native-skia-draw@0.8.2
    - @equinor/mad-auth@0.8.2
    - @equinor/mad-core@0.21.2
    - @equinor/mad-dfw@0.8.2

## 1.7.1

### Patch Changes

- a3dc592: Skia Draw Peer dependencies updated
- Updated dependencies [a3dc592]
    - @equinor/mad-components@0.26.1
    - @equinor/mad-navigation@0.8.1
    - @equinor/react-native-skia-draw@0.8.1
    - @equinor/mad-auth@0.8.1
    - @equinor/mad-core@0.21.1
    - @equinor/mad-dfw@0.8.1

## 1.7.0

### Minor Changes

- 6a0179e: Updating minor versions since we are upgrading to Expo 57

### Patch Changes

- 030b1d0: jest plugin preset updated
- 030b1d0: Packages upgraded to support expo 57
- fd0806d: Root Modal component updated
- Updated dependencies [030b1d0]
- Updated dependencies [030b1d0]
- Updated dependencies [fd0806d]
- Updated dependencies [6a0179e]
    - @equinor/mad-components@0.26.0
    - @equinor/mad-navigation@0.8.0
    - @equinor/react-native-skia-draw@0.8.0
    - @equinor/mad-auth@0.8.0
    - @equinor/mad-core@0.21.0
    - @equinor/mad-dfw@0.8.0

## 1.6.6

### Patch Changes

- Updated dependencies [d060502]
    - @equinor/mad-auth@0.7.0
    - @equinor/mad-core@0.20.0

## 1.6.5

### Patch Changes

- bb939ed: Type support added back for navigation factories
- Updated dependencies [bb939ed]
- Updated dependencies [28be313]
    - @equinor/mad-components@0.25.5
    - @equinor/mad-navigation@0.7.5
    - @equinor/react-native-skia-draw@0.7.5
    - @equinor/mad-auth@0.6.5
    - @equinor/mad-core@0.19.0
    - @equinor/mad-dfw@0.7.6

## 1.6.4

### Patch Changes

- 481f3aa: Ok button issue fix. Moved OK button in scrollview
- Updated dependencies [481f3aa]
    - @equinor/mad-components@0.25.4
    - @equinor/mad-navigation@0.7.4
    - @equinor/react-native-skia-draw@0.7.4
    - @equinor/mad-auth@0.6.4
    - @equinor/mad-core@0.18.1
    - @equinor/mad-dfw@0.7.5

## 1.6.3

### Patch Changes

- 411860f: Toast message bug fix along with other minor fixes
- Updated dependencies [2b06c85]
- Updated dependencies [411860f]
    - @equinor/mad-core@0.18.0
    - @equinor/mad-components@0.25.3
    - @equinor/mad-navigation@0.7.3
    - @equinor/react-native-skia-draw@0.7.3
    - @equinor/mad-auth@0.6.3
    - @equinor/mad-dfw@0.7.4

## 1.6.2

### Patch Changes

- a6263b0: Minor UI bug fixes - SafeAreaView adding additional padding with banners
- Updated dependencies [a6263b0]
    - @equinor/mad-components@0.25.2
    - @equinor/mad-navigation@0.7.2
    - @equinor/react-native-skia-draw@0.7.2
    - @equinor/mad-auth@0.6.2
    - @equinor/mad-core@0.17.2
    - @equinor/mad-dfw@0.7.3

## 1.6.1

### Patch Changes

- 1967046: dependency and other bug fixes after upgrading to Expo 55
- Updated dependencies [1967046]
    - @equinor/mad-components@0.25.1
    - @equinor/mad-navigation@0.7.1
    - @equinor/react-native-skia-draw@0.7.1
    - @equinor/mad-auth@0.6.1
    - @equinor/mad-core@0.17.1
    - @equinor/mad-dfw@0.7.2

## 1.6.0

### Minor Changes

- 7ef5dfb: Expo Upgraded. Skia draw upgraded and will not support onLayout any longer. Instead, the
  onSize prop is to be used

### Patch Changes

- 85f9531: GHAS vulnerability fixes added
- Updated dependencies [85f9531]
- Updated dependencies [7ef5dfb]
    - @equinor/mad-components@0.25.0
    - @equinor/mad-navigation@0.7.0
    - @equinor/react-native-skia-draw@0.7.0
    - @equinor/mad-auth@0.6.0
    - @equinor/mad-core@0.17.0
    - @equinor/mad-dfw@0.7.1

## 1.5.8

### Patch Changes

- Updated dependencies [b2bf467]
    - @equinor/mad-auth@0.5.7
    - @equinor/mad-core@0.16.7

## 1.5.7

### Patch Changes

- Updated dependencies [fafc79b]
    - @equinor/mad-auth@0.5.6
    - @equinor/mad-core@0.16.6

## 1.5.6

### Patch Changes

- Updated dependencies [28f8b1e]
    - @equinor/mad-auth@0.5.5
    - @equinor/mad-core@0.16.5

## 1.5.5

### Patch Changes

- Updated dependencies [6afc567]
    - @equinor/mad-auth@0.5.4
    - @equinor/mad-core@0.16.4

## 1.5.4

### Patch Changes

- Updated dependencies [dce3c28]
- Updated dependencies [8768cae]
- Updated dependencies [123d141]
    - @equinor/mad-dfw@0.7.0
    - @equinor/mad-components@0.24.3
    - @equinor/mad-auth@0.5.3
    - @equinor/mad-core@0.16.3
    - @equinor/react-native-skia-draw@0.6.4

## 1.5.3

### Patch Changes

- Updated dependencies [5a9f2d9]
    - @equinor/mad-components@0.24.2
    - @equinor/mad-core@0.16.2
    - @equinor/mad-auth@0.5.2
    - @equinor/mad-dfw@0.6.3
    - @equinor/react-native-skia-draw@0.6.3

## 1.5.2

### Patch Changes

- 7b2da29: peer dependencies patched to allow patch version upgrades
- Updated dependencies [7b2da29]
    - @equinor/mad-components@0.24.1
    - @equinor/mad-navigation@0.6.1
    - @equinor/react-native-skia-draw@0.6.2
    - @equinor/mad-auth@0.5.1
    - @equinor/mad-core@0.16.1
    - @equinor/mad-dfw@0.6.2

## 1.5.1

### Patch Changes

- Updated dependencies [6264746]
    - @equinor/mad-components@0.24.0
    - @equinor/mad-auth@0.5.0
    - @equinor/mad-core@0.16.0
    - @equinor/mad-dfw@0.6.1
    - @equinor/react-native-skia-draw@0.6.1

## 1.5.0

### Minor Changes

- 07f0174: Authentication package fix to accept scope after migration to expo auth session

### Patch Changes

- Updated dependencies [07f0174]
    - @equinor/mad-auth@0.4.0
    - @equinor/mad-core@0.15.0

## 1.4.0

### Minor Changes

- 7bf5e2b: React Native Architecture Upgrade -> Expo sdk upgraded to version 53

### Patch Changes

- Updated dependencies [7bf5e2b]
    - @equinor/mad-components@0.23.0
    - @equinor/mad-navigation@0.6.0
    - @equinor/react-native-skia-draw@0.6.0
    - @equinor/mad-auth@0.3.0
    - @equinor/mad-core@0.14.0
    - @equinor/mad-dfw@0.6.0

## 1.3.3

### Patch Changes

- Updated dependencies [0c7c214]
    - @equinor/mad-core@0.13.0

## 1.3.2

### Patch Changes

- Updated dependencies [30521d3]
    - @equinor/mad-components@0.22.0
    - @equinor/mad-auth@0.2.17
    - @equinor/mad-core@0.12.2
    - @equinor/mad-dfw@0.5.18
    - @equinor/react-native-skia-draw@0.5.8

## 1.3.1

### Patch Changes

- Updated dependencies [71ea825]
    - @equinor/mad-components@0.21.0
    - @equinor/mad-auth@0.2.16
    - @equinor/mad-core@0.12.1
    - @equinor/mad-dfw@0.5.17
    - @equinor/react-native-skia-draw@0.5.7

## 1.3.0

### Minor Changes

- 0a1a770: Added an offline banner feature.

### Patch Changes

- 63ade9e: Wrap buttons in button screen
- Updated dependencies [0a1a770]
- Updated dependencies [63ade9e]
    - @equinor/mad-components@0.20.0
    - @equinor/mad-core@0.12.0
    - @equinor/mad-auth@0.2.15
    - @equinor/mad-dfw@0.5.16
    - @equinor/react-native-skia-draw@0.5.6

## 1.2.6

### Patch Changes

- Updated dependencies [54bbc87]
    - @equinor/mad-components@0.19.2
    - @equinor/mad-auth@0.2.14
    - @equinor/mad-core@0.11.2
    - @equinor/mad-dfw@0.5.15
    - @equinor/react-native-skia-draw@0.5.5

## 1.2.5

### Patch Changes

- b78671d: Changed peer dependencies requirement range to now allow patch changes.
- Updated dependencies [b78671d]
    - @equinor/mad-components@0.19.1
    - @equinor/mad-navigation@0.5.1
    - @equinor/react-native-skia-draw@0.5.4
    - @equinor/mad-auth@0.2.13
    - @equinor/mad-core@0.11.1
    - @equinor/mad-dfw@0.5.14

## 1.2.4

### Patch Changes

- Updated dependencies [e340f08]
- Updated dependencies [e340f08]
    - @equinor/mad-core@0.11.0
    - @equinor/mad-navigation@0.5.0

## 1.2.3

### Patch Changes

- Updated dependencies [ac10e64]
- Updated dependencies [e643db4]
- Updated dependencies [e643db4]
    - @equinor/mad-navigation@0.4.1
    - @equinor/mad-core@0.10.3
    - @equinor/mad-components@0.19.0
    - @equinor/mad-auth@0.2.12
    - @equinor/mad-dfw@0.5.13
    - @equinor/react-native-skia-draw@0.5.3

## 1.2.2

### Patch Changes

- Updated dependencies [2a645ec]
    - @equinor/mad-components@0.18.0
    - @equinor/mad-auth@0.2.11
    - @equinor/mad-core@0.10.2
    - @equinor/mad-dfw@0.5.12
    - @equinor/react-native-skia-draw@0.5.2

## 1.2.1

### Patch Changes

- Updated dependencies [49c59fd]
    - @equinor/mad-components@0.17.0
    - @equinor/mad-auth@0.2.10
    - @equinor/mad-core@0.10.1
    - @equinor/mad-dfw@0.5.11
    - @equinor/react-native-skia-draw@0.5.1

## 1.2.0

### Minor Changes

- 75df020: Changed dependencies to require Expo 52 compatable versions

### Patch Changes

- Updated dependencies [7ff2d25]
- Updated dependencies [75df020]
- Updated dependencies [75df020]
- Updated dependencies [2ce9392]
- Updated dependencies [75df020]
- Updated dependencies [75df020]
    - @equinor/mad-components@0.16.0
    - @equinor/react-native-skia-draw@0.5.0
    - @equinor/mad-navigation@0.4.0
    - @equinor/mad-core@0.10.0
    - @equinor/mad-auth@0.2.9
    - @equinor/mad-dfw@0.5.10

## 1.1.1

### Patch Changes

- Updated dependencies [6505f8a]
    - @equinor/react-native-skia-draw@0.1.1

## 1.1.0

### Minor Changes

- 6a5d12f: Created Digital Field worker Image Markup Canvas

### Patch Changes

- Updated dependencies [40bcbff]
- Updated dependencies [40bcbff]
- Updated dependencies [6a5d12f]
    - @equinor/react-native-skia-draw@0.1.0
    - @equinor/mad-components@0.1.0

## 1.0.3

### Patch Changes

- Updated dependencies
    - @equinor/mad-components@0.0.2
    - @equinor/react-native-skia-draw@0.0.4

## 1.0.2

### Patch Changes

- onLayout should now work
- Updated dependencies
    - @equinor/react-native-skia-draw@0.0.3

## 1.0.1

### Patch Changes

- Updated dependencies [1a1a27c]
    - @equinor/mad-components@0.0.1
    - @equinor/react-native-skia-draw@0.0.1
