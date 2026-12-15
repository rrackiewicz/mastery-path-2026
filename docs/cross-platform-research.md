# Cross-Platform Development Research (December 2026)

## Landscape Summary

Cross-platform is the default for most apps in 2026. The debate about going native is essentially over unless the app pushes device hardware limits. Two frameworks dominate: React Native (via Expo) and Flutter, together covering the vast majority of new cross-platform work.

## Major Frameworks

### Expo / React Native

- Expo has become synonymous with React Native — it's the default way to build React Native apps, not an optional wrapper
- Expo's managed workflow and EAS cloud builds are the standard starting point for new projects
- Uses JavaScript/TypeScript and renders using each platform's native components
- Wins on: app binary size, memory efficiency, ecosystem breadth, developer onboarding speed
- Hiring pool is roughly 3x that of Flutter
- Expo SDK 57 (June 2026) mapped to React Native 0.86; SDK 58 (October 2026) mapped to React Native 0.88 (verify against official release notes)
- React Native's new architecture is complete, fundamentally upgrading its capabilities

### Flutter

- Uses Dart (not JavaScript) and draws its own interface rather than using native platform components
- Approximately 46% of the cross-platform developer market share vs. React Native at ~35% (figures vary by source)
- Leads in raw rendering performance, hot reload speed, and cross-platform code reuse
- Flutter's WebAssembly-based rendering has made it a viable PWA option
- Best for rendering-heavy or custom-UI work
- Requires learning a new language and mental model for JS-background developers

### Tauri

- Wraps a web frontend (React/Vue/Svelte) in a native shell with a Rust backend
- v2.0 is stable with mobile support (iOS/Android) as the biggest addition
- Best suited for teams that already have a web app or desktop focus and want to ship it natively
- Mobile support is newer and less battle-tested than Expo or Flutter
- Could be relevant as a later migration path if starting web-first

### Others

- **Kotlin Multiplatform**: Best for native-first teams already in the Kotlin/Android ecosystem
- **.NET MAUI**: Best for Microsoft/C# teams
- **Ionic + Capacitor**: Web-first teams can build cross-platform apps using existing web skills, though with less native integration

## Recommendation for Pathforge

Expo/React Native is the clear fit given the team's JavaScript/React background. Key reasons:

1. **Skill transfer** — Full-stack JS experience applies directly
2. **Shared codebase** — Monorepo architecture allows web and mobile to share business logic, state management, API calls, and some UI components
3. **Build sequence** — Start web-first, get the core experience right, bring mobile in using the same codebase without a rewrite
4. **Ecosystem** — Largest plugin and library ecosystem, largest hiring pool

## Architecture Pattern

The common approach for web + mobile with Expo:

- Monorepo structure (shared packages for core logic)
- Web app and mobile app consume shared packages
- Each platform has its own UI layer where platform-specific behavior is needed
- One app with two faces, not two separate apps

## Sources

- [Cross-Platform Development in 2026: Flutter, React Native & Beyond](https://medium.com/@impact-techlab-llc/cross-platform-development-in-2026-flutter-react-native-beyond-8e7c93f40870)
- [Best Mobile Frameworks 2026: React Native vs Flutter vs SwiftUI vs Expo vs Tauri](https://dev.to/_6638a39c349d7e9c85ee20/best-mobile-frameworks-2026-react-native-vs-flutter-vs-swiftui-vs-expo-vs-tauri-mobile-3mbo)
- [React Native vs Flutter vs Expo vs Lynx 2026](https://dev.to/krunal_groovy/react-native-vs-flutter-vs-expo-vs-lynx-2026-which-to-choose-for-your-app-30h6)
- [Most Popular Mobile App Development Frameworks 2026](https://adapty.io/blog/mobile-app-development-frameworks)
- [Cross-Platform vs Native: The 2026 Debate Is Over](https://hashnode.com/posts/cross-platform-vs-native-debate-is-over/6a315cd68349e7e5a8fbffdb)
- [Top 8 Cross-Platform App Development Frameworks 2026](https://pixelplex.io/blog/cross-app-development-frameworks/)
