export const screenshots = {
  "realtime-canvas": [
    ["canvas-main", "Two sessions in one room, with the other person’s cursor visible."],
  ],
  authstack: [
    ["auth-account", "Active sessions for a seeded test account, each one revocable."],
    ["auth-mfa", "TOTP setup. The QR code and key are deliberately blurred."],
    ["auth-audit", "The administrator’s audit log of sign-ins."],
  ],
  inferrio: [
    ["inferrio-results", "Output of the cost engine for two example workloads, not customer data."],
    ["inferrio-input", "Describing a workload."],
    ["inferrio-report", "The shareable report for the same example."],
  ],
} as const;
