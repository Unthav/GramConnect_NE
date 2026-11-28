const csp = [
  "default-src 'self'","script-src 'self' 'unsafe-inline'","style-src 'self' 'unsafe-inline'",
  "font-src 'self'","img-src 'self' data:","connect-src 'self'",
  "frame-ancestors 'none'","base-uri 'self'","form-action 'self'","object-src 'none'"
].join("; ");
export default {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" }
    ]}];
  }
};
