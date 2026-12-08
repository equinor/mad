---
"@equinor/mad-auth": patch
---

Only clear the stored refresh token when Azure AD rejects it with `invalid_grant`. Network failures and transient server errors during a silent token refresh no longer discard a valid refresh token.
