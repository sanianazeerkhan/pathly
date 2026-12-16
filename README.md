# Pathly

An AI career coach for ambitious professionals. It shows which career areas are being neglected, explains why that matters, and gives a short, personal next step.

## Stack

- Expo SDK 58, React Native, TypeScript
- Expo Router (routes in `src/app/`)
- Mobile-first: iOS and Android from one codebase

## Run

```bash
npm install
npx expo start
```

Expo Go covers the current code. Add a development build (`npx expo run:ios` / `run:android`, or `eas build --profile development`) once a native library is added.

## Status

Foundation only. A placeholder "Today" screen exists. The backlog (US-01 to US-11) is not implemented yet.

## Open decisions

These are not settled. Don't build on them until they are.

1. **Target segment.** Who is the first user? (Backlog US-05 says designer; US-01 to US-11 say "user.")
2. **Definition of "behind."** Current status (US-06) measures activity over time, not whether someone is behind their goal. Decide what the system measures against.
3. **Diagnosis.** Self-rated scores (US-05) are biased. Decide what evidence the bottleneck claim rests on.
4. **Distress handling (US-10).** Keyword matching is not enough. Define detection, review, and what happens after a match.
5. **Data retention (US-11).** Pick the number of days for deletion.
6. **Onboarding vs. intake (US-02 vs. US-04).** Decide whether intake is part of the 5-minute onboarding.

## Layout

```
src/app/        routes (Expo Router); _layout.tsx defines the root stack
src/features/   feature modules (goals, roadmap, review, ...)
src/lib/        shared utilities
```
