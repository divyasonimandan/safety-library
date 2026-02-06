---
title: "Pull Request Review Template"
description: "A structured PR review template to ensure consistent, thorough code reviews across your engineering team."
category: "Engineering"
author: "TemplateHub"
coverImage: "/assets/cover-engineering.svg"
---

## Pull Request Review Template

**PR Title:** ******\_\_\_******  
**Author:** ******\_\_\_******  
**Reviewer(s):** ******\_\_\_******  
**Branch:** `feature/___` → `main`  
**Ticket / Issue:** ******\_\_\_******

---

### PR Description

> _Briefly describe what this PR does and why._

### Type of Change

- [ ] 🐛 Bug fix (non-breaking change that fixes an issue)
- [ ] ✨ New feature (non-breaking change that adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to change)
- [ ] 📝 Documentation update
- [ ] ♻️ Refactor (no functional change)
- [ ] 🧪 Test update

### Review Checklist — Author

- [ ] Code compiles and all tests pass locally
- [ ] I've added/updated tests for the changes
- [ ] I've updated relevant documentation
- [ ] No unnecessary `console.log`, `TODO`, or debug code
- [ ] I've self-reviewed the diff before requesting review

### Review Checklist — Reviewer

#### Correctness

- [ ] Logic is sound and handles edge cases
- [ ] Error handling is adequate (no silent failures)
- [ ] No regressions in existing functionality

#### Code Quality

- [ ] Follows project coding standards and naming conventions
- [ ] No duplicated code that could be abstracted
- [ ] Functions and methods are appropriately sized
- [ ] Comments explain **why**, not **what**

#### Security

- [ ] No hardcoded secrets, tokens, or credentials
- [ ] User inputs are validated and sanitized
- [ ] No new vulnerabilities introduced (SQL injection, XSS, etc.)

#### Performance

- [ ] No unnecessary database queries or API calls
- [ ] Large data sets are paginated or streamed
- [ ] No obvious memory leaks or unbounded growth

#### Testing

- [ ] Test coverage is adequate for the change
- [ ] Tests are deterministic (no flaky tests)
- [ ] Edge cases and failure modes are tested

### Screenshots / Demo

> _If applicable, add screenshots or a screen recording._

### Deployment Notes

> _Any special steps needed when deploying this change? Feature flags, migrations, environment variables?_

---

> **Tip:** Keep PRs small and focused — reviewers give better feedback on changes under 400 lines.
