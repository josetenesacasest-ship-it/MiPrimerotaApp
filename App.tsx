
import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenidos a la mejor institucion educativa</Text>
      <Button title="Oferta académica"
        onPress={() => Alert.alert('Baratos', 'a 2 dolares')} />
      <Button title=" Horarios"
        onPress={() => Alert.alert('Los mejores', 'TODO EL DIA')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu representante')} />
    </View>
  );
}
