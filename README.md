# Lendable Loan Calculator

A React Native (Expo) implementation of Lendable's loan calculator coding exercise: two sliders (loan amount, loan term) driving a live interest rate and monthly repayment quote. Lendable's brief and design files belong to them and are not in this repo.

## Running the app

```bash
npm install
npx expo start
```

From the Expo CLI output you can open the app in an iOS simulator, an Android emulator, or Expo Go. Platform-specific shortcuts:

```bash
npm run ios
npm run android
```

## Testing

```bash
npm test
```

Runs the Jest suite (`jest-expo` preset + `@testing-library/react-native`). Covers:

- `src/utils/loanCalculations.test.ts`, `loanTermOptions.test.ts`, `formatCurrency.test.ts` — the pure business-rule functions: the interest rate tiers, the amortization formula, term labels, currency formatting
- `src/hooks/useLoanCalculator.test.ts` — state and derived values update correctly as inputs change
- `LoanCalculatorCard.test.tsx`, `HomeScreen.test.tsx` — rendered output matches given props, and the "Get your quote" → modal open/close flow works end-to-end

No snapshot tests — they flag any diff, meaningful or not, rather than asserting real intent, and don't read as well for a reviewer as a targeted assertion. Everything above asserts actual behavior instead.

`metro.config.js` excludes `*.test.ts(x)` files from the app bundle (not just from Jest) — `expo-router` scans every file under `src/app/` to check for routes, which would otherwise pull test files (and their `jest`-only globals like `expect`) into the real app bundle and crash it at runtime.

## Accessibility

A screen-reader-focused pass (roles, labels, hints, and values) was done over the interactive elements, since none of that is covered by the visual mockup:

- Both sliders expose an `accessibilityLabel` ("Loan amount" / "Loan term") and an `accessibilityValue` with the actual formatted text ("£7,500.00" / "2½ years") — without this, a screen reader would read the library's raw underlying number (e.g. a meaningless index like `3` for the term slider) instead of what the value means.
- The "Interest rate" / "Monthly repayment" result tiles, and every row in the quote modal, are grouped into one accessible element per row (`accessible` + a combined `accessibilityLabel`) so a screen reader announces "Interest rate, 10%" as a single stop, in natural label-then-value order, instead of two disconnected reads in visual order.
- The quote modal's title has `accessibilityRole="header"`, reachable via heading navigation.
- The "Get your quote" button has an `accessibilityHint` ("Opens a summary of your current quote") since the action isn't obvious from the label alone.
- `Button` sets `accessibilityRole="button"`; its accessible name comes from its visible text automatically (`Pressable` is accessible by default and aggregates child `Text` content), so the announced name always matches what's on screen.

Not part of the original requirements, but the app leans on non-standard controls (a slider-driven calculator, a bespoke modal) where screen-reader behavior isn't automatic the way it would be for plain native buttons or links.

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
