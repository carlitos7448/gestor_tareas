import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import colores from '../styles/colores';

export const FormularioActividad = ({ agregarActividad }) => {
  const [texto, setTexto] = useState('');

  const manejarAgregar = () => {
    if (texto.trim().length === 0) {
      Alert.alert('Ups', 'La descripción de la actividad no puede estar vacía.');
      return;
    }

    agregarActividad(texto.trim());
    setTexto('');
  };

  return (
    <View style={styles.tarjeta}>
      <TextInput
        style={styles.input}
        placeholder="Escribe una nueva actividad..."
        placeholderTextColor="#94A3B8"
        value={texto}
        onChangeText={setTexto}
        multiline
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={manejarAgregar}
        activeOpacity={0.85}
      >
        <Text style={styles.botonTexto}>+ Agregar Actividad</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DCFCE7',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: colores.texto,
    minHeight: 60,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  boton: {
    backgroundColor: colores.principal,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonTexto: {
    color: colores.blanco,
    fontSize: 15,
    fontWeight: '800',
  },
});

