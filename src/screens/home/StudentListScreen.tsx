
import React, { useState } from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '@/src/components/AppButton';
import { COLORS } from '@/src/theme/colors';

interface Student {
  id: string;
  name: string;
  class: string;
  age: string;
}

export default function StudentListScreen() {
  const [students, setStudents] = useState<Student[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [age, setAge] = useState('');

  const openAddModal = () => {
    setIsEditing(false);
    setCurrentStudent(null);
    setName('');
    setClassName('');
    setAge('');
    setModalVisible(true);
  };

  const openEditModal = (student: Student) => {
    setIsEditing(true);
    setCurrentStudent(student);
    setName(student.name);
    setClassName(student.class);
    setAge(student.age);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!name || !className || !age) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    if (isEditing && currentStudent) {
      setStudents(students.map(s => s.id === currentStudent.id ? { ...s, name, class: className, age } : s));
    } else {
      const newStudent: Student = { id: Date.now().toString(), name, class: className, age };
      setStudents([...students, newStudent]);
    }

    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Confirm Deletion', 'Are you sure you want to delete this student?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: () => setStudents(students.filter(s => s.id !== id)) },
    ]);
  };

  const renderItem = ({ item }: { item: Student }) => (
    <View style={styles.itemContainer}>
      <View>
        <Text style={styles.itemTitle}>{item.name}</Text>
        <Text style={styles.itemSubtitle}>Class: {item.class}</Text>
        <Text style={styles.itemSubtitle}>Age: {item.age}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => openEditModal(item)}>
          <Ionicons name="pencil" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <Ionicons name="trash" size={24} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No students found. Add one!</Text>}
      />
      <AppButton title="Add Student" onPress={openAddModal} />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>{isEditing ? 'Edit Student' : 'Add Student'}</Text>
            <TextInput
              style={styles.input}
              placeholder="Student Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Class"
              value={className}
              onChangeText={setClassName}
            />
            <TextInput
              style={styles.input}
              placeholder="Age"
              value={age}
              onChangeText={setAge}
              keyboardType="numeric"
            />
            <AppButton title="Save" onPress={handleSave} />
            <AppButton title="Cancel" onPress={() => setModalVisible(false)} style={{ backgroundColor: 'gray', marginTop: 10 }} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 10,
  },
  itemContainer: {
    backgroundColor: COLORS.card,
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  itemSubtitle: {
    fontSize: 14,
    color: 'gray',
  },
  actions: {
    flexDirection: 'row',
    width: 60,
    justifyContent: 'space-between',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
});
