import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colores from '../styles/colores';

export const Encabezado = () => {
  return (
    <View style={styles.contenedor}>
      <View style={styles.izquierda}>
        <Text style={styles.icono}>✓</Text>
        <Text style={styles.titulo}>Organizador Diario</Text>
      </View>
      <Text style={styles.subtitulo}>Tus actividades, claras y ordenadas</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    width: '100%',
    paddingTop: 18,
    paddingBottom: 14,
    paddingHorizontal: 20,
    backgroundColor: colores.blanco,
    borderBottomWidth: 1,
    borderBottomColor: '#DCFCE7',
  },
  izquierda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  icono: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colores.fondo,
    color: colores.principal,
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  titulo: {
    fontSize: 18,
    fontWeight: '800',
    color: colores.texto,
  },
  subtitulo: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
});

