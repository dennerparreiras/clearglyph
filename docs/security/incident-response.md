# Incident Response Baseline

This baseline becomes operational after maintainers assign real contacts, severity SLAs, and secure communication channels (CG-020).

## Trigger examples

Restricted text leakage; secret exposure; malicious dependency/build; active/remote export content; exploitable XSS/CSP bypass; cache/service-worker compromise; material Unicode cleaning corruption; critical/high vulnerability; unauthorized production change.

## Response

1. Stop affected release/deployment or disable the feature through an approved safe mechanism.
2. Preserve minimal evidence without copying sensitive text into tickets/logs.
3. Notify security/release owners through approved channels.
4. Revoke/rotate exposed credentials and isolate compromised artifacts.
5. Determine scope, affected versions/environments/data, root cause, and user impact.
6. Create P0 backlog item/risk/progress entry and implement/test the contained fix.
7. Validate clean builds, dependencies, logs/caches/storage, and deployment.
8. Communicate truthfully; do not overstate certainty or conceal residual risk.
9. Publish a blameless post-incident record with timeline, cause, controls, missed signals, corrective owners/dates, and verification.

## Evidence handling

Use correlation/build IDs and redacted metadata. Never paste inspected text, generated documents, secrets, tokens, full request bodies, or sensitive headers into Git, chat, CI artifacts, or public issue trackers.
