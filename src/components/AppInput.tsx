
import React from 'react';
import { TextInput, StyleSheet, View, TextInputProps } from 'react-native';
import { COLORS } from '../theme/colors';

interface AppInputProps extends TextInputProps {}

export default function AppInput(props: AppInputProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholderTextColor="#888"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    backgroundColor: COLORS.card,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: '#ddd',
  },
});
