# Device Information Component

A professional device information app for React Native using Expo Device and Expo Constants. Features comprehensive device details, system information, hardware specs, and app information with a clean, organized UI design.

## Features

- ✅ **Device Information** - Brand, manufacturer, model, device type
- ✅ **System Information** - OS version, build IDs, platform details
- ✅ **Hardware Information** - Memory, CPU architecture, device year class
- ✅ **App Information** - Version, name, SDK version, runtime version
- ✅ **Platform-Specific Info** - iOS and Android specific details
- ✅ **Constants Information** - Installation ID, session ID, app ownership
- ✅ **Organized Sections** - Grouped by category with icons
- ✅ **Pull to Refresh** - Refresh device information
- ✅ **Modern UI** - Tech-inspired design with color-coded sections
- ✅ **Read-Only Display** - Clean information cards

## Installation in Expo Snack

1. Copy all files to your Snack
2. Dependencies will be automatically installed:
   - `expo-device` (device information)
   - `expo-constants` (app constants)
   - `@expo/vector-icons` (icons)
3. Run!

## Usage

### Basic Device Information

```tsx
import * as Device from 'expo-device';

// Get device name
const deviceName = Device.deviceName;

// Get device brand
const brand = Device.brand;

// Get device type
const deviceType = Device.deviceType;
// Returns: Device.DeviceType.PHONE, Device.DeviceType.TABLET, etc.

// Get OS version
const osVersion = Device.osVersion;

// Get total memory
const totalMemory = Device.totalMemory; // in bytes
```

### Device Type Detection

```tsx
import * as Device from 'expo-device';

const deviceType = Device.deviceType;

if (deviceType === Device.DeviceType.PHONE) {
  console.log('This is a phone');
} else if (deviceType === Device.DeviceType.TABLET) {
  console.log('This is a tablet');
} else if (deviceType === Device.DeviceType.DESKTOP) {
  console.log('This is a desktop');
} else if (deviceType === Device.DeviceType.TV) {
  console.log('This is a TV');
}
```

### Platform Detection

```tsx
import { Platform } from 'react-native';
import * as Device from 'expo-device';

// Get platform
const platform = Platform.OS; // 'ios', 'android', 'web'

// Get OS version
const osVersion = Device.osVersion;

// Get build ID
const buildId = Device.osBuildId;
```

### Memory Information

```tsx
import * as Device from 'expo-device';

const totalMemory = Device.totalMemory; // in bytes

// Convert to GB
const memoryInGB = totalMemory / 1024 / 1024 / 1024;
console.log(`Total Memory: ${memoryInGB.toFixed(2)} GB`);
```

### CPU Architecture

```tsx
import * as Device from 'expo-device';

const architectures = Device.supportedCpuArchitectures;
// Returns array like: ['arm64', 'armv7']
```

### Device Year Class

```tsx
import * as Device from 'expo-device';

const yearClass = Device.deviceYearClass;
// Returns year like: 2020, 2021, etc.
```

## Component Structure

```
expo-device/
├── App.tsx                      # Main app component
├── components/
│   ├── InfoCard.tsx            # Individual info card component
│   └── InfoSection.tsx         # Section wrapper component
├── constants/
│   └── Colors.ts               # Color definitions
├── package.json
├── app.json
└── README.md
```

## Features Breakdown

### InfoCard Component

Displays individual device information:
- **Label**: Category label (uppercase)
- **Value**: Information value
- **Icon**: Visual icon indicator
- **Color Coding**: Category-based colors
- **Copy Support**: Optional copy functionality

```tsx
<InfoCard
  label="Device Name"
  value={Device.deviceName}
  icon="phone-android"
  iconColor={Colors.device}
  copyable={true}
/>
```

### InfoSection Component

Groups related information:
- **Section Header**: Title with icon
- **Color Coding**: Each section has its own color
- **Organized Layout**: Clean grouping

```tsx
<InfoSection
  title="Device Information"
  icon="devices"
  iconColor={Colors.device}
>
  {/* InfoCard components */}
</InfoSection>
```

## Device Information Categories

### Device Information
- Device Name
- Brand
- Manufacturer
- Model Name
- Device Type (Phone/Tablet/Desktop/TV)

### System Information
- Platform (iOS/Android/Web)
- OS Version
- OS Build ID
- OS Internal Build ID

### Hardware Information
- Total Memory
- Device Year Class
- Supported CPU Architectures

### App Information
- App Version
- App Name
- App Slug
- SDK Version
- Runtime Version

### Platform-Specific
- **iOS**: Model ID, Design Name
- **Android**: Model ID, Design Name

### Constants
- Installation ID
- Session ID
- App Ownership
- Is Device (simulator/emulator detection)

## Device Type Enum

```tsx
Device.DeviceType.PHONE      // Phone device
Device.DeviceType.TABLET    // Tablet device
Device.DeviceType.DESKTOP    // Desktop device
Device.DeviceType.TV         // TV device
Device.DeviceType.UNKNOWN    // Unknown device type
```

## Use Cases

### Feature Detection
```tsx
import * as Device from 'expo-device';

// Check if device supports certain features
const isTablet = Device.deviceType === Device.DeviceType.TABLET;
const isPhone = Device.deviceType === Device.DeviceType.PHONE;

// Adjust UI based on device type
if (isTablet) {
  // Show tablet-optimized layout
} else {
  // Show phone layout
}
```

### Analytics
```tsx
import * as Device from 'expo-device';

// Track device information
const deviceInfo = {
  brand: Device.brand,
  model: Device.modelName,
  osVersion: Device.osVersion,
  deviceType: Device.deviceType,
  yearClass: Device.deviceYearClass,
};

// Send to analytics service
analytics.track('device_info', deviceInfo);
```

### Debugging
```tsx
import * as Device from 'expo-device';
import Constants from 'expo-constants';

// Log device information for debugging
console.log('Device:', {
  name: Device.deviceName,
  brand: Device.brand,
  model: Device.modelName,
  osVersion: Device.osVersion,
  appVersion: Constants.expoConfig?.version,
});
```

### Conditional Rendering
```tsx
import * as Device from 'expo-device';

// Show different features based on device
const showAdvancedFeatures = 
  Device.deviceYearClass && Device.deviceYearClass >= 2020;

if (showAdvancedFeatures) {
  // Show advanced features
}
```

## Platform Support

- ✅ iOS
- ✅ Android
- ✅ Web (limited information)

## Color Scheme

- **Primary**: #3b82f6 (Blue)
- **Device**: #3b82f6 (Blue)
- **System**: #10b981 (Emerald)
- **Hardware**: #f59e0b (Amber)
- **App**: #ec4899 (Pink)
- **Background**: #0a0e27 (Dark Blue)
- **Surface**: #151b3d (Dark Blue Gray)
- **Text**: #ffffff (White)

## Design Philosophy

This app features a **tech-inspired design**:

### Color Scheme
- **Blue Theme**: Tech-focused blue color palette
- **Category Colors**: Each section has its own color
- **High Contrast**: Dark background with bright accents

### Layout
- **Section-Based**: Organized by information category
- **Card Layout**: Clean info cards with icons
- **Compact Design**: Efficient use of space

### Visual Elements
- **Icons**: Material icons for each category
- **Color Coding**: Visual distinction between sections
- **Clean Typography**: Clear hierarchy

## Advanced Usage

### Check Device Capabilities

```tsx
import * as Device from 'expo-device';

// Check if running on physical device
const isDevice = Constants.isDevice;

// Check device year class for feature gating
const supportsFeature = Device.deviceYearClass && Device.deviceYearClass >= 2020;

// Check CPU architecture
const is64Bit = Device.supportedCpuArchitectures?.includes('arm64');
```

### Memory Management

```tsx
import * as Device from 'expo-device';

const totalMemory = Device.totalMemory;

if (totalMemory) {
  const memoryGB = totalMemory / 1024 / 1024 / 1024;
  
  if (memoryGB < 2) {
    // Low memory device - reduce features
  } else if (memoryGB >= 4) {
    // High memory device - enable advanced features
  }
}
```

### Platform-Specific Features

```tsx
import { Platform } from 'react-native';
import * as Device from 'expo-device';

if (Platform.OS === 'ios') {
  // iOS-specific code
  const modelId = Device.modelId;
  const designName = Device.designName;
} else if (Platform.OS === 'android') {
  // Android-specific code
  const modelId = Device.modelId;
  const designName = Device.designName;
}
```

## Troubleshooting

### Unknown Values

Some values may return `null` or `undefined`:
- **Simulators/Emulators**: May not have all device information
- **Web**: Limited device information available
- **Older Devices**: May not support all properties

### Platform Differences

- **iOS**: More detailed model information
- **Android**: More hardware information
- **Web**: Limited information

## Resources

- [Expo Device Documentation](https://docs.expo.dev/versions/latest/sdk/device/)
- [Expo Constants Documentation](https://docs.expo.dev/versions/latest/sdk/constants/)
- [Device API Reference](https://docs.expo.dev/versions/latest/sdk/device/#device)

## License

Free to use in your projects!

---

**Note**: Device information requires a physical device for complete data. Simulators and emulators may have limited or simulated information.
