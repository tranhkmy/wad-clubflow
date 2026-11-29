# Authentication — My (C2)

**Status: contract draft for team review, prepared at Thuý's request for the assigned owner below. Not a claimed contribution/approval by that member. No mock or endpoint-calling UI implemented; no live checker PASS.**

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](../planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

## POST /api/auth/login

Public. No path/query parameters. JSON request: email (required valid email string), password (required nonempty string). Accounts are provided in advance; no registration/recovery/university verification endpoint. Account table in FRONTEND.md is the credential source.

Success 200: `{token:string,user:{id:string,name:string,role:executive|applicant|interviewer,email:string}}`. Stable tokens bind to an API account and survive mock restarts for Retry across modes. Proposed exact token values are token-exec/token-studentA/token-int-content/token-int-comms. A client may not infer a role from URL, form checkbox or a token string; it uses the returned user and sends the bearer token.

Validation/error answers: 400 VALIDATION_ERROR (email/password keys); 401 INVALID_CREDENTIALS with message `Email or password is incorrect.` and fields:{} for unknown credentials. No 403/404/409 on public sign-in. Do not reveal whether an email exists. error mode exempts sign-in from its forced 500; valid credentials continue to answer normally. Normal unexpected server errors use the shared 500 envelope.

### AUTH-LOGIN

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "studenta@clubflow.test",
  "password": "studenta-demo"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "token-studentA",
  "user": {
    "id": "studentA",
    "name": "Student A",
    "role": "applicant",
    "email": "studenta@clubflow.test"
  }
}
```

### AUTH-INVALID — no mutation

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "studenta@clubflow.test",
  "password": "wrong-password"
}
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Email or password is incorrect.",
    "fields": {}
  }
}
```

## Client session and sign-out

No server logout endpoint is required for the mock's static-token model. Sign-out clears the single shared auth context/session and returns to public navigation; it does not claim token revocation. All authenticated API requests send Authorization. Protected-route return destinations are validated local paths, and a role opening another role's route is denied. Session reload handling belongs to My's client implementation and must be verified honestly.

## Changes

- 2026-11-29: Added My-assigned login/error/token contract at the user's request. No My authorship, live authentication or client completion claimed.
