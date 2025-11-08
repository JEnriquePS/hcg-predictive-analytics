# Sistema de Analítica Predictiva HCG

<div align="center">

![Clasificación por Paciente](app-image01.png)

</div>

## 📋 Acerca de la Aplicación

**Sistema de Analítica Predictiva HCG** es una herramienta inteligente diseñada para clínicas que permite predecir y clasificar resultados de pruebas HCG (Gonadotropina Coriónica Humana) basándose en datos demográficos de los pacientes.

La aplicación utiliza un modelo de inteligencia artificial para proporcionar dos funcionalidades principales:

### 🔍 Clasificación por Paciente
Permite clasificar si un paciente individual tendrá un resultado HCG **Positivo** o **Negativo** basándose en:
- **Edad del paciente**
- **Estado civil** (Soltera, Casada, Divorciada, Viuda, Unión Libre)
- **Distrito de residencia** (Independencia, Comas, Los Olivos, San Martín de Porres)
- **Aseguradora** (EsSalud, Particular, Seguro Integral de Salud)
- **Motivo de visita** (Control de Fertilidad, Confirmación de Embarazo, Seguimiento Prenatal, etc.)

El sistema proporciona una puntuación de confianza del modelo (típicamente entre 90-100%) para ayudar en la toma de decisiones clínicas.

### 📊 Pronóstico Semanal
Genera predicciones sobre la demanda semanal de pruebas HCG, mostrando:
- Comparación entre el pronóstico semanal y datos históricos
- Visualización gráfica día por día (Lunes a Sábado)
- Tendencias que ayudan a la planificación de recursos de la clínica

<div align="center">

![Pronóstico Semanal](app-image02.png)

</div>

## 🎯 Características Principales

- ✅ **Interfaz intuitiva** con diseño limpio y profesional
- 📈 **Visualización de datos** mediante gráficos interactivos
- 🤖 **Modelo de IA** para predicciones precisas
- 📱 **Diseño responsive** que funciona en diferentes dispositivos
- 🎨 **Interfaz en español** adaptada al contexto clínico local

## 🚀 Tecnologías Utilizadas

- **React 19** - Framework de interfaz de usuario
- **TypeScript** - Tipado estático para mayor robustez
- **Vite** - Herramienta de construcción moderna y rápida
- **Recharts** - Biblioteca de gráficos para visualización de datos
- **CSS Modules** - Estilos componetizados

## 💡 Caso de Uso

Esta herramienta es especialmente útil para:
- **Personal médico**: Obtener predicciones rápidas sobre resultados de pacientes
- **Administración clínica**: Planificar recursos y personal según la demanda esperada
- **Análisis de tendencias**: Comprender patrones en los resultados de pruebas HCG

## 🛠️ Instalación y Uso

### Requisitos Previos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Navegar al directorio
cd ML-pronóstico-de-hcg-positivas

# Instalar dependencias
npm install
```

### Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Construir para Producción

```bash
npm run build
```

Los archivos de producción se generarán en la carpeta `dist/`

### Vista Previa de Producción

```bash
npm run preview
```

## 📝 Nota Importante

Este es un **MVP (Producto Mínimo Viable)** que simula la funcionalidad de predicción con fines demostrativos. En un entorno de producción real, se integraría con:
- Un backend con modelos de machine learning entrenados
- Base de datos de pacientes y resultados históricos
- Sistemas de autenticación y autorización
- Cumplimiento de normativas de protección de datos médicos (HIPAA, GDPR, etc.)

