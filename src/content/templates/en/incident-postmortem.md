---
title: "Incident Postmortem Template"
description: "A blameless postmortem template to document incidents, identify root causes, and drive meaningful improvements."
category: "Engineering"
author: "TemplateHub"
coverImage: "/assets/cover-engineering.svg"
featured: true
---

## Incident Postmortem

**Incident Title:** ******\_\_\_******  
**Severity:** ☐ SEV1 (Critical) / ☐ SEV2 (Major) / ☐ SEV3 (Minor)  
**Date of Incident:** ******\_\_\_******  
**Duration:** ******\_\_\_******  
**Postmortem Author:** ******\_\_\_******  
**Postmortem Date:** ******\_\_\_******

---

### Summary

> _One paragraph describing what happened, what was impacted, and how it was resolved._

### Impact

- **Users affected:** ******\_\_\_******
- **Revenue impact:** ******\_\_\_******
- **Data loss:** ☐ Yes / ☐ No — Details: ******\_\_\_******
- **SLA breached:** ☐ Yes / ☐ No

### Timeline

| Time (UTC) | Event                            |
| ---------- | -------------------------------- |
|            | First alert or customer report   |
|            | Incident declared, on-call paged |
|            | Root cause identified            |
|            | Mitigation applied               |
|            | Full resolution confirmed        |
|            | All-clear communicated           |

### Root Cause Analysis

> _Describe the underlying technical cause. Use the "5 Whys" technique._

1. **Why** did the outage occur? →
2. **Why** did that happen? →
3. **Why** did that happen? →
4. **Why** did that happen? →
5. **Why** did that happen? →

**Root Cause:** ******\_\_\_******

### Contributing Factors

- [ ] Missing or insufficient monitoring / alerting
- [ ] Inadequate testing (unit, integration, load)
- [ ] Configuration error
- [ ] Dependency failure (third-party service)
- [ ] Process gap (no runbook, unclear ownership)
- [ ] Other: ******\_\_\_******

### What Went Well

- _List things that worked during the response._

### What Could Be Improved

- _List things that slowed down detection or resolution._

### Action Items

| Action | Owner | Priority     | Due Date | Status |
| ------ | ----- | ------------ | -------- | ------ |
|        |       | P1 / P2 / P3 |          | ☐ Open |
|        |       | P1 / P2 / P3 |          | ☐ Open |
|        |       | P1 / P2 / P3 |          | ☐ Open |

### Lessons Learned

> _What did the team learn from this incident? How will we prevent similar incidents in the future?_

---

> **Tip:** This is a **blameless** postmortem. Focus on systems and processes, not individuals. The goal is to learn and improve.
