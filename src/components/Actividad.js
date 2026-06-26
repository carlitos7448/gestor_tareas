import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colores from '../styles/colores';

export const Actividad = ({ actividad, toggleActividad, eliminarActividad }) => {
  const creada = actividad.creadaEn ? new Date(actividad.creadaEn) : null;
  const fechaTexto =
    creada && !Number.isNaN(creada.getTime())
      ? creada.toLocaleDateString('es-ES', {
          year: 'numeric',
          month: 'short',
          day: '2-digit',
        })
      : '';

  return (
    <View style={[styles.tarjeta, actividad.completada && styles.tarjetaCompletada]}>
      <View style={styles.izquierda}>
        <TouchableOpacity
          style={[
            styles.checkbox,
            actividad.completada && styles.checkboxCompletado,
          ]}
          onPress={() => toggleActividad(actividad.id)}
          activeOpacity={0.85}
        >
          {actividad.completada ? <Text style={styles.check}>✓</Text> : null}
        </TouchableOpacity>

        <View style={styles.columnaTexto}>
          <Text
            style={[
              styles.texto,
              actividad.completada && styles.textoCompletado,
            ]}
          >
            {actividad.texto}
          </Text>
          {fechaTexto ? <Text style={styles.fecha}>{fechaTexto}</Text> : null}
        </View>
      </View>

      <TouchableOpacity
        style={styles.botonEliminar}
        onPress={() => eliminarActividad(actividad.id)}
        activeOpacity={0.85}
      >
        <Text style={styles.eliminarIcono}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    backgroundColor: colores.blanco,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ECFDF5',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  tarjetaCompletada: {
    borderColor: '#BBF7D0',
  },
  izquierda: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
    gap: 10,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#94A3B8',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colores.blanco,
  },
  checkboxCompletado: {
    borderColor: colores.principal,
    backgroundColor: colores.principal,
  },
  check: {
    color: colores.blanco,
    fontSize: 12,
    fontWeight: '900',
  },
  columnaTexto: {
    flex: 1,
  },
  texto: {
    fontSize: 15,
    color: colores.texto,
    fontWeight: '800',
  },
  textoCompletado: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
    fontWeight: '700',
  },
  fecha: {
    marginTop: 4,
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  botonEliminar: {
    backgroundColor: colores.peligro,
    width: 36,
    height: 36,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eliminarIcono: {
    color: colores.blanco,
    fontSize: 15,
    fontWeight: '900',
  },
});

