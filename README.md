# WeightLens

WeightLens is an on-device physical properties regression application built with Expo and React Native. It uses a custom TensorFlow Lite model to estimate the weight, volume, and density of objects from camera feeds and images.

## Architecture

### 1. Platform-Aware Inference Pipeline
To maintain web compatibility during prototyping while supporting high-performance native execution, the codebase uses a split resolution strategy:
*   **Native (`services/inference.ts`):** Utilizes `react-native-fast-tflite` to run GPU/CPU-accelerated on-device inferences of the TFLite model binary.
*   **Web Fallback (`services/inference.web.ts`):** Implements a deterministic hash-based mock system. It parses unique image URIs and maps them to realistic property distributions across 10 categories (e.g. apple, banana, mug, potato) to simulate real-world model variation.

### 2. State & Storage Persistence
Application state is managed using Zustand (`store/useScanStore.ts`) integrated with AsyncStorage. Scan records are automatically persisted across application restarts.

### 3. Responsive Web Frame
On screens larger than mobile viewports (≥768px), the layout automatically centers inside a simulated phone container matching standard device ratios (430px wide).

---

## Technical Specifications

*   **Model Architecture:** EfficientNet-B1 backbone
*   **Target Task:** Multi-task regression
*   **Outputs:** Object category, weight (grams), volume (cm³), and density (g/cm³)

---

## Setup & Running

### Prerequisites
Install local dependencies:
```bash
npm install --legacy-peer-deps
```

### Running on Web
```bash
npx expo start --web --clear
```

### Running Native Builds
Because the project uses high-performance C++ TFLite native bindings, standard Expo Go cannot run the native pipeline. You must build a development client.

#### Option A: Local Build (Requires Android Studio or Xcode)
Generate the native project files and compile locally:
```bash
npx expo prebuild
npx expo run:android # Or run:ios
```

#### Option B: EAS Cloud Build (No local compiler tools required)
1. Initialize/login to your Expo account:
   ```bash
   npm install -g eas-cli
   eas login
   ```
2. Initiate a development build on Expo cloud servers:
   ```bash
   eas build --profile development --platform android
   ```
3. Install the generated `.apk` build onto your testing device.
