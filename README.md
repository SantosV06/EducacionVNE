# VNE Educación

Plataforma educativa gratuita de Fundación Venezuela Nueva Esperanza.

## Estado

Catálogo público bilingüe ES/EN con cursos iniciales de inglés y español y una ruta completa de Matemáticas. Electricidad y Electrónica permanecen como siguientes etapas.

## Desarrollo

- Node.js 20+
- React + TypeScript
- Vite

```bash
npm install
npm run dev
npm run build
```

## Despliegue en Vercel

Importar `SantosV06/EducacionVNE`, utilizar el preset Vite, comando `npm run build` y directorio de salida `dist`. No se requieren variables de entorno para la primera versión.

## Alcance inicial

- Acceso público sin registro para consultar lecciones y practicar.
- Selector de interfaz Español / English.
- Cursos iniciales English A1 y Español A1.\n- Matemáticas: 12 programas, 53 lecciones y 65 ejercicios guiados con soluciones paso a paso, en español e inglés.
- Progreso demostrativo local en el navegador; todavía no equivale a progreso sincronizado en una cuenta.
- Sin certificados ni pagos.


## Matemáticas

La ruta de Matemáticas incluye 12 programas y 53 lecciones: aritmética, preálgebra, álgebra, geometría, trigonometría, funciones y precálculo, cálculo diferencial e integral, estadística y probabilidad, álgebra lineal, ecuaciones diferenciales y métodos numéricos.

Cada programa incorpora una práctica guiada con ejercicios y procedimientos desplegables. En total hay 65 problemas resueltos y disponibles en español e inglés. El bloque de métodos numéricos incluye práctica de:

- Error absoluto, relativo y porcentual.
- Bisección y Newton-Raphson.
- Jacobi, Gauss-Seidel y Gauss-Jordan.
- Interpolación de Lagrange, interpolación y extrapolación lineal.
- Regresión lineal, cuadrática y exponencial.
- Euler mejorado (Heun).
- Integración por trapecios y Simpson 1/3.

El progreso se conserva localmente en el navegador del dispositivo. No hay cuentas, sincronización en la nube, pagos ni certificados en esta etapa.


### Matemáticas avanzadas para ingeniería

El programa universitario avanzado incorpora números complejos y forma polar, funciones de varias variables, derivadas parciales, gradiente, integrales dobles, transformada de Laplace, EDO lineales de segundo orden, valores y vectores propios, series de Fourier y Runge-Kutta de cuarto orden.

Cada tema incluye explicación bilingüe, comprobación de aprendizaje y práctica resuelta. La evaluación acumulativa selecciona diez preguntas aleatorias del banco de Matemáticas, corrige cada respuesta y presenta una puntuación final. Los resultados son locales y no se sincronizan entre dispositivos.
