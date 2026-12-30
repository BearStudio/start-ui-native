<h1 align="center"><img src=".github/assets/thumbnail.png" alt="Start UI Native" /></h1>

🚀 Start UI <small>[native]</small> is an opinionated native starter repository created & maintained by the [BearStudio Team](https://www.bearstudio.fr/team) and other contributors.
It represents our team's up-to-date stack that we use when creating native apps for our clients.

# Technologies


<div align="center" style="margin: 0 0 16px 0"><img src=".github/assets/tech-logos.png" alt="Technologies logos of the starter" /></div>

[⚙️ Node.js](https://nodejs.org), [🟦 TypeScript](https://www.typescriptlang.org/), [⚛️ React](https://react.dev/), [📱 React Native](https://reactnative.dev/), [🚀 Expo SDK 58](https://docs.expo.dev/), [🔐 Better Auth](https://www.better-auth.com/), [🖌️ Uniwind](https://uniwind.dev), [🧱 React Native Reusables](https://reactnativereusables.com), [🌴 Tanstack Form](https://tanstack.com/form/), [🌴 Tanstack Query](https://tanstack.com/query/), [👋 Hey API](https://heyapi.dev/)

# Requirements

- [Node.js](https://nodejs.org) 24 (see `.nvmrc`; 22.18+ also works)
- [pnpm](https://pnpm.io/)

# Getting Started

```bash
pnpm create start-ui -t native myApp
```

That will scaffold a new folder with the latest version of 🚀 Start UI [native] 🎉

# Installation

```bash
cp .env.example .env # Setup your env variables
cp .vscode/settings.example.json .vscode/settings.json  # (Optionnal) Setup your VS Code
pnpm install # Install dependencies
```

## Environment variables

> [!TIP]  
> Using Expo Go, local development urls should not be `localhost`, use public IP instead

```bash
EXPO_PUBLIC_BASE_URL # Base URL of your server, useful if you are using Start UI [web]

# OPTIONAL TO OVERRIDE
EXPO_PUBLIC_AUTH_URL # Better-auth url (default `${EXPO_PUBLIC_BASE_URL}/api/auth`)
EXPO_PUBLIC_OPENAPI_URL # OpenAPI contract URL (default `${EXPO_PUBLIC_BASE_URL}/api/openapi/app/schema`)
EXPO_PUBLIC_OBSERVE_ENABLED # `true` to enable Expo Observe metrics and error reporting (default disabled)
```

> [!NOTE]
> `EXPO_PUBLIC_OBSERVE_ENABLED` is also read at prebuild time: changing it requires a new native build. Set the same value in the `OBSERVE_ENABLED` GitHub variable (see [Variables](#variables)) and in your EAS environment variables, otherwise builds and updates get different fingerprints and updates are not received. Set your own `EAS_PROJECT_ID` in `app.config.ts` first, as data is sent to that project. Data is only sent from release builds.

## API SDK generation

```bash
pnpm gen:api
```

A new folder `/src/lib/hey-api/generated` will be created with stuff like to combine use Tanstack Query to fetch data, based on env variables.

For example

```ts
import { api } from '@/lib/hey-api/api';

useQuery(api.bookGetByIdOptions({ path: { id: props.bookId } }));
```

# Run

### Expo Go (quickstart)

Use Expo Go to explore the app quickly — no native build required.

```bash
pnpm dev
```

> [!NOTE]
> **SDK 58:** Expo Go for this SDK is rolling out to the App Store and Google Play over the coming weeks. Until your device has an SDK 58–compatible Expo Go build, use the **development client** (`pnpm dev:client`) instead of `pnpm dev` / Expo Go.

> [!NOTE]
> Expo Go does not support all native modules (e.g. `expo-secure-store`, Better Auth flows). For day-to-day development, use the **development client** below.

### Development client (recommended)

The development client is the recommended path for real work: it matches production more closely and supports Better Auth, secure storage, and other native modules.

**1. Build the client** (once per machine, or when native dependencies change):

```bash
# Local build (requires Xcode / Android SDK)
pnpm dev:build:ios
pnpm dev:build:android

# Or via EAS (GitHub Actions → "EAS Development build", or locally):
eas build --profile development
```

**2. Start Metro for the dev client:**

```bash
pnpm dev:client
```

Open the installed dev client app on your device or simulator — it will connect to the Metro bundler.

### Local builds

App name and bundle ID come from `app.config.ts`, evaluated at **prebuild** time. Each script runs `prebuild --clean` with the appropriate `APP_ENV`, then builds.


| Script                                              | App name                    | Build type | Need                                      |
| --------------------------------------------------- | --------------------------- | ---------- | ----------------------------------------- |
| `dev:build:ios` / `dev:build:android`               | Start UI [native] [Dev]     | Dev/Debug  | Build the development client locally      |
| `build:staging:ios` / `build:staging:android`       | Start UI [native] [Staging] | Release    | Install staging release version locally   |
| `build:production:ios` / `build:production:android` | Start UI [native]           | Release    | Install production version locally        |


```bash
# Development (debug build, dev client)
pnpm dev:build:ios
pnpm dev:build:android

# Staging (release build, internal testing)
pnpm build:staging:ios
pnpm build:staging:android

# Production (release build, store-like)
pnpm build:production:ios
pnpm build:production:android
```

> [!TIP]
> If the app name is wrong, the native project was generated with the wrong `APP_ENV`. Re-run the same build script — it includes `--clean` to regenerate the native project.

<h1 align="center"><img src=".github/assets/app-icons.png" alt="App icons render in ios" /></h1>

### Devtools

You can use @dev-plugins pressing `Shift + m` in your Expo terminal.

**[expo-device-hub](https://github.com/expo/expo-device-hub)** streams and controls iOS simulators and Android emulators in the browser. It is installed as a dev dependency and is not bundled into release builds.

- Start the dev server with `pnpm dev:client` or `pnpm start` / `expo start`, then open the **Expo Device Hub** URL printed in the terminal (the host is your dev server address — often a LAN IP, or `127.0.0.1` when using `--localhost` — not necessarily `localhost`).
- Or run it standalone: `npx expo-device-hub`.
- iOS simulators require **macOS** with **Xcode**. Android emulators require the **Android SDK**, including the `emulator` and `adb` tools.

## Storybook

Storybook is managed as a specific mode of the app that is launch apart in port 8083

```bash
pnpm dev:storybook   # Run the app in storybook mode (port 8083)
pnpm storybook:generate  # Regenerate .rnstorybook/storybook.requires.ts after adding stories
```

> [!NOTE]
> Storybook uses Expo Go (`expo start --go`). Same SDK 58 Expo Go rollout applies — use a dev client build if Expo Go on your device is not on SDK 58 yet.

> [!TIP]
> You can open Storybook in another tab and switch between the app and Storybook by pressing `i` or `a` in each terminal.

## Generate custom icons components from svg files

Put the custom svg files into the `app/components/icons/svg-sources` folder and then run the following command:

```bash
pnpm gen:icons
```

If you want to use the same set of custom duotone icons that Start UI is already using, checkout
[Phosphor](https://phosphoricons.com/)

> [!WARNING]
> All svg icons should be svg files prefixed by `icon-` (example: `icon-externel-link`) with **square size** and **filled with `#000` color** (will be replaced by `currentColor`).

# GitHub repository configuration

The GitHub Actions workflows require the following configuration.

## Variables

Add at **Settings → Secrets and variables → Actions → Variables**:


| Variable         | Description                                                                          | Used by                                                       |
| ---------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `API_URL`        | Base URL of your API server                                                          | EAS builds, preview, update, code quality, prepare-production |
| `AUTH_URL`       | Better Auth URL (e.g. `https://your-api.com/api/auth`)                               | EAS builds, preview, update, code quality, prepare-production |
| `OPENAPI_URL`    | OpenAPI schema URL (e.g. `https://your-api.com/api/openapi/app/schema`)              | EAS builds, preview, update, code quality, prepare-production |
| `OBSERVE_ENABLED` | `true` to enable Expo Observe (optional, disabled by default)                        | EAS builds, preview, update, prepare-production               |
| `ASC_API_KEY_ID` | App Store Connect API Key ID (e.g. `H3KZ2V5L32`) for the Release Production workflow | prepare-production                                            |


## Secrets

Add at **Settings → Secrets and variables → Actions → Secrets**:


| Secret                      | Description                                                              | Used by                                                           |
| --------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `EXPO_TOKEN`                | Expo access token for EAS CLI                                            | EAS build, development build, update, preview, prepare-production |
| `APP_STORE_CONNECT_API_KEY` | Base64-encoded App Store Connect API key (.p8 file) for store submission | prepare-production                                                |


Create an Expo token at [expo.dev/accounts/{account}/settings/access-tokens](https://expo.dev/accounts/_/settings/access-tokens).

For `APP_STORE_CONNECT_API_KEY`: export your App Store Connect API key as base64 (`base64 -i AuthKey_XXX.p8`) and store the result as the secret. The prepare-production workflow decodes it at runtime for `eas submit`.

For the **Release Production** workflow, also configure `eas.json` submit.production with your App Store Connect credentials (`ascAppId`, `ascApiKeyId`, `ascApiKeyIssuerId`, `ascApiKeyPath`), and set the `ASC_API_KEY_ID` variable to match your key ID (used in the key filename).

## Workflows


| Workflow                  | Trigger      | Description                                                                             |
| ------------------------- | ------------ | --------------------------------------------------------------------------------------- |
| **EAS build**             | Manual       | Build app — select profile (development, staging, production) in the GitHub UI          |
| **EAS Development build** | Manual       | Build development client (internal)                                                     |
| **EAS Update**            | Manual       | Publish OTA update — select channel (development, staging, production) in the GitHub UI |
| **EAS Preview**           | Pull request | Publish preview update on PR branch                                                     |
| **Release Production**    | Manual       | Build production, then submit to App Store and Play Store                               |


### EAS build profiles


| Profile         | Purpose                                                                  |
| --------------- | ------------------------------------------------------------------------ |
| **development** | Dev client for local development (internal distribution)                 |
| **staging**     | Internal distribution for testers (never sent to stores)                 |
| **production**  | Store build (auto-increments, submitted via Release Production workflow) |


# Over-the-air (OTA) updates

JavaScript-only changes can be shipped with [EAS Update](https://docs.expo.dev/eas-update/introduction/), without a new store release.

The app downloads updates in the background, on launch and when it comes back to the foreground, then shows a toast offering to restart. If the toast is dismissed, the update is applied on the next launch. This is disabled in development and in Expo Go. When an update is running, its id is displayed after the app version (sign-in and account screens).

> [!IMPORTANT]
> The app uses `runtimeVersion: { policy: 'fingerprint' }`: a build only receives updates published with the same native dependencies **and** the same `APP_ENV`. When the native side changes, a new build is required.

## Setup

1. Create your project on [expo.dev](https://expo.dev), then set `EAS_PROJECT_ID`, `PROJECT_SLUG` and `OWNER` in `app.config.ts`
2. Link it with `eas login` then `eas init --id <projectId>`
3. Configure the [GitHub variables and secrets](#github-repository-configuration)
4. Set the [EAS environment variables](https://docs.expo.dev/eas/environment-variables/) for `development`, `preview` and `production`. They take precedence over the GitHub variables when publishing an update:

```bash
eas env:set production --name EXPO_PUBLIC_BASE_URL --value https://your-api.com --visibility plaintext
```

   `APP_ENV` is not needed there, `eas.json` and the workflows already set it.

5. Create a build for each channel you want to update, with the **EAS build** workflow

## Publish an update

Run the **EAS Update** workflow and select a channel:

| Channel       | `APP_ENV`     | EAS environment |
| ------------- | ------------- | --------------- |
| `development` | `development` | `development`   |
| `staging`     | `staging`     | `preview`       |
| `production`  | `production`  | `production`    |

EAS has no built-in `staging` environment, so `preview` is used instead.

## Pull request previews

The **EAS Preview** workflow publishes an update for each pull request, and comments a QR code to open it with the [development client](#development-client-recommended). The preview only opens if the native side of the pull request matches the installed development client.
