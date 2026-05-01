# Security Policy

## 🔒 Supported Versions

| Version | Supported | Security Updates |
|---------|-----------|------------------|
| 1.0.x   | ✅ Yes    | ✅ Yes           |
| < 1.0   | ❌ No     | ❌ No            |

## 🛡️ Reporting Security Vulnerabilities

We take security seriously and appreciate your help in identifying vulnerabilities.

### Reporting Process

1. **Do NOT** open a public issue for security vulnerabilities
2. Email us at: `security@tablepoint.dev`
3. Include as much detail as possible:
   - Vulnerability type
   - Steps to reproduce
   - Potential impact
   - Environment details

### Response Timeline

- **Initial Response**: Within 48 hours
- **Detailed Assessment**: Within 7 days
- **Patch Release**: Within 14 days (critical issues)
- **Public Disclosure**: After patch is released

### What to Report

Report any of the following security issues:

- **Authentication/Authorization**: Bypass, privilege escalation
- **Data Exposure**: Sensitive data leaks, unauthorized access
- **Injection**: SQL, XSS, code injection vulnerabilities
- **Configuration**: Misconfigurations with security impact
- **Cryptography**: Weak encryption, improper key management
- **Infrastructure**: Server vulnerabilities, network issues

### Safe Harbor

We commit to:
- Not pursuing legal action against security researchers
- Responding promptly to vulnerability reports
- Working with researchers to understand and resolve issues
- Crediting researchers in our security advisories

## 🔐 Security Features

### Data Protection
- **Encryption**: All data encrypted in transit and at rest
- **Authentication**: Secure user authentication with Supabase Auth
- **Authorization**: Role-based access control (RBAC)
- **Data Validation**: Input sanitization and validation

### Infrastructure Security
- **HTTPS**: All communications use TLS 1.3
- **Environment Variables**: Sensitive data stored securely
- **Database Security**: Row-level security policies
- **API Security**: Rate limiting and request validation

### Privacy Compliance
- **GDPR**: Data protection regulations compliance
- **Data Minimization**: Collect only necessary data
- **User Rights**: Data access and deletion rights
- **Transparency**: Clear privacy policies

## 🚨 Security Best Practices

### For Developers
- Never commit secrets or API keys
- Use environment variables for sensitive data
- Follow secure coding guidelines
- Regular security audits and updates

### For Users
- Use strong, unique passwords
- Enable two-factor authentication when available
- Keep software updated
- Report suspicious activity

### For Restaurants
- Secure your QR codes
- Train staff on security procedures
- Regular access reviews
- Monitor for unusual activity

## 📋 Security Checklist

### Development
- [ ] Code reviewed for security issues
- [ ] Dependencies scanned for vulnerabilities
- [ ] Environment variables properly configured
- [ ] Database access controls implemented

### Deployment
- [ ] HTTPS properly configured
- [ ] Security headers implemented
- [ ] Rate limiting enabled
- [ ] Logging and monitoring setup

### Operations
- [ ] Regular security updates
- [ ] Access reviews performed
- [ ] Backup security verified
- [ ] Incident response plan tested

## 🔄 Update Process

### Security Updates
- Critical patches: Within 7 days
- Important updates: Within 30 days
- Routine updates: With next release

### Communication
- Security advisories published
- User notifications for critical issues
- Update documentation and changelog
- Community outreach for awareness

## 📞 Contact

### Security Team
- **Email**: security@tablepoint.dev
- **PGP Key**: Available on request
- **Response Time**: 48 hours

### General Inquiries
- **Email**: hello@tablepoint.dev
- **GitHub Issues**: Non-security issues only
- **Discord**: Community support

---

## 🏆 Security Acknowledgments

We thank all security researchers who help keep TablePoint secure. Your contributions are valued and appreciated.

### Hall of Fame
*Researchers who have contributed to our security will be acknowledged here (with permission)*

---

*This security policy is part of our commitment to maintaining a secure and trustworthy platform for restaurant management.*
