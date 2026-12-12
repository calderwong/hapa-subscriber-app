# Interface coverage

Read the [project guide](../README.md) and [agent instructions](../AGENTS.md) before checking this source edition. The steps below are for verification. They do not establish a live deployment or release approval.


| Capability | UI | API | CLI | Data source | Authorization | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Explore sample subscriptions | Static page in `index.html` | No API | No operator CLI. Python serves the files only. | Sample state in `app.js` | Local sample, no account required | Use the loopback preview in the README. Inspect the sample list, reload and check that no subscription was persisted. | UI prototype. No Card acknowledgement or account mutation. |
