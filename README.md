# Lendable Loan Calculator

A React Native (Expo) implementation of Lendable's loan calculator coding exercise: two sliders (loan amount, loan term) driving a live interest rate and monthly repayment quote. The full brief is in [REQUIREMENTS.md](./REQUIREMENTS.md).

## Running the app

```bash
npm install
npx expo start
```

From the Expo CLI output you can open the app in an iOS simulator, an Android emulator, or Expo Go. Platform-specific shortcuts:

```bash
npm run ios
npm run android
npm run web
```

## Testing

Not set up yet — planned next. Will document the actual commands here once `jest-expo` is wired up.

## Architecture and decisions

The app is intentionally small: one screen, two sliders, four derived values. The guiding rule throughout was **match the actual complexity of the requirements, not the complexity a bigger app might eventually need** — add structure when something concrete needs it, not in anticipation of hypothetical future requirements.

- **State management**: plain React `useState`, lifted into a single `useLoanCalculator` hook (`src/hooks/`) once both the calculator card and the quote button needed the same values. No Redux, no Context — the state is two numbers with everything else derived from pure functions, and it's only ever shared two levels deep (`HomeScreen` → its two children), which plain props handle fine.
- **Business logic is isolated from UI**: the interest rate table, the monthly repayment (amortization) formula, the loan term options, and currency formatting all live as pure functions in `src/utils/`, independent of any component. That's deliberate — it's what makes them cheap to unit test without rendering React Native.
- **Navigation**: the project scaffolded with `expo-router` (Expo's default template) before this work started, and it stayed — replacing it was considered but would have meant reworking the app's entry point for a single-screen app, a bigger and riskier change than the problem justified. To keep the folder structure meaningful despite that, screens live under `src/navigation/` (mirroring how the app is actually organized conceptually), while `src/app/` is kept to just what `expo-router` requires: the route file itself.
- **Theming**: `src/theme/` holds raw design tokens only — colors, typography (font family/size per the design spec), spacing scale — no pre-composed styles. Each component builds its own `StyleSheet` from those tokens via a small `createThemedStyle` helper, so the tokens stay reusable without forcing every component into a shared style shape it doesn't need.
- **Reusable components** (`Slider`, `Button`) were extracted only once a second usage actually existed, not preemptively.
- **The "Get your quote" modal** (`QuoteModal`) is not part of the original design/requirements — the button did nothing, which felt like an obviously unfinished loose end, and showing a summary of the current quote was low-hanging fruit given the state was already being lifted for the button anyway.

## Tech stack

- Expo SDK 57 (React Native 0.86), TypeScript
- `expo-router` for the app entry/routing shell
- `@react-native-community/slider`
- `expo-linear-gradient`, `@expo-google-fonts/open-sans`

## Project structure

```
src/
  app/                    # expo-router entry (routes only)
    index.tsx
    navigation/
      HomeScreen/
        HomeScreen.tsx
        components/
          LoanCalculatorCard/
          GetYourQuote/
          QuoteModal/
  components/             # generic, reusable UI (Slider, Button)
  hooks/                  # useLoanCalculator
  theme/                  # colors, typography, spacing tokens
  utils/                  # pure calculation/formatting functions
```
