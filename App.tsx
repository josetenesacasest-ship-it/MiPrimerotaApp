
import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Jose Tenesaca</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Baratos', 'a 2 dolares')} />
      <Button title=" Actividades"
        onPress={() => Alert.alert('Los mejores', 'TODO EL DIA')} />
      <Button title="Recordatorios."
        onPress={() => Alert.alert('Pastilla', 'Finalin')} />
    </View>
  );
}
