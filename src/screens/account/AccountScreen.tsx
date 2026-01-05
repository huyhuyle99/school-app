
import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { useAuth } from '@/src/context/AuthContext';
import AppButton from '@/src/components/AppButton';
import AppInput from '@/src/components/AppInput';
import { COLORS } from '@/src/theme/colors';

export default function AccountScreen() {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleUpdate = () => {
    Alert.alert('Success', 'Profile updated successfully!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Account</Text>
      <AppInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <AppInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        editable={false}
      />
      <AppButton title="Update Profile" onPress={handleUpdate} />
      <AppButton title="Logout" onPress={logout} style={{ backgroundColor: 'red', marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 40,
    color: COLORS.primary,
  },
});
