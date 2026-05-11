# Security Policy

We take security seriously. If you discover a vulnerability in this project, please follow the steps below to report it responsibly.

## Reporting a Vulnerability
1. **Do not** publicly disclose the issue.
2. Email the security team at `security@teacher-ops.example.com` (replace with your actual contact).
3. Provide a detailed description of the vulnerability, steps to reproduce, and any potential impact.
4. We will acknowledge receipt within 48 hours and work with you to resolve the issue.

## Supported Versions
We support the latest stable release. Older versions may receive limited security updates.

## Security Measures Implemented
- Content Security Policy (CSP) defined in `next.config.js`.
- Additional security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Environment variables are never committed; `.env*` is ignored by Git.
- Dependency scanning via Dependabot and CI.
