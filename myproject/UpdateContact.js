import axios from 'axios';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function UpdateContact({ navigation, route }) {

  const { contato } = route.params;

  const [nome, setNome] = useState(contato.nome);
  const [telefone, setTelefone] = useState(contato.telefone);

  const atualizar = async () => {
    try {
      await axios.put(`http://localhost:3000/contatos/${contato.id}`, {
        nome: nome,
        usuarioId: contato.usuarioId,
        telefone: telefone
      });

      navigation.goBack();

    } catch (error) {
      console.log(error);
      alert("Erro ao atualizar contato.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Contato</Text>

      <TextInput 
        style={styles.input} 
        value={nome} 
        onChangeText={setNome} 
      />

      <TextInput 
        style={styles.input} 
        value={telefone} 
        onChangeText={setTelefone} 
      />

      <TouchableOpacity 
        style={styles.button}
        onPress={atualizar}
      >
        <Text>Atualizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
  },
  button: {
    backgroundColor: '#f8c8dc',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  }
});