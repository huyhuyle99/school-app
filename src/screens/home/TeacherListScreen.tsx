
import React, { useState } from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '@/src/components/AppButton';
import { COLORS } from '@/src/theme/colors';

interface Teacher {
  id: string;
  name: string;
  subject: string;
  phone: string;
}

export default function TeacherListScreen() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState<Teacher | null>(null);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [phone, setPhone] = useState('');

  const openAddModal = () => {
    setIsEditing(false);
    setCurrentTeacher(null);
    setName('');
    setSubject('');
    setPhone('');
    setModalVisible(true);
  };

  const openEditModal = (teacher: Teacher) => {
    setIsEditing(true);
    setCurrentTeacher(teacher);
    setName(teacher.name);
    setSubject(teacher.subject);
    setPhone(teacher.phone);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!name || !subject || !phone) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    if (isEditing && currentTeacher) {
      setTeachers(teachers.map(t => t.id === currentTeacher.id ? { ...t, name, subject, phone } : t));
    } else {
      const newTeacher: Teacher = { id: Date.now().toString(), name, subject, phone };
      setTeachers([...teachers, newTeacher]);
    }

    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Confirm Deletion', 'Are you sure you want to delete this teacher?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: () => setTeachers(teachers.filter(t => t.id !== id)) },
    ]);
  };

  const renderItem = ({ item }: { item: Teacher }) => (
    <View style={styles.itemContainer}>
      <View>
        <Text style={styles.itemTitle}>{item.name}</Text>
        <Text style={styles.itemSubtitle}>{item.subject}</Text>
        <Text style={styles.itemSubtitle}>{item.phone}</Text>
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
        data={teachers}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No teachers found. Add one!</Text>}
      />
      <AppButton title="Add Teacher" onPress={openAddModal} />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>{isEditing ? 'Edit Teacher' : 'Add Teacher'}</Text>
            <TextInput
              style={styles.input}
              placeholder="Teacher Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Subject"
              value={subject}
              onChangeText={setSubject}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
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
