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

import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import { theme } from '../../styles/theme';
import { globalStyles, textStyles } from '../../styles/components';

interface LoginScreenProps {
  navigation: any;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to main app
      navigation.replace('MainTabs');
    }, 1500);
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <LinearGradient
        colors={theme.colors.primary.gradient}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Logo Section */}
            <View style={styles.logoSection}>
              <View style={styles.logoIcon}>
                <Ionicons name="heart" size={40} color="white" />
              </View>
              <Text style={[textStyles.heading1, styles.appTitle]}>
                BabuBabu
              </Text>
              <Text style={styles.appSubtitle}>
                陪伴人的溫暖祝福
              </Text>
            </View>

            {/* Form Section */}
            <Card style={styles.formCard}>
              <Text style={[textStyles.heading2, styles.formTitle]}>
                分享你的困擾，收穫陌生人的祝福
              </Text>
              
              <View style={styles.inputSection}>
                <Input
                  label="Email"
                  placeholder="請輸入Email地址"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  containerStyle={styles.inputContainer}
                />
                
                <Input
                  label="密碼"
                  placeholder="請輸入密碼（至少6位）"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  containerStyle={styles.inputContainer}
                />
              </View>

              <Button
                title={isLoading ? '登入中...' : '註冊 / 登入'}
                onPress={handleSubmit}
                variant="primary"
                size="large"
                fullWidth
                loading={isLoading}
                style={styles.submitButton}
              />

              <Text style={styles.termsText}>
                登入即表示同意服務條款和隱私政策
              </Text>
            </Card>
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
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  logoIcon: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  appTitle: {
    color: theme.colors.text.white,
    marginBottom: theme.spacing.sm,
  },
  appSubtitle: {
    fontSize: theme.typography.sizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: theme.typography.weights.light,
  },
  formCard: {
    margin: 0,
  },
  formTitle: {
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  inputSection: {
    marginBottom: theme.spacing.lg,
  },
  inputContainer: {
    marginBottom: theme.spacing.md,
  },
  submitButton: {
    marginBottom: theme.spacing.md,
  },
  termsText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: theme.typography.sizes.sm * 1.4,
  },
});

export default LoginScreen;
