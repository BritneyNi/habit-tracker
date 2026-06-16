# HabitTrack — Seguimiento de Hábitos

Aplicación frontend para construir hábitos diarios, con cálculo automático de rachas y un mapa de calor estilo GitHub.

## Características

- Crear y eliminar hábitos personalizados
- Marcar un hábito como completado cada día con un clic
- Cálculo automático de la racha actual y la racha más larga registrada
- Mapa de calor de las últimas 12 semanas (similar al gráfico de contribuciones de GitHub)
- Persistencia 100% en el navegador (localStorage), sin necesidad de backend ni conexión a internet

## Stack técnico

React, Vite, Hooks personalizados (`useLocalStorage`), CSS puro

## Capturas

*(Agrega aquí una captura del listado de hábitos con el mapa de calor visible.)*

## Cómo ejecutar el proyecto localmente

```bash
npm install
npm run dev
```

La aplicación queda disponible en `http://localhost:5174`.

## Arquitectura del proyecto

```
habit-tracker/
└── src/
    ├── components/
    │   ├── HabitForm.jsx   # Formulario para agregar hábitos
    │   ├── HabitList.jsx   # Lista de hábitos
    │   ├── HabitCard.jsx   # Tarjeta individual con racha y heatmap
    │   └── Heatmap.jsx     # Mapa de calor de los últimos 84 días
    ├── hooks/
    │   └── useLocalStorage.js  # Hook para persistir estado en el navegador
    ├── utils/
    │   └── dateUtils.js    # Lógica de fechas y cálculo de rachas
    └── App.jsx
```

## Por qué este proyecto

Pensado para demostrar manejo de estado en React sin depender de un backend: hooks personalizados, persistencia en el navegador, y lógica de fechas (cálculo de rachas consecutivas) escrita desde cero, sin librerías externas de fechas.

## Posibles mejoras futuras

- Sincronizar datos entre dispositivos con una cuenta de usuario (backend + autenticación)
- Recordatorios diarios mediante notificaciones del navegador
- Exportar el historial de hábitos a CSV
