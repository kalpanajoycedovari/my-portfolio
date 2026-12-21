export function contentSecurityPolicy(nonce?: string): string {
  const development = process.env.NODE_ENV === "development";
  const trustedScript = nonce ? ` 'nonce-${nonce}' 'strict-dynamic'` : "";
  const trustedStyle = nonce ? ` 'nonce-${nonce}'` : "";

  return [
    "default-src 'self'",
    `script-src 'self'${trustedScript}${development ? " 'unsafe-eval'" : ""}`,
    `style-src 'self'${development ? " 'unsafe-inline'" : trustedStyle}`,
    "font-src 'self'",
    "img-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}
