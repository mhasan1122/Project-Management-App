import React from 'react';
import { View, StyleSheet } from 'react-native';
import AuthScreen from '@/components/AuthScreen';
import { Redirect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

export default function Index() {
  const { isAuthenticated, login } = useAuth();

  const handleAuthSuccess = (user: { name: string; email: string; role: string }) => {
    login(user);
  };

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <View style={styles.container}>
      <AuthScreen onAuthSuccess={handleAuthSuccess} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});