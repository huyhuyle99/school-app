
import React, { useState } from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '@/src/components/AppButton';
import { COLORS } from '@/src/theme/colors';

interface School {
  id: string;
  name: string;
  address: string;
}

export default function SchoolListScreen() {
  const [schools, setSchools] = useState<School[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSchool, setCurrentSchool] = useState<School | null>(null);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  const openAddModal = () => {
    setIsEditing(false);
    setCurrentSchool(null);
    setName('');
    setAddress('');
    setModalVisible(true);
  };

  const openEditModal = (school: School) => {
    setIsEditing(true);
    setCurrentSchool(school);
    setName(school.name);
    setAddress(school.address);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!name || !address) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    if (isEditing && currentSchool) {
      setSchools(schools.map(s => s.id === currentSchool.id ? { ...s, name, address } : s));
    } else {
      const newSchool: School = { id: Date.now().toString(), name, address };
      setSchools([...schools, newSchool]);
    }

    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Confirm Deletion', 'Are you sure you want to delete this school?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: () => setSchools(schools.filter(s => s.id !== id)) },
    ]);
  };

  const renderItem = ({ item }: { item: School }) => (
    <View style={styles.itemContainer}>
      <View>
        <Text style={styles.itemTitle}>{item.name}</Text>
        <Text style={styles.itemSubtitle}>{item.address}</Text>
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
        data={schools}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No schools found. Add one!</Text>}
      />
      <AppButton title="Add School" onPress={openAddModal} />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>{isEditing ? 'Edit School' : 'Add School'}</Text>
            <TextInput
              style={styles.input}
              placeholder="School Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Address"
              value={address}
              onChangeText={setAddress}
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
