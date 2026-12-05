# Authentication — My (C2)

**Status:** PA4 contract target. The PA3 mock and sign-in UI exist; the revised examples have not been verified against the PA4 API.

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](../planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

## POST /api/auth/login

Public. No path/query parameters. JSON request: email (required valid email string), password (required nonempty string). Accounts are provided in advance; no registration/recovery/university verification endpoint. Account table in FRONTEND.md is the credential source.

Success 200: `{token:string,user:{id:string,name:string,role:executive|applicant|interviewer,email:string}}`. For PA4, `token` is a signed JWT expiring within 24 hours. Values like `token-studentB` are illustrative static mock tokens, not required JWT values. Resolve `{{token:studentB}}` and other account placeholders using the token returned at login. The client uses the returned user and sends the bearer token without inferring role from the token string or route.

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

### AUTH-LOGIN-STUDENTB — second applicant account

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "studentb@clubflow.test",
  "password": "studentb-demo"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "token-studentB",
  "user": {
    "id": "studentB",
    "name": "Student B",
    "role": "applicant",
    "email": "studentb@clubflow.test"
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

- 2026-12-04: Added the proposed `studentB` demo account and login example for the A03/notification scenarios. Distinguished PA4 JWTs and login-resolved placeholders from illustrative PA3 static values. No endpoint, field or error answer changed.
