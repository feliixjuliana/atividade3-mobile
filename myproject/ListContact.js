import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import { useEffect, useState, useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ListContact({ navigation, route }) {

  const { usuarioId } = route.params;

  const [contatos, setContatos] = useState([]);

  useEffect(() => {
    carregarContatos();
  }, []);

  const carregarContatos = async () => {
    try {

      const response = await axios.get(`http://localhost:3000/contatos?usuarioId=${usuarioId}`);

      setContatos(response.data);

    } catch (error) {
      console.log(error);
      alert("Erro ao carregar contatos");
    }
  };

  return (
    <View style={styles.container}>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('UpdateContact', { contato: item })}
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>{item.telefone}</Text>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    padding: 15
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  nome: {
    fontWeight: 'bold'
  }
});
