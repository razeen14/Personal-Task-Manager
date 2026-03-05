import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/api';
import InputField from '../components/InputField';

const CreateTaskScreen = ({ navigation }) => {
  const { getIdToken } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      setTitleError('Title is required.');
      return;
    }
    setTitleError('');
    setLoading(true);
    try {
      await taskService.createTask(getIdToken, { title: title.trim(), description: description.trim() });
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', 'Could not create task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.bg} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>New Task</Text>
      <View style={styles.form}>
        <InputField
          label="Title *"
          placeholder="What needs to be done?"
          value={title}
          onChangeText={(t) => { setTitle(t); if (titleError) setTitleError(''); }}
          error={titleError}
        />
        <InputField
          label="Description (optional)"
          placeholder="Add more details..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          style={styles.textarea}
        />
        <View style={styles.row}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()} disabled={loading}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.createBtn, loading && styles.disabled]} onPress={handleCreate} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.createText}>Create</Text>}
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.hint}>Tasks start as Pending. Mark them complete from the task list.</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#F3F4F6' },
  container: { padding: 24 },
  heading: { fontSize: 26, fontWeight: '700', color: '#111827', marginBottom: 24 },
  form: { backgroundColor: '#fff', borderRadius: 16, padding: 20, elevation: 2 },
  textarea: { height: 100, textAlignVertical: 'top', paddingTop: 12 },
  row: { flexDirection: 'row', gap: 12, marginTop: 8 },
  cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 10, borderWidth: 1.5, borderColor: '#D1D5DB', alignItems: 'center' },
  cancelText: { fontSize: 15, fontWeight: '600', color: '#6B7280' },
  createBtn: { flex: 2, backgroundColor: '#6366F1', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  disabled: { opacity: 0.6 },
  createText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  hint: { marginTop: 20, fontSize: 13, color: '#9CA3AF', textAlign: 'center' },
});

export default CreateTaskScreen;
