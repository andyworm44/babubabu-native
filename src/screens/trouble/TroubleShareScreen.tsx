import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../../components/ui/Header';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { theme } from '../../styles/theme';
import { globalStyles, textStyles } from '../../styles/components';

interface TroubleShareScreenProps {
  navigation: any;
}

const TroubleShareScreen: React.FC<TroubleShareScreenProps> = ({ navigation }) => {
  const [trouble, setTrouble] = useState('最近工作壓力很大，總是加班到很晚，感覺身心俱疲...');
  const [isAutoSaved, setIsAutoSaved] = useState(true);
  const maxLength = 200;

  const handleTroubleChange = (value: string) => {
    if (value.length <= maxLength) {
      setTrouble(value);
      setIsAutoSaved(false);
      
      // Simulate auto-save after 2 seconds
      setTimeout(() => {
        setIsAutoSaved(true);
      }, 2000);
    }
  };

  const handleUpdateContent = () => {
    navigation.goBack();
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <LinearGradient
        colors={theme.colors.primary.gradient}
        style={styles.gradient}
      >
        <Header 
          title="分享困擾"
          subtitle="說出你的煩惱"
          showBackButton
          onBackPress={handleBackPress}
        />
        
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            {/* Question Section */}
            <View style={styles.questionSection}>
              <Text style={styles.questionText}>今天有什麼困擾嗎？</Text>
            </View>

            {/* Input Section */}
            <Card style={styles.inputCard}>
              <Input
                value={trouble}
                onChangeText={handleTroubleChange}
                placeholder="分享你的困擾..."
                multiline
                style={styles.troubleInput}
                maxLength={maxLength}
              />
              <Text style={styles.characterCount}>
                {trouble.length} / {maxLength} (已保存的內容)
              </Text>
            </Card>

            {/* Auto Save Section */}
            <Card style={styles.autoSaveCard}>
              <View style={styles.autoSaveContent}>
                <Ionicons name="save-outline" size={20} color={theme.colors.primary.main} />
                <View style={styles.autoSaveText}>
                  <Text style={styles.autoSaveTitle}>自動保存</Text>
                  <Text style={styles.autoSaveSubtitle}>
                    你的困擾已自動保存，可隨時修改
                  </Text>
                </View>
              </View>
            </Card>

            {/* Tips Section */}
            <Card style={styles.tipsCard}>
              <View style={styles.tipsHeader}>
                <Ionicons name="bulb-outline" size={20} color={theme.colors.warning} />
                <Text style={styles.tipsTitle}>小提示</Text>
              </View>
              <View style={styles.tipsList}>
                <Text style={styles.tipItem}>• 真誠地表達你的感受</Text>
                <Text style={styles.tipItem}>• 可以分享具體的情況</Text>
                <Text style={styles.tipItem}>• 避免過於私人的資訊</Text>
              </View>
            </Card>

            {/* Action Section */}
            <View style={styles.actionSection}>
              <Button
                title="更新困擾內容"
                variant="primary"
                size="large"
                fullWidth
                onPress={handleUpdateContent}
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  scrollContainer: {
    flex: 1,
  },
  questionSection: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
  },
  questionText: {
    fontSize: theme.typography.sizes.xl,
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: theme.typography.sizes.xl * 1.4,
  },
  inputCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  troubleInput: {
    minHeight: 120,
    fontSize: theme.typography.sizes.lg,
    lineHeight: theme.typography.sizes.lg * 1.5,
    marginBottom: theme.spacing.md,
  },
  characterCount: {
    textAlign: 'right',
    color: theme.colors.text.secondary,
    fontSize: theme.typography.sizes.sm,
  },
  autoSaveCard: {
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
    borderWidth: 1,
    borderColor: theme.colors.primary.light,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  autoSaveContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  autoSaveText: {
    flex: 1,
  },
  autoSaveTitle: {
    color: theme.colors.text.primary,
    fontWeight: theme.typography.weights.bold,
    marginBottom: 2,
  },
  autoSaveSubtitle: {
    color: theme.colors.text.primary,
    fontSize: theme.typography.sizes.sm,
  },
  tipsCard: {
    backgroundColor: 'rgba(255, 235, 153, 0.3)',
    borderWidth: 1,
    borderColor: theme.colors.warning,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  tipsTitle: {
    color: theme.colors.text.primary,
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.medium,
  },
  tipsList: {
    gap: theme.spacing.xs,
  },
  tipItem: {
    color: theme.colors.text.primary,
    lineHeight: theme.typography.sizes.md * 1.4,
  },
  actionSection: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
});

export default TroubleShareScreen;
