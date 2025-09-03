import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../components/ui/Header';
import Card from '../../components/ui/Card';
import { theme } from '../../styles/theme';
import { globalStyles, textStyles } from '../../styles/components';

interface ProfileScreenProps {
  navigation: any;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const user = {
    name: "小藍",
    id: "#USER_8829",
    gender: "女性",
    ageRange: "26-35歲"
  };

  const menuItems = [
    {
      id: 'edit',
      title: '編輯個人資料',
      icon: 'create-outline',
      color: theme.colors.primary.main,
      onPress: () => console.log('編輯個人資料')
    },
    {
      id: 'help',
      title: '幫助中心',
      icon: 'help-circle-outline',
      color: theme.colors.info,
      onPress: () => console.log('幫助中心')
    },
    {
      id: 'terms',
      title: '服務條款',
      icon: 'document-text-outline',
      color: theme.colors.text.secondary,
      onPress: () => console.log('服務條款')
    },
  ];

  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <LinearGradient
        colors={theme.colors.primary.gradient}
        style={styles.gradient}
      >
        <Header 
          title="個人設定"
          subtitle="管理你的帳戶"
        />
        
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Profile Section */}
          <Card style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <Ionicons name="person" size={40} color="white" />
            </View>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileId}>匿名ID: {user.id}</Text>
            <Text style={styles.profileInfo}>{user.gender} · {user.ageRange}</Text>
          </Card>

          {/* Menu Section */}
          <View style={styles.menuSection}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.onPress}
                activeOpacity={0.7}
              >
                <View style={[styles.menuIcon, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon as any} size={20} color="white" />
                </View>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.text.secondary} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Section */}
          <View style={styles.logoutSection}>
            <TouchableOpacity
              style={[styles.menuItem, styles.logoutItem]}
              onPress={handleLogout}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: theme.colors.error }]}>
                <Ionicons name="log-out-outline" size={20} color="white" />
              </View>
              <Text style={[styles.menuTitle, { color: theme.colors.error }]}>登出</Text>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.text.secondary} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  profileCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    backgroundColor: theme.colors.primary.main,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  profileName: {
    fontSize: theme.typography.sizes.xl,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.weights.bold,
    marginBottom: theme.spacing.sm,
  },
  profileId: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  profileInfo: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
  },
  menuSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  menuItem: {
    backgroundColor: theme.colors.background.card,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...theme.shadows.card,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.small,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  menuTitle: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.weights.medium,
  },
  logoutSection: {
    paddingHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  logoutItem: {
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
  },
});

export default ProfileScreen;
