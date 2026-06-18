import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';

export default function App() {
  const [showForm, setShowForm] = useState(false)
  const [medicineName, setMedicineName] = useState('')
  const [medicines, setMedicines] = useState([])

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appName}>MedMind 💊</Text>
        <Text style={styles.tagline}>Your smart medicine companion</Text>
      </View>

      {/* Scan Button */}
      <TouchableOpacity style={styles.scanButton} onPress={() => setShowForm(true)}>
        <Text style={styles.scanButtonText}>+ Scan Prescription</Text>
      </TouchableOpacity>

      {/* Form */}
      {showForm && (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Medicine name"
            value={medicineName}
            onChangeText={setMedicineName}
          />
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              if (medicineName) {
                setMedicines([...medicines, medicineName])
                setMedicineName('')
                setShowForm(false)
              }
            }}
          >
            <Text style={styles.scanButtonText}>Add Medicine</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Today's Medicines */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Medicines</Text>
        {medicines.length === 0 ? (
          <Text style={styles.emptyText}>No medicines added yet. Scan a prescription to get started.</Text>
        ) : (
          medicines.map((med, index) => (
            <View key={index} style={styles.medCard}>
              <Text style={styles.medName}>{med}</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 24,
    paddingTop: 60,
  },
  header: {
    marginBottom: 32,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A2E',
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  scanButton: {
    backgroundColor: '#4F46E5',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  section: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 12,
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
    lineHeight: 22,
  },
  form: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  medCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4F46E5',
  },
  medName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A2E',
  },
});