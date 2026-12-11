import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Mi agenda</Text>

      <Text style={styles.nombre}>Mi nombre: Estudiante</Text>

      <Text style={styles.subtitulo}>Menú principal</Text>

      <Button
        title="Clases"
        onPress={() =>
          Alert.alert('Clases', 'Aquí puedes consultar tus clases y materias.')
        }
      />

      <View style={styles.espacio} />

      <Button
        title="Actividades"
        onPress={() =>
          Alert.alert('Actividades', 'Aquí puedes revisar tus actividades pendientes.')
        }
      />

      <View style={styles.espacio} />

      <Button
        title="Recordatorios"
        onPress={() =>
          Alert.alert('Recordatorios', 'Aquí puedes consultar tus recordatorios importantes.')
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#EAF2F8',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#154360',
    marginBottom: 20,
  },
  nombre: {
    fontSize: 20,
    color: '#2874A6',
    marginBottom: 30,
  },
  subtitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  espacio: {
    height: 20,
  },
});