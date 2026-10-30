# LifeOS

**Your everyday life, in one calm and capable space.**

LifeOS is an offline-first React Native app for Android and iOS. The first milestone includes a daily dashboard, tasks, habits, a private journal and a simple expense log, backed by a local SQLite database.

## Stack
- React Native + Expo SDK 54
- TypeScript
- Expo Router
- Expo SQLite (local-first storage)
- Vitest (small utility tests)

## Run on Windows

1. Install Node.js LTS and Git.
2. Extract this project and open PowerShell in the project folder.
3. Install dependencies:

```powershell
npm.cmd install
npx.cmd expo install --fix
```

4. Start Expo:

```powershell
npx.cmd expo start
```

5. Install Expo Go on your phone and scan the QR code. Your phone and PC should be on the same Wi-Fi. If needed, use `npx.cmd expo start --tunnel`.

## Checks

```powershell
npm.cmd run typecheck
npm.cmd test
```

## Current milestone

- [x] Offline-first SQLite database
- [x] Dashboard with daily overview
- [x] Task list with completion
- [x] Habit tracker with daily check-ins
- [x] Private journal entries stored locally
- [x] Expense log and total
- [ ] Cloud sync and account system
- [ ] AI companion (requires a secure server-side API; never put provider secrets in the mobile app)
- [ ] Push reminders
- [ ] Accessibility and device testing
- [ ] Store-ready Android/iOS builds

## Privacy and safety

Journal entries and other records are stored locally on the device in this first milestone. There is no account, cloud sync, end-to-end encryption, or device-to-device backup yet. Do not treat the current local database as a secure vault for highly sensitive information. Add platform-level protection and a reviewed backup design before handling sensitive data.

The AI companion is intentionally not wired to a model API yet. A production integration should call a backend you control; never embed a private API key in a public mobile app.

## License

MIT
