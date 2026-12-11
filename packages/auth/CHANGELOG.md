# @equinor/mad-auth

## 0.8.4

### Patch Changes

- 0974385: Only clear the stored refresh token when Azure AD rejects it with `invalid_grant`.
  Network failures and transient server errors during a silent token refresh no longer discard a
  valid refresh token.

## 0.8.3

### Patch Changes

- 7c94990: eslint peer deps updated to allow apps to use later versions of eslint plugin. Removed
  replace workspace:\* script from release workflow to ensure packages are locked to existing
  versions to maintain backward compatibility. Also changed workspace:\* to workspace:~ which will
  not pin packages and instead allow patch upgrades. v7 and v8 typescript will be supported going
  forward
- Updated dependencies [7c94990]
- Updated dependencies [552edef]
    - @equinor/mad-components@0.26.3

## 0.8.2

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

## 0.8.1

### Patch Changes

- a3dc592: Skia Draw Peer dependencies updated
- Updated dependencies [a3dc592]
    - @equinor/mad-components@0.26.1

## 0.8.0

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

## 0.7.0

### Minor Changes

- d060502: Add a high-level `authenticate` function that falls back from silent to interactive
  authentication.

    `authenticateSilently` now remains silent and returns `null` when stored refresh credentials are
    expired or invalid. Consumers that may prompt the user should use `authenticate`, exported by
    both `@equinor/mad-auth` and `@equinor/mad-core`. Interactive resource authentication preserves
    the OIDC scopes needed to replace invalid refresh credentials, and concurrent callers share a
    single browser prompt.

    Native consumers can be notified when the interactive fallback is cancelled or dismissed,
    including when the authorization provider returns an explicit user-cancellation response. MAD
    Core uses this signal to clear the unusable session and reset its navigator to the login screen
    without retaining protected route history.

## 0.6.5

### Patch Changes

- bb939ed: Type support added back for navigation factories
- Updated dependencies [bb939ed]
    - @equinor/mad-components@0.25.5

## 0.6.4

### Patch Changes

- 481f3aa: Ok button issue fix. Moved OK button in scrollview
- Updated dependencies [481f3aa]
    - @equinor/mad-components@0.25.4

## 0.6.3

### Patch Changes

- 411860f: Toast message bug fix along with other minor fixes
- Updated dependencies [411860f]
    - @equinor/mad-components@0.25.3

## 0.6.2

### Patch Changes

- a6263b0: Minor UI bug fixes - SafeAreaView adding additional padding with banners
- Updated dependencies [a6263b0]
    - @equinor/mad-components@0.25.2

## 0.6.1

### Patch Changes

- 1967046: dependency and other bug fixes after upgrading to Expo 55
- Updated dependencies [1967046]
    - @equinor/mad-components@0.25.1

## 0.6.0

### Minor Changes

- 7ef5dfb: Expo Upgraded. Skia draw upgraded and will not support onLayout any longer. Instead, the
  onSize prop is to be used

### Patch Changes

- 85f9531: GHAS vulnerability fixes added
- Updated dependencies [85f9531]
- Updated dependencies [7ef5dfb]
    - @equinor/mad-components@0.25.0

## 0.5.7

### Patch Changes

- b2bf467: get account web function bug fix

## 0.5.6

### Patch Changes

- fafc79b: Refresh Token expiry bug fix

## 0.5.5

### Patch Changes

- 28f8b1e: Unresponsive login button issue fix

## 0.5.4

### Patch Changes

- 6afc567: Prevent excessive rehydration of zustand store when authenticating

## 0.5.3

### Patch Changes

- 8768cae: security fix for next js vulnerability
- Updated dependencies [8768cae]
- Updated dependencies [123d141]
    - @equinor/mad-components@0.24.3

## 0.5.2

### Patch Changes

- Updated dependencies [5a9f2d9]
    - @equinor/mad-components@0.24.2

## 0.5.1

### Patch Changes

- 7b2da29: peer dependencies patched to allow patch version upgrades
- Updated dependencies [7b2da29]
    - @equinor/mad-components@0.24.1

## 0.5.0

### Minor Changes

- 6264746: re-rendering and ok button issue fix

### Patch Changes

- Updated dependencies [6264746]
    - @equinor/mad-components@0.24.0

## 0.4.0

### Minor Changes

- 07f0174: Authentication package fix to accept scope after migration to expo auth session

## 0.3.0

### Minor Changes

- 7bf5e2b: React Native Architecture Upgrade -> Expo sdk upgraded to version 53

### Patch Changes

- Updated dependencies [7bf5e2b]
    - @equinor/mad-components@0.23.0

## 0.2.17

### Patch Changes

- Updated dependencies [30521d3]
    - @equinor/mad-components@0.22.0

## 0.2.16

### Patch Changes

- Updated dependencies [71ea825]
    - @equinor/mad-components@0.21.0

## 0.2.15

### Patch Changes

- Updated dependencies [0a1a770]
- Updated dependencies [63ade9e]
    - @equinor/mad-components@0.20.0

## 0.2.14

### Patch Changes

- Updated dependencies [54bbc87]
    - @equinor/mad-components@0.19.2

## 0.2.13

### Patch Changes

- b78671d: Changed peer dependencies requirement range to now allow patch changes.
- Updated dependencies [b78671d]
    - @equinor/mad-components@0.19.1

## 0.2.12

### Patch Changes

- Updated dependencies [e643db4]
    - @equinor/mad-components@0.19.0

## 0.2.11

### Patch Changes

- Updated dependencies [2a645ec]
    - @equinor/mad-components@0.18.0

## 0.2.10

### Patch Changes

- Updated dependencies [49c59fd]
    - @equinor/mad-components@0.17.0

## 0.2.9

### Patch Changes

- Updated dependencies [7ff2d25]
- Updated dependencies [75df020]
- Updated dependencies [75df020]
- Updated dependencies [2ce9392]
- Updated dependencies [75df020]
    - @equinor/mad-components@0.16.0

## 0.2.8

### Patch Changes

- Updated dependencies [c0aea8c]
    - @equinor/mad-components@0.15.2

## 0.2.7

### Patch Changes

- Updated dependencies [1224665]
- Updated dependencies [1224665]
    - @equinor/mad-components@0.15.1

## 0.2.6

### Patch Changes

- Updated dependencies [2a428d6]
    - @equinor/mad-components@0.15.0

## 0.2.5

### Patch Changes

- fc6505c: Add Replace step for all "workspace:\*" dependencies
- Updated dependencies [fc6505c]
    - @equinor/mad-components@0.14.13

## 0.2.4

### Patch Changes

- Updated dependencies [dab732c]
- Updated dependencies [dab732c]
- Updated dependencies [00e6e0a]
- Updated dependencies [dab732c]
- Updated dependencies [00e6e0a]
    - @equinor/mad-components@0.14.12

## 0.2.3

### Patch Changes

- 9093ffb: Decode id token instead of access token
- Updated dependencies [2012158]
- Updated dependencies [2012158]
- Updated dependencies [2012158]
    - @equinor/mad-components@0.14.7

## 0.2.2

### Patch Changes

- d8e0946: Fixed issue with getting user info from access token

## 0.2.1

### Patch Changes

- 09870d8: Several fixes for expo-auth-session implementation

## 0.2.0

### Minor Changes

- 14d79cb: Implemented Expo-Auth-Session as authentication alternative from mad-auth

### Patch Changes

- 1fe26dc: Added msal-browser client implementation

## 0.1.24

### Patch Changes

- Updated dependencies [49e643c]
    - @equinor/mad-components@0.13.0

## 0.1.23

### Patch Changes

- bfb69d7: Can no longer initiate authentication client multiple times

## 0.1.22

### Patch Changes

- af77bb9: getAccount/useAccount should now work for web

## 0.1.21

### Patch Changes

- Updated dependencies [b5badbd]
    - @equinor/mad-components@0.12.10

## 0.1.20

### Patch Changes

- Updated dependencies [ba1d39f]
    - @equinor/mad-components@0.12.9

## 0.1.19

### Patch Changes

- Updated dependencies [8a09b94]
    - @equinor/mad-components@0.12.8

## 0.1.18

### Patch Changes

- Updated dependencies [cd8350f]
    - @equinor/mad-components@0.12.7

## 0.1.17

### Patch Changes

- Updated dependencies [964af01]
    - @equinor/mad-components@0.12.6

## 0.1.16

### Patch Changes

- Updated dependencies [121bbec]
    - @equinor/mad-components@0.12.5

## 0.1.15

### Patch Changes

- Updated dependencies [8657a23]
    - @equinor/mad-components@0.12.4

## 0.1.14

### Patch Changes

- Updated dependencies [45f2215]
    - @equinor/mad-components@0.12.3

## 0.1.13

### Patch Changes

- Updated dependencies [558ca83]
    - @equinor/mad-components@0.12.2

## 0.1.12

### Patch Changes

- Updated dependencies [8baaf7b]
    - @equinor/mad-components@0.12.1

## 0.1.11

### Patch Changes

- Updated dependencies [e43285f]
- Updated dependencies [79fb731]
- Updated dependencies [37025ac]
    - @equinor/mad-components@0.12.0

## 0.1.10

### Patch Changes

- Updated dependencies [8adb0dc]
- Updated dependencies [496cd9a]
    - @equinor/mad-components@0.11.3

## 0.1.9

### Patch Changes

- Updated dependencies [7eae144]
    - @equinor/mad-components@0.11.2

## 0.1.8

### Patch Changes

- Updated dependencies [d986ab2]
    - @equinor/mad-components@0.11.1

## 0.1.7

### Patch Changes

- Updated dependencies [3681d0b]
- Updated dependencies [8441874]
    - @equinor/mad-components@0.11.0

## 0.1.6

### Patch Changes

- Updated dependencies [f02e61c]
- Updated dependencies [f02e61c]
    - @equinor/mad-components@0.10.0

## 0.1.5

### Patch Changes

- Updated dependencies [1fe9f1b]
    - @equinor/mad-components@0.9.0

## 0.1.4

### Patch Changes

- Updated dependencies [a5607df]
- Updated dependencies [0d6c310]
    - @equinor/mad-components@0.8.6

## 0.1.3

### Patch Changes

- b025c9b: Implemented Create Incident Screen
- Updated dependencies [b025c9b]
    - @equinor/mad-components@0.8.5

## 0.1.2

### Patch Changes

- Updated dependencies [97dca15]
- Updated dependencies [97dca15]
    - @equinor/mad-components@0.8.4

## 0.1.1

### Patch Changes

- Updated dependencies [59860d3]
- Updated dependencies [6f62312]
    - @equinor/mad-components@0.8.3

## 0.1.0

### Minor Changes

- 936e5e0: `onAuthenticationSuccessful` now has type as second argument. added
  `onAuthenticationFailed` prop

### Patch Changes

- Updated dependencies [38e818d]
- Updated dependencies [cf131da]
- Updated dependencies [e941e2e]
    - @equinor/mad-components@0.8.2

## 0.0.14

### Patch Changes

- Updated dependencies [c8d9131]
- Updated dependencies [a22023e]
- Updated dependencies [a57a362]
- Updated dependencies [a22023e]
- Updated dependencies [a0999d4]
- Updated dependencies [bda6748]
- Updated dependencies [08eeb85]
    - @equinor/mad-components@0.8.1

## 0.0.13

### Patch Changes

- Updated dependencies [fb69a74]
    - @equinor/mad-components@0.8.0

## 0.0.12

### Patch Changes

- 5a071fb: added scopes prop to the login button
- Updated dependencies [c2f7949]
- Updated dependencies [b8b7a72]
- Updated dependencies [c2f7949]
    - @equinor/mad-components@0.7.0

## 0.0.11

### Patch Changes

- Updated dependencies [a29275a]
- Updated dependencies [26fbbbe]
    - @equinor/mad-components@0.6.9

## 0.0.10

### Patch Changes

- Updated dependencies [e8d96f6]
    - @equinor/mad-components@0.6.8

## 0.0.9

### Patch Changes

- Updated dependencies [b5d2d61]
- Updated dependencies [8da4b13]
    - @equinor/mad-components@0.6.7

## 0.0.8

### Patch Changes

- Updated dependencies [bd5ded0]
    - @equinor/mad-components@0.6.6

## 0.0.7

### Patch Changes

- Updated dependencies [adaa7bb]
    - @equinor/mad-components@0.6.5

## 0.0.6

### Patch Changes

- Updated dependencies [85b85ea]
    - @equinor/mad-components@0.6.4

## 0.0.5

### Patch Changes

- Updated dependencies [aba4173]
    - @equinor/mad-components@0.6.3

## 0.0.4

### Patch Changes

- Updated dependencies [1499432]
    - @equinor/mad-components@0.6.2

## 0.0.3

### Patch Changes

- Updated dependencies [89e4a73]
    - @equinor/mad-components@0.6.1

## 0.0.2

### Patch Changes

- Updated dependencies [2e8e6c7]
- Updated dependencies [2e8e6c7]
- Updated dependencies [622bf95]
- Updated dependencies [2e8e6c7]
    - @equinor/mad-components@0.6.0
