
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '@/src/screens/home/HomeScreen';
import SchoolListScreen from '@/src/screens/home/SchoolListScreen';
import TeacherListScreen from '@/src/screens/home/TeacherListScreen';
import StudentListScreen from '@/src/screens/home/StudentListScreen';
import CheckInScreen from '@/src/screens/home/CheckInScreen';

const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'Home' }} />
      <Stack.Screen name="SchoolList" component={SchoolListScreen} options={{ title: 'School Management' }} />
      <Stack.Screen name="TeacherList" component={TeacherListScreen} options={{ title: 'Teacher Management' }} />
      <Stack.Screen name="StudentList" component={StudentListScreen} options={{ title: 'Student Management' }} />
      <Stack.Screen name="CheckIn" component={CheckInScreen} options={{ title: 'Check-in' }} />
    </Stack.Navigator>
  );
}
