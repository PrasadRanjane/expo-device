import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  StatusBar,
  Platform,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { InfoCard } from './components/InfoCard';
import { InfoSection } from './components/InfoSection';
import { Colors } from './constants/Colors';

export default function App() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <MaterialIcons name="phone-android" size={32} color={Colors.primary} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Device Information</Text>
            <Text style={styles.headerSubtitle}>System & Hardware Details</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <MaterialIcons
            name="refresh"
            size={24}
            color={Colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
        }
      >
        {/* Device Information */}
        <InfoSection title="Device Information" icon="devices" iconColor={Colors.device}>
          <InfoCard
            label="Device Name"
            value={Device.deviceName || 'Unknown'}
            icon="phone-android"
            iconColor={Colors.device}
          />
          <InfoCard
            label="Brand"
            value={Device.brand || 'Unknown'}
            icon="branding-watermark"
            iconColor={Colors.device}
          />
          <InfoCard
            label="Manufacturer"
            value={Device.manufacturer || 'Unknown'}
            icon="precision-manufacturing"
            iconColor={Colors.device}
          />
          <InfoCard
            label="Model Name"
            value={Device.modelName || 'Unknown'}
            icon="devices-other"
            iconColor={Colors.device}
          />
          <InfoCard
            label="Device Type"
            value={
              Device.deviceType === Device.DeviceType.PHONE
                ? 'Phone'
                : Device.deviceType === Device.DeviceType.TABLET
                ? 'Tablet'
                : Device.deviceType === Device.DeviceType.DESKTOP
                ? 'Desktop'
                : Device.deviceType === Device.DeviceType.TV
                ? 'TV'
                : 'Unknown'
            }
            icon="devices"
            iconColor={Colors.device}
          />
        </InfoSection>

        {/* System Information */}
        <InfoSection title="System Information" icon="settings" iconColor={Colors.system}>
          <InfoCard
            label="Platform"
            value={Platform.OS}
            icon="computer"
            iconColor={Colors.system}
          />
          <InfoCard
            label="OS Version"
            value={Device.osVersion || 'Unknown'}
            icon="system-update"
            iconColor={Colors.system}
          />
          <InfoCard
            label="OS Build ID"
            value={Device.osBuildId || 'Unknown'}
            icon="build"
            iconColor={Colors.system}
          />
          <InfoCard
            label="OS Internal Build ID"
            value={Device.osInternalBuildId || 'Unknown'}
            icon="code"
            iconColor={Colors.system}
          />
        </InfoSection>

        {/* Hardware Information */}
        <InfoSection title="Hardware Information" icon="memory" iconColor={Colors.hardware}>
          <InfoCard
            label="Total Memory"
            value={
              Device.totalMemory
                ? `${(Device.totalMemory / 1024 / 1024 / 1024).toFixed(2)} GB`
                : 'Unknown'
            }
            icon="memory"
            iconColor={Colors.hardware}
          />
          <InfoCard
            label="Device Year Class"
            value={Device.deviceYearClass ? String(Device.deviceYearClass) : 'Unknown'}
            icon="calendar-today"
            iconColor={Colors.hardware}
          />
          <InfoCard
            label="Supported CPU Architectures"
            value={
              Device.supportedCpuArchitectures
                ? Device.supportedCpuArchitectures.join(', ')
                : 'Unknown'
            }
            icon="architecture"
            iconColor={Colors.hardware}
          />
        </InfoSection>

        {/* App Information */}
        <InfoSection title="App Information" icon="info" iconColor={Colors.app}>
          <InfoCard
            label="App Version"
            value={Constants.expoConfig?.version || 'Unknown'}
            icon="label"
            iconColor={Colors.app}
          />
          <InfoCard
            label="App Name"
            value={Constants.expoConfig?.name || 'Unknown'}
            icon="apps"
            iconColor={Colors.app}
          />
          <InfoCard
            label="App Slug"
            value={Constants.expoConfig?.slug || 'Unknown'}
            icon="link"
            iconColor={Colors.app}
          />
          <InfoCard
            label="SDK Version"
            value={Constants.expoConfig?.sdkVersion || 'Unknown'}
            icon="api"
            iconColor={Colors.app}
          />
          <InfoCard
            label="Runtime Version"
            value={Constants.expoConfig?.runtimeVersion || 'Unknown'}
            icon="update"
            iconColor={Colors.app}
          />
        </InfoSection>

        {/* Platform Specific */}
        {Platform.OS === 'ios' && (
          <InfoSection title="iOS Specific" icon="phone-iphone" iconColor={Colors.primary}>
            <InfoCard
              label="Model ID"
              value={Device.modelId || 'Unknown'}
              icon="phone-iphone"
              iconColor={Colors.primary}
            />
            <InfoCard
              label="Design Name"
              value={Device.designName || 'Unknown'}
              icon="design-services"
              iconColor={Colors.primary}
            />
          </InfoSection>
        )}

        {Platform.OS === 'android' && (
          <InfoSection title="Android Specific" icon="android" iconColor={Colors.success}>
            <InfoCard
              label="Model ID"
              value={Device.modelId || 'Unknown'}
              icon="android"
              iconColor={Colors.success}
            />
            <InfoCard
              label="Design Name"
              value={Device.designName || 'Unknown'}
              icon="design-services"
              iconColor={Colors.success}
            />
          </InfoSection>
        )}

        {/* Constants Information */}
        <InfoSection title="Constants" icon="settings-applications" iconColor={Colors.accent}>
          <InfoCard
            label="Installation ID"
            value={Constants.installationId || 'Unknown'}
            icon="fingerprint"
            iconColor={Colors.accent}
          />
          <InfoCard
            label="Session ID"
            value={Constants.sessionId || 'Unknown'}
            icon="account-circle"
            iconColor={Colors.accent}
          />
          <InfoCard
            label="App Ownership"
            value={Constants.appOwnership || 'Unknown'}
            icon="security"
            iconColor={Colors.accent}
          />
          <InfoCard
            label="Is Device"
            value={Constants.isDevice}
            icon="devices"
            iconColor={Colors.accent}
          />
        </InfoSection>

        {/* Footer Info */}
        <View style={styles.footer}>
          <MaterialIcons name="info-outline" size={20} color={Colors.textTertiary} />
          <Text style={styles.footerText}>
            Information is read-only and reflects your device's current state
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: `${Colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  refreshButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  footerText: {
    flex: 1,
    fontSize: 12,
    color: Colors.textTertiary,
    lineHeight: 18,
  },
});
