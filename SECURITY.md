# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of RoMarketCap seriously. If you discover a vulnerability, please follow these steps:

1. **Do not disclose the vulnerability publicly.**
2. Email our security team at [security@romarketcap.ro] (replace with actual email if available, or maintainers).
3. Include a detailed description of the vulnerability, steps to reproduce, and potential impact.
4. We will acknowledge receipt within 48 hours and provide a timeline for a fix.

## Security Best Practices Implemented

- **Authentication**: Using secure, industry-standard authentication (to be implemented).
- **Data Protection**: All sensitive data is encrypted at rest and in transit.
- **Input Validation**: All user inputs are validated and sanitized (Zod + Server Actions).
- **Dependencies**: Regular audits of npm packages.
