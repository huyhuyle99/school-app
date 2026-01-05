
import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { Calendar } from 'react-native-calendars';
import AppButton from '../../components/AppButton';
import { COLORS } from '../../theme/colors';

export default function CheckInScreen() {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDayPress = (day) => {
    setSelectedDate(day.dateString);
  };

  const handleCheckIn = () => {
    if (!selectedDate) {
      Alert.alert('Error', 'Please select a date.');
      return;
    }
    Alert.alert('Success', `Checked in for ${selectedDate}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Check-in</Text>
      <Calendar
        onDayPress={handleDayPress}
        markedDates={{
          [selectedDate]: { selected: true, selectedColor: COLORS.primary },
        }}
        theme={{
          todayTextColor: COLORS.primary,
          arrowColor: COLORS.primary,
        }}
      />
      <View style={styles.buttonContainer}>
        <AppButton title="Check-in" onPress={handleCheckIn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: COLORS.primary,
  },
  buttonContainer: {
    marginTop: 30,
  },
});
