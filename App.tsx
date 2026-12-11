import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>PEPITOapp</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('2E2', 'QUIMICA, FISICA')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'FISICA')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'MIDO 1,67')} />
    </View>
  );
}