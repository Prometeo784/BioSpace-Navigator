# Documentación de la Aplicación: BioSpace Navigator

## 1. Resumen General

### Descripción
**BioSpace Navigator** es un sistema inteligente para la bioinformática espacial, diseñado para analizar, razonar y visualizar datos biológicos de misiones espaciales. La aplicación proporciona una interfaz de usuario interactiva para explorar datos, inferir conocimiento y simular escenarios de misiones.

### Objetivo
El objetivo principal es proporcionar a los científicos e investigadores un conjunto de herramientas modulares e inteligentes para acelerar el descubrimiento en el campo de la bioinformática espacial. El sistema busca cumplir con los principios FAIR (Findable, Accessible, Interoperable, and Reusable) y ofrece capacidades de razonamiento semántico, explicabilidad y simulación.

### Funcionalidad Principal
- **Inferencia de Interacciones Moleculares:** Permite a los usuarios enviar datos ómicos para inferir nuevas interacciones moleculares en condiciones de microgravedad.
- **Base de Conocimiento con IA:** Ofrece una interfaz para realizar preguntas científicas complejas y recibir respuestas basadas en evidencia, generadas por un modelo de IA (RAG).
- **Explorador de Grafos de Conocimiento:** Visualiza las relaciones entre entidades biológicas en un grafo interactivo.
- **Simulador de Misiones:** Genera datos biológicos y ambientales sintéticos basados en parámetros de misión definidos por el usuario (ej. tipo de misión, ubicación, duración).

---

## 2. Estructura del Proyecto

A continuación se describen las carpetas y archivos más importantes de la aplicación:

- **`src/app/`**: Contiene la lógica central y las rutas de la aplicación Next.js (App Router).
  - `page.tsx`: Componente principal y punto de entrada que renderiza las diferentes vistas de la aplicación.
  - `layout.tsx`: El layout raíz que envuelve toda la aplicación, define metadatos y carga fuentes globales.
  - `globals.css`: Archivo CSS global que define las variables de tema (colores, fuentes) y estilos base con Tailwind CSS.

- **`src/components/`**: Alberga todos los componentes de React, organizados por funcionalidad.
  - `dashboard/`: Componentes específicos para el panel de control principal (gráficos, tarjetas de estado).
  - `layout/`: Componentes estructurales como la cabecera (`AppHeader`) y la barra lateral (`AppSidebar`).
  - `knowledge-base/`, `molecular-interaction/`, `graph-explorer/`, `mission-simulation/`: Vistas completas para cada una de las funcionalidades principales.
  - `ui/`: Componentes de interfaz de usuario reutilizables de bajo nivel (botones, tarjetas, etc.), basados en `shadcn/ui`.

- **`src/ai/`**: Contiene la lógica relacionada con la inteligencia artificial, utilizando `genkit`.
  - `genkit.ts`: Configuración e inicialización del cliente de Genkit y el modelo de IA a utilizar.
  - `flows/`: Define los flujos de IA que orquestan las llamadas a los modelos de lenguaje. Cada archivo representa una capacidad específica de la IA.

- **`src/lib/`**: Módulos de utilidad y lógica auxiliar.
  - `utils.ts`: Funciones de utilidad, como `cn` para combinar clases de Tailwind.
  - `placeholder-images.ts` y `.json`: Gestión centralizada de imágenes de marcador de posición.

- **`src/hooks/`**: Hooks de React personalizados.
  - `use-toast.ts`: Hook para gestionar notificaciones (toasts) en la aplicación.
  - `use-mobile.ts`: Hook para detectar si el dispositivo es móvil.

- **`tailwind.config.ts`**: Archivo de configuración de Tailwind CSS, donde se definen las extensiones del tema, como fuentes y colores personalizados.

- **`package.json`**: Define los scripts del proyecto y gestiona todas las dependencias de Node.js.

---

## 3. Componentes y Módulos Principales

- **`Home` (`src/app/page.tsx`)**: Orquesta la aplicación. Gestiona el estado de la vista activa (`activeView`) y renderiza el componente de vista correspondiente (`DashboardView`, `MolecularInteractionView`, etc.).

- **`AppSidebar` (`src/components/layout/sidebar.tsx`)**: Barra de navegación lateral. Permite al usuario cambiar entre las diferentes vistas de la aplicación.

- **`AppHeader` (`src/components/layout/header.tsx`)**: Cabecera superior. Muestra el título de la aplicación y un menú de perfil de usuario.

- **`DashboardView` (`src/components/dashboard/dashboard-view.tsx`)**: El panel de control principal. Proporciona una vista general y tarjetas de navegación para acceder a las demás herramientas.

- **`MolecularInteractionView` (`src/components/molecular-interaction/molecular-interaction-view.tsx`)**: Interfaz para la herramienta de inferencia. Contiene un área de texto para ingresar datos ómicos, ejecuta el flujo de IA `inferMolecularInteractions` y muestra los resultados y justificaciones.

- **`KnowledgeBaseView` (`src/components/knowledge-base/knowledge-base-view.tsx`)**: Interfaz para realizar preguntas a la base de conocimiento. Llama al flujo `augmentScientificUnderstanding` y muestra la respuesta generada.

- **`MissionSimulationView` (`src/components/mission-simulation/mission-simulation-view.tsx`)**: Interfaz para el simulador de misiones. Proporciona un formulario para configurar los parámetros de la simulación, llama al flujo `simulateMission` y muestra los datos sintéticos generados.

---

## 4. Flujos de IA (APIs Internas)

Los flujos de IA se definen en la carpeta `src/ai/flows/` y utilizan Genkit para interactuar con los modelos de Google AI.

- **`inferMolecularInteractions` (`infer-molecular-interactions.ts`)**:
  - **Propósito**: Infiere interacciones moleculares a partir de datos ómicos.
  - **Entrada**: `{ omicsData: string }` (datos en formato CSV).
  - **Salida**: `{ inferredInteractions: string }` (descripción de las interacciones).

- **`augmentScientificUnderstanding` (`augment-scientific-understanding.ts`)**:
  - **Propósito**: Responde preguntas científicas complejas usando un enfoque de RAG.
  - **Entrada**: `{ question: string }`.
  - **Salida**: `{ answer: string }`.

- **`explainableAIJustifications` (`explainable-ai-justifications.ts`)**:
  - **Propósito**: Proporciona una justificación científica para una inferencia o predicción de la IA.
  - **Entrada**: `{ question: string, context: string }`.
  - **Salida**: `{ justification: string }`.

- **`simulateMission` (`simulate-mission.ts`)**:
  - **Propósito**: Genera datos sintéticos para una simulación de misión espacial.
  - **Entrada**: Parámetros como `missionType`, `location`, `durationDays`.
  - **Salida**: Un objeto con `simulationId`, `status`, `summary` y `syntheticData` (en formato CSV).

---

## 5. Dependencias Externas

- **Next.js**: Framework de React para construir la aplicación.
- **React**: Biblioteca para construir la interfaz de usuario.
- **Tailwind CSS**: Framework de CSS para el diseño y estilo.
- **Genkit**: Toolkit para desarrollar flujos de trabajo de IA.
- **`@genkit-ai/google-genai`**: Plugin para conectar Genkit con los modelos de Google AI (Gemini).
- **`shadcn/ui`**: Colección de componentes de UI reutilizables y accesibles.
- **`lucide-react`**: Biblioteca de iconos.
- **`recharts`**: Biblioteca para crear gráficos.
- **`react-hook-form` y `zod`**: Para la gestión y validación de formularios.

---

## 6. Instalación y Ejecución

Sigue estos pasos para configurar y ejecutar el proyecto en un entorno de desarrollo local:

1. **Clonar el repositorio** (si aplica) y navegar a la carpeta del proyecto.

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**:
   Crea un archivo `.env.local` en la raíz del proyecto y añade las claves de API necesarias, como la de Google AI.
   ```
   GEMINI_API_KEY=TU_API_KEY_AQUI
   ```

4. **Ejecutar la aplicación de desarrollo**:
   Esto iniciará el servidor de Next.js.
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:9002`.

5. **Ejecutar el servidor de Genkit** (en una terminal separada):
   Esto es necesario para que los flujos de IA funcionen localmente.
   ```bash
   npm run genkit:watch
   ```
   El inspector de Genkit estará disponible en `http://localhost:4000`.

---

## 7. Notas Adicionales

- **Estilo y Tema**: La apariencia de la aplicación se gestiona principalmente a través de variables CSS HSL en `src/app/globals.css`. Los componentes de `shadcn/ui` utilizan estas variables, permitiendo un cambio de tema consistente.
- **Componentes Reutilizables**: Se recomienda encarecidamente utilizar los componentes existentes en `src/components/ui` para mantener la consistencia visual y funcional.
- **Gestión de Estado**: El estado global es mínimo. La mayor parte del estado se gestiona localmente en los componentes con `useState` o en los formularios con `react-hook-form`.
- **Escalabilidad**: La arquitectura basada en componentes y flujos de IA modulares facilita la adición de nuevas funcionalidades. Para agregar una nueva herramienta, se debe crear una nueva vista, un nuevo flujo de IA y añadir la ruta de navegación en la barra lateral.
