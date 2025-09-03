import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../components/ui/Header';
import Card from '../../components/ui/Card';
import { theme } from '../../styles/theme';
import { globalStyles, textStyles } from '../../styles/components';

interface HistoryScreenProps {
  navigation: any;
}

interface HistoryItem {
  id: number;
  date: string;
  trouble: string;
  status: 'completed' | 'in_progress';
  favorited: boolean;
}

const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const [historyItems] = useState<HistoryItem[]>([
    {
      id: 1,
      date: '2025年8月29日',
      trouble: '準備面試很緊張',
      status: 'completed',
      favorited: true
    },
    {
      id: 2,
      date: '2025年8月28日',
      trouble: '跟朋友吵架了',
      status: 'completed',
      favorited: false
    },
    {
      id: 3,
      date: '2025年8月27日',
      trouble: '搬家很累很煩',
      status: 'in_progress',
      favorited: false
    }
  ]);

  const totalDays = 7;
  const receivedBlessings = 5;

  const toggleFavorite = (id: number) => {
    console.log('Toggle favorite for item:', id);
  };

  const handleItemPress = (id: number) => {
    console.log('View details for item:', id);
  };

  const getStatusBadge = (status: string) => {
    const isCompleted = status === 'completed';
    return (
      <View style={[
        styles.statusBadge,
        { backgroundColor: isCompleted ? theme.colors.success : theme.colors.warning }
      ]}>
        <Text style={styles.statusBadgeText}>
          {isCompleted ? '已完成' : '進行中'}
        </Text>
      </View>
    );
  };

  const getStatusIcon = (status: string) => {
    const iconName = status === 'completed' ? 'checkmark-circle' : 'time';
    const color = status === 'completed' ? theme.colors.success : theme.colors.warning;
    return <Ionicons name={iconName} size={16} color={color} />;
  };

  const renderHistoryItem = ({ item }: { item: HistoryItem }) => (
    <TouchableOpacity
      style={styles.historyItem}
      onPress={() => handleItemPress(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.historyHeader}>
        <Text style={styles.historyDate}>{item.date}</Text>
        <View style={styles.statusContainer}>
          {getStatusIcon(item.status)}
          {getStatusBadge(item.status)}
        </View>
      </View>

      <View style={styles.historyContent}>
        <Text style={styles.troubleLabel}>困擾：{item.trouble}</Text>
      </View>

      <View style={styles.historyFooter}>
        <View style={styles.statusBadges}>
          {item.favorited && (
            <View style={styles.favoriteBadge}>
              <Text style={styles.favoriteBadgeText}>已收藏</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          onPress={() => toggleFavorite(item.id)}
          style={styles.favoriteButton}
        >
          <Ionicons 
            name={item.favorited ? 'heart' : 'heart-outline'} 
            size={20} 
            color={item.favorited ? theme.colors.error : theme.colors.text.light}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <LinearGradient
        colors={theme.colors.primary.gradient}
        style={styles.gradient}
      >
        <Header 
          title="祝福記錄"
          subtitle="過往的溫暖時光"
        />
        
        <View style={styles.container}>
          {/* Stats Section */}
          <Card style={styles.statsCard}>
            <View style={styles.statsIcon}>
              <Ionicons name="calendar" size={30} color="white" />
            </View>
            <Text style={styles.statsTitle}>你已經使用祝福譽 {totalDays} 天</Text>
            <Text style={styles.statsText}>收到了 {receivedBlessings} 份祝福</Text>
            <Text style={styles.statsHighlight}>持續記錄能讓心情更穩定</Text>
          </Card>

          {/* History List */}
          <FlatList
            data={historyItems}
            renderItem={renderHistoryItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.historyList}
            contentContainerStyle={styles.historyListContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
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
  statsCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  statsIcon: {
    width: 60,
    height: 60,
    backgroundColor: theme.colors.primary.main,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  statsTitle: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.weights.bold,
    marginBottom: theme.spacing.sm,
  },
  statsText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.sm,
  },
  statsHighlight: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
  },
  historyList: {
    flex: 1,
  },
  historyListContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  historyItem: {
    backgroundColor: theme.colors.background.card,
    borderRadius: theme.borderRadius.large,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.card,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  historyDate: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
    fontWeight: theme.typography.weights.medium,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.small,
  },
  statusBadgeText: {
    color: 'white',
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
  },
  historyContent: {
    marginBottom: theme.spacing.md,
  },
  troubleLabel: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  historyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadges: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  favoriteBadge: {
    backgroundColor: theme.colors.error,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.small,
  },
  favoriteBadgeText: {
    color: 'white',
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
  },
  favoriteButton: {
    padding: theme.spacing.xs,
  },
});

export default HistoryScreen;
