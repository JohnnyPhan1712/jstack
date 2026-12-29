# Choosing a test double

Adapted from [Matt Pocock's mocking guide](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/tdd/mocking.md).

1. Keep internal collaborators real. Use a local test store when practical.
2. Replace an external dependency when real calls would spend money, send messages or make the result unpredictable. Pass a small adapter for the operation under test, such as a clock or a payment authorization.
3. Derive each response and error from a contract, sanitized recording or documented interface. An invented success response can hide a broken integration.
4. Assert the caller's outcome. Report which integration still needs a real check.
