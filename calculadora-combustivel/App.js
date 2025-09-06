import { StatusBar } from 'expo-status-bar';
import {
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { styles } from './styles';

import logo from './assets/logo.png';
import { useState } from 'react';

export default function App() {
  const [alcool, setAlcool] = useState();
  const [gasolina, setGasolina] = useState();

  function calcular() {
    if (alcool && gasolina) {
      if ((alcool / gasolina) < 0.7) {
        alert('RECOMENDAÇÂO: Abastecer com ÁLCOOL!');
      } else {
        alert('RECOMENDAÇÂO: Abastecer com GASOLINA!');
      }
    } else {
      alert('Defina os valores para ÁLCOOL e GASOLINA!');
    }
  }

  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={logo}
        resizeMode='contain'
      />

      <Text style={styles.title}>
        Qual a melhor opção?
      </Text>

      <TextInput
        style={styles.input}
        value={alcool}
        onChangeText={setAlcool}
        placeholder='Álcool (preço por litro)'
        keyboardType='decimal-pad'
      />

      <TextInput
        style={styles.input}
        value={gasolina}
        onChangeText={setGasolina}
        placeholder='Gasolina (preço por litro)'
        keyboardType='decimal-pad'
      />

      <TouchableOpacity
        style={styles.button}
        onPress={calcular}
      >
        <Text style={styles.buttonText}>CALCULAR</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}
