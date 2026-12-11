
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>EDUAPP</Text>

      <Text style={styles.bienvenida}>
        ¡Bienvenido a nuestra institución educativa
      </Text>

      <Text style={styles.subtitulo}>Menú principal</Text>

      <Button
        title="Oferta académica"
        onPress={() =>
          Alert.alert(
            'Oferta académica',
            'Aquí encontrarás nuestras carreras y programas de estudio.'
          )
        }
      />

      <View style={styles.espacio} />

      <Button
        title="Horarios"
        onPress={() =>
          Alert.alert(
            'Horarios',
            'Aquí encontrarás los horarios de clases.'
          )
        }
      />

      <View style={styles.espacio} />

      <Button
        title="Contacto"
        onPress={() =>
          Alert.alert(
            'Contacto',
            'Puedes comunicarte con nuestra institución para más información.'
          )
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
  bienvenida: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
  },
  subtitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2874A6',
  },
  espacio: {
    height: 20,
  },
});