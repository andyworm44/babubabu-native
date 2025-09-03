import React, { useState } from 'react';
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
import Button from '../../components/ui/Button';
import { theme } from '../../styles/theme';
import { globalStyles, textStyles } from '../../styles/components';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [trouble] = useState({
    content: '最近工作壓力很大，總是加班到很晚，感覺身心俱疲...',
    tags: ['壓力', '疲憊'],
    autoSaved: true
  });

  const [todayMatch] = useState({
    partnerId: '#7829',
    completed: true
  });

  const navigateToTroubleShare = () => {
    navigation.navigate('TroubleShare');
  };

  const navigateToSendBlessing = () => {
    navigation.navigate('SendBlessing');
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <LinearGradient
        colors={theme.colors.primary.gradient}
        style={styles.gradient}
      >
        <Header 
          title="今日配對"
          subtitle="每日 08:00 自動配對"
        />
        
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Time Section */}
          <View style={styles.timeSection}>
            <Text style={styles.timeDisplay}>08:00 (已完成)</Text>
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark-circle" size={16} color="white" />
              <Text style={styles.statusBadgeText}>已找到夥伴</Text>
            </View>
          </View>

          {/* Trouble Section */}
          <Card style={styles.troubleCard}>
            <View style={styles.troubleHeader}>
              <Text style={styles.troubleTitle}>你的困擾</Text>
              <TouchableOpacity 
                style={styles.editButton}
                onPress={navigateToTroubleShare}
              >
                <Ionicons name="create-outline" size={16} color={theme.colors.primary.main} />
                <Text style={styles.editButtonText}>修改</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.troubleContent}>
              <Text style={styles.troubleText}>{trouble.content}</Text>
              <View style={styles.tagContainer}>
                {trouble.tags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
              {trouble.autoSaved && (
                <View style={styles.saveNote}>
                  <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                  <Text style={styles.saveNoteText}>困擾會保存，可隨時修改</Text>
                </View>
              )}
            </View>
          </Card>

          {/* Partner Section */}
          <View style={styles.partnerSection}>
            <View style={styles.partnerAvatar}>
              <Ionicons name="person" size={40} color="white" />
            </View>
            <Text style={styles.partnerInfo}>匿名夥伴 {todayMatch.partnerId}</Text>
          </View>

          {/* Action Section */}
          <View style={styles.actionSection}>
            <Card style={styles.reminderCard}>
              <View style={styles.reminderContent}>
                <View style={styles.reminderIcon}>
                  <Text style={styles.reminderIconText}>!</Text>
                </View>
                <View style={styles.reminderTextContainer}>
                  <Text style={styles.reminderTitle}>重量提醒</Text>
                  <Text style={styles.reminderText}>
                    今日 24:00 重置，可開始寫明天的困擾
                  </Text>
                </View>
              </View>
            </Card>

            <Button
              title="等待對方完成錄音"
              variant="ghost"
              size="large"
              fullWidth
              onPress={() => {}}
              style={styles.waitingButton}
            />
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
  timeSection: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  timeDisplay: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.success,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.small,
    gap: theme.spacing.xs,
  },
  statusBadgeText: {
    color: 'white',
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
  },
  troubleCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  troubleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  troubleTitle: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.weights.bold,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    padding: theme.spacing.xs,
  },
  editButtonText: {
    color: theme.colors.primary.main,
    fontSize: theme.typography.sizes.sm,
  },
  troubleContent: {
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary.main,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.small,
  },
  troubleText: {
    color: theme.colors.text.primary,
    lineHeight: theme.typography.sizes.md * 1.5,
    marginBottom: theme.spacing.md,
  },
  tagContainer: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  tag: {
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.small,
  },
  tagText: {
    color: 'white',
    fontSize: theme.typography.sizes.sm,
  },
  saveNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  saveNoteText: {
    color: theme.colors.text.secondary,
    fontSize: theme.typography.sizes.sm,
  },
  partnerSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  partnerAvatar: {
    width: 80,
    height: 80,
    backgroundColor: theme.colors.secondary.main,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  partnerInfo: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  actionSection: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  reminderCard: {
    backgroundColor: '#FFF3B8',
    borderWidth: 1,
    borderColor: theme.colors.warning,
    margin: 0,
  },
  reminderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  reminderIcon: {
    backgroundColor: theme.colors.warning,
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderIconText: {
    color: 'white',
    fontSize: 12,
    fontWeight: theme.typography.weights.bold,
  },
  reminderTextContainer: {
    flex: 1,
  },
  reminderTitle: {
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },
  reminderText: {
    color: theme.colors.text.primary,
    fontSize: theme.typography.sizes.sm,
  },
  waitingButton: {
    backgroundColor: 'transparent',
  },
});

export default HomeScreen;
