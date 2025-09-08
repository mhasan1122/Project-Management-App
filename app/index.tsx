import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import AuthScreen from '@/components/AuthScreen';
import { Redirect } from 'expo-router';

export default function Index() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleAuthSuccess = (user: { name: string; email: string; role: string }) => {
    // Here you would typically store the user data in your state management solution
    // For now, we'll just set the authentication state
    setIsAuthenticated(true);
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