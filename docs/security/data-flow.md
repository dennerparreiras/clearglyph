# Security and Privacy Data Flow

## Local inspection

```text
User input
  → React session memory
  → revisioned Worker message
  → local Unicode findings/edit plan
  → React semantic/visual rendering
  → optional local clipboard or Blob download
```

No network, persistent browser storage, analytics, or service-worker cache is involved. Worker/results are discarded when superseded/session ends.

## Server export

```text
Current text + sanitized request options
  → explicit privacy disclosure/user action
  → same-origin HTTPS POST (NetworkOnly)
  → strict Pydantic validation and limits
  → in-memory DOCX/PDF builder
  → no-store attachment response
  → browser download
  → buffer/request memory released
```

Only the current selected text is sent; not original text, findings, context list, or clipboard history. Logs receive only content-free metadata.

## Build-time data

```text
Pinned official Unicode/font sources
  → HTTPS download by explicit script
  → SHA-256/license/version verification
  → deterministic generated assets/manifests
  → schema/sentinel/drift checks
  → bundled app/build artifacts
```

No runtime fetching. CI uses minimum permissions and locked dependencies.

## Prohibited future flow without redesign

Accounts, cloud history, uploads, analytics, public API, external URLs, collaboration, or persistent text require a new data-flow model, DPIA-style privacy review, threat model, consent/legal analysis, retention/deletion/access controls, and explicit approval.
