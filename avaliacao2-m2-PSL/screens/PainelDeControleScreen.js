import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Interruptor from '../components/Interruptor';

const PainelDeControleScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Painel de Controle da Casa</Text>

      <Interruptor nome="Luz da Sala" />
      <Interruptor nome="Ar Condicionado" />
      <Interruptor nome="Luz do Quarto" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0f0f0f"
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'white',
  },
});

export default PainelDeControleScreen;
