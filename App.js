import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, ScrollView, StatusBar } from 'react-native';

// Componentes en español
import { Encabezado } from './src/components/Encabezado';
import { FormularioActividad } from './src/components/FormularioActividad';
import { Actividad } from './src/components/Actividad';

export const App = () => {
  const [actividades, setActividades] = useState([]);

  useEffect(() => {
    const hoy = new Date();
    const inicial = [
      {
        id: '1',
        texto: 'Redactar propuesta del proyecto',
        completada: false,
        creadaEn: hoy.toISOString(),
      },
      {
        id: '2',
        texto: 'Llamar al cliente por feedback',
        completada: false,
        creadaEn: hoy.toISOString(),
      },
      {
        id: '3',
        texto: 'Comprar víveres para la cena',
        completada: false,
        creadaEn: hoy.toISOString(),
      },
    ];

    setActividades(inicial);
  }, []);

  const agregarActividad = (texto) => {
    const actividadNueva = {
      id: Date.now().toString(),
      texto,
      completada: false,
      creadaEn: new Date().toISOString(),
    };
    setActividades([actividadNueva, ...actividades]);
  };

  const toggleActividad = (id) => {
    setActividades(
      actividades.map((actividad) =>
        actividad.id === id
          ? { ...actividad, completada: !actividad.completada }
          : actividad
      )
    );
  };

  const eliminarActividad = (id) => {
    setActividades(actividades.filter((actividad) => actividad.id !== id));
  };

  const actividadesPendientes = actividades.filter((a) => !a.completada);
  const actividadesCompletadas = actividades.filter((a) => a.completada);


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Encabezado />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <FormularioActividad agregarActividad={agregarActividad} />

        <Text style={styles.sectionTitle}>
          Pendientes ({actividadesPendientes.length})
        </Text>
        {actividadesPendientes.map((actividad) => (
          <Actividad
            key={actividad.id}
            actividad={actividad}
            toggleActividad={toggleActividad}
            eliminarActividad={eliminarActividad}
          />
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          Completadas ({actividadesCompletadas.length})
        </Text>
        {actividadesCompletadas.map((actividad) => (
          <Actividad
            key={actividad.id}
            actividad={actividad}
            toggleActividad={toggleActividad}
            eliminarActividad={eliminarActividad}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 28,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#166534',
    marginBottom: 12,
  },
});

// Nota: Si su entorno (como Expo o Metro) requiere que el archivo raíz tenga un default, 
// puede dejar esta línea al final del archivo sin alterar el formato de flecha de arriba:
export default App;