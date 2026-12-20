export type MathExercise = {
  id: string;
  topic: string;
  prompt: { es: string; en: string };
  steps: { es: string[]; en: string[] };
  answer: { es: string; en: string };
};

const ex = (
  id: string, topic: string,
  promptEs: string, promptEn: string,
  stepsEs: string[], stepsEn: string[],
  answerEs: string, answerEn: string
): MathExercise => ({
  id, topic, prompt: { es: promptEs, en: promptEn },
  steps: { es: stepsEs, en: stepsEn },
  answer: { es: answerEs, en: answerEn }
});

export const mathPractice: Record<string, MathExercise[]> = {
  "math-arithmetic": [
    ex("arith-1","Operaciones","Calcula: 18 − 2(3 + 4) + 5² ÷ 5.","Calculate: 18 − 2(3 + 4) + 5² ÷ 5.",
      ["Paréntesis: 3 + 4 = 7.","Potencia: 5² = 25.","Multiplicación y división: 2 × 7 = 14 y 25 ÷ 5 = 5.","Suma y resta: 18 − 14 + 5 = 9."],
      ["Parentheses: 3 + 4 = 7.","Power: 5² = 25.","Multiplication and division: 2 × 7 = 14 and 25 ÷ 5 = 5.","Addition and subtraction: 18 − 14 + 5 = 9."],"9","9"),
    ex("arith-2","Fracciones","Resuelve 3/4 + 5/6 y simplifica.","Solve 3/4 + 5/6 and simplify.",
      ["El mínimo común múltiplo de 4 y 6 es 12.","Convierte: 3/4 = 9/12 y 5/6 = 10/12.","Suma: 9/12 + 10/12 = 19/12 = 1 7/12."],
      ["The least common multiple of 4 and 6 is 12.","Convert: 3/4 = 9/12 and 5/6 = 10/12.","Add: 9/12 + 10/12 = 19/12 = 1 7/12."],"19/12 = 1 7/12","19/12 = 1 7/12"),
    ex("arith-3","Porcentajes","Un artículo cuesta B/. 80 y tiene 15 % de descuento. ¿Cuál es el precio final?","An item costs $80 and has a 15% discount. What is the final price?",
      ["Calcula el descuento: 0.15 × 80 = 12.","Resta el descuento: 80 − 12 = 68.","También puedes multiplicar directamente por 0.85."],
      ["Calculate the discount: 0.15 × 80 = 12.","Subtract the discount: 80 − 12 = 68.","You can also multiply directly by 0.85."],"B/. 68.00","$68.00"),
    ex("arith-4","Notación científica","Expresa 0.0000725 en notación científica.","Write 0.0000725 in scientific notation.",
      ["Mueve la coma cinco posiciones a la derecha para obtener 7.25.","Como la cantidad original es menor que 1, el exponente es negativo.","La expresión es 7.25 × 10⁻⁵."],
      ["Move the decimal point five places to the right to obtain 7.25.","Because the original value is less than 1, the exponent is negative.","The result is 7.25 × 10⁻⁵."],"7.25 × 10⁻⁵","7.25 × 10⁻⁵")
  ],
  "math-prealgebra": [
    ex("pre-1","Expresiones","Evalúa 3x − 2y + 4 para x = 5 e y = 3.","Evaluate 3x − 2y + 4 for x = 5 and y = 3.",
      ["Sustituye: 3(5) − 2(3) + 4.","Multiplica: 15 − 6 + 4.","Opera de izquierda a derecha: 13."],
      ["Substitute: 3(5) − 2(3) + 4.","Multiply: 15 − 6 + 4.","Evaluate from left to right: 13."],"13","13"),
    ex("pre-2","Ecuaciones","Resuelve 4x − 7 = 21.","Solve 4x − 7 = 21.",
      ["Suma 7 en ambos lados: 4x = 28.","Divide ambos lados entre 4.","x = 7."],
      ["Add 7 to both sides: 4x = 28.","Divide both sides by 4.","x = 7."],"x = 7","x = 7"),
    ex("pre-3","Desigualdades","Resuelve −3x + 6 > 15.","Solve −3x + 6 > 15.",
      ["Resta 6: −3x > 9.","Divide entre −3. Al dividir por un número negativo, invierte el signo.","x < −3."],
      ["Subtract 6: −3x > 9.","Divide by −3. When dividing by a negative number, reverse the inequality sign.","x < −3."],"x < −3","x < −3"),
    ex("pre-4","Proporcionalidad","Si 5 cuadernos cuestan B/. 7.50, ¿cuánto cuestan 8 al mismo precio unitario?","If 5 notebooks cost $7.50, how much do 8 cost at the same unit price?",
      ["Precio unitario: 7.50 ÷ 5 = B/. 1.50.","Multiplica por 8: 1.50 × 8 = B/. 12.","La relación es directamente proporcional."],
      ["Unit price: 7.50 ÷ 5 = $1.50.","Multiply by 8: 1.50 × 8 = $12.","The relationship is directly proportional."],"B/. 12.00","$12.00")
  ],
  "math-algebra": [
    ex("alg-1","Polinomios","Simplifica (3x² − 2x + 5) + (x² + 6x − 8).","Simplify (3x² − 2x + 5) + (x² + 6x − 8).",
      ["Agrupa términos semejantes.","x²: 3x² + x² = 4x²; x: −2x + 6x = 4x.","Constantes: 5 − 8 = −3."],
      ["Group like terms.","x²: 3x² + x² = 4x²; x: −2x + 6x = 4x.","Constants: 5 − 8 = −3."],"4x² + 4x − 3","4x² + 4x − 3"),
    ex("alg-2","Factorización","Factoriza x² − 5x + 6.","Factor x² − 5x + 6.",
      ["Busca dos números cuyo producto sea 6 y cuya suma sea −5.","Los números son −2 y −3.","Se obtiene (x − 2)(x − 3)."],
      ["Find two numbers whose product is 6 and whose sum is −5.","The numbers are −2 and −3.","The factorization is (x − 2)(x − 3)."],"(x − 2)(x − 3)","(x − 2)(x − 3)"),
    ex("alg-3","Sistemas","Resuelve: 2x + y = 7; x − y = 2.","Solve: 2x + y = 7; x − y = 2.",
      ["Suma las ecuaciones para eliminar y: 3x = 9.","Despeja x = 3.","Sustituye en x − y = 2: 3 − y = 2, por tanto y = 1."],
      ["Add the equations to eliminate y: 3x = 9.","Solve for x = 3.","Substitute into x − y = 2: 3 − y = 2, so y = 1."],"x = 3, y = 1","x = 3, y = 1"),
    ex("alg-4","Cuadráticas","Resuelve x² − 4x − 5 = 0 por factorización.","Solve x² − 4x − 5 = 0 by factoring.",
      ["Busca dos números con producto −5 y suma −4: −5 y 1.","Factoriza: (x − 5)(x + 1) = 0.","Iguala cada factor a cero: x = 5 o x = −1."],
      ["Find two numbers with product −5 and sum −4: −5 and 1.","Factor: (x − 5)(x + 1) = 0.","Set each factor to zero: x = 5 or x = −1."],"x = 5 o x = −1","x = 5 or x = −1")
  ],
  "math-geometry": [
    ex("geo-1","Ángulos","Dos ángulos de un triángulo miden 48° y 67°. Calcula el tercero.","Two angles of a triangle measure 48° and 67°. Find the third.",
      ["La suma interior de un triángulo es 180°.","Suma los conocidos: 48° + 67° = 115°.","Resta: 180° − 115° = 65°."],
      ["The interior angles of a triangle add up to 180°.","Add the known angles: 48° + 67° = 115°.","Subtract: 180° − 115° = 65°."],"65°","65°"),
    ex("geo-2","Pitágoras","Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. Halla la hipotenusa.","A right triangle has legs of 6 cm and 8 cm. Find the hypotenuse.",
      ["Aplica c² = a² + b².","c² = 6² + 8² = 36 + 64 = 100.","Extrae la raíz positiva: c = 10 cm."],
      ["Apply c² = a² + b².","c² = 6² + 8² = 36 + 64 = 100.","Take the positive square root: c = 10 cm."],"10 cm","10 cm"),
    ex("geo-3","Áreas","Calcula el área de un círculo de radio 3 cm. Usa π ≈ 3.1416.","Find the area of a circle with radius 3 cm. Use π ≈ 3.1416.",
      ["Usa A = πr².","Sustituye: A = 3.1416 × 3².","A = 3.1416 × 9 = 28.2744 cm²."],
      ["Use A = πr².","Substitute: A = 3.1416 × 3².","A = 3.1416 × 9 = 28.2744 cm²."],"28.2744 cm²","28.2744 cm²"),
    ex("geo-4","Volumen","Un prisma rectangular mide 4 cm × 3 cm × 10 cm. Calcula su volumen.","A rectangular prism measures 4 cm × 3 cm × 10 cm. Find its volume.",
      ["Usa V = largo × ancho × altura.","Sustituye: V = 4 × 3 × 10.","V = 120 cm³."],
      ["Use V = length × width × height.","Substitute: V = 4 × 3 × 10.","V = 120 cm³."],"120 cm³","120 cm³")
  ],
  "math-trigonometry": [
    ex("trig-1","Razones trigonométricas","En un triángulo rectángulo, respecto a θ, el cateto opuesto mide 3 y la hipotenusa 5. Calcula sen θ.","In a right triangle, relative to θ, the opposite side is 3 and the hypotenuse is 5. Find sin θ.",
      ["Recuerda sen θ = cateto opuesto / hipotenusa.","Sustituye: sen θ = 3/5.","El resultado decimal es 0.6."],
      ["Recall sin θ = opposite / hypotenuse.","Substitute: sin θ = 3/5.","The decimal result is 0.6."],"sen θ = 0.6","sin θ = 0.6"),
    ex("trig-2","Radianes","Convierte 150° a radianes.","Convert 150° to radians.",
      ["Multiplica los grados por π/180°.","150 × π/180 = 150π/180.","Simplifica dividiendo entre 30: 5π/6."],
      ["Multiply degrees by π/180°.","150 × π/180 = 150π/180.","Simplify by dividing by 30: 5π/6."],"5π/6 rad","5π/6 rad"),
    ex("trig-3","Identidades","Si sen θ = 3/5 y θ está en el primer cuadrante, calcula cos θ.","If sin θ = 3/5 and θ is in the first quadrant, find cos θ.",
      ["Usa sen²θ + cos²θ = 1.","cos²θ = 1 − 9/25 = 16/25.","En el primer cuadrante el coseno es positivo: cos θ = 4/5."],
      ["Use sin²θ + cos²θ = 1.","cos²θ = 1 − 9/25 = 16/25.","Cosine is positive in the first quadrant: cos θ = 4/5."],"cos θ = 4/5","cos θ = 4/5"),
    ex("trig-4","Ley de cosenos","Dos lados miden 5 y 7 y el ángulo comprendido es 60°. Calcula el tercer lado.","Two sides measure 5 and 7, and the included angle is 60°. Find the third side.",
      ["Usa c² = a² + b² − 2ab cos C.","c² = 25 + 49 − 70(0.5) = 39.","c = √39 ≈ 6.245."],
      ["Use c² = a² + b² − 2ab cos C.","c² = 25 + 49 − 70(0.5) = 39.","c = √39 ≈ 6.245."],"√39 ≈ 6.245","√39 ≈ 6.245")
  ],
  "math-functions": [
    ex("func-1","Dominio","Determina el dominio de f(x) = √(x − 4).","Find the domain of f(x) = √(x − 4).",
      ["El radicando de una raíz cuadrada real debe ser mayor o igual que cero.","x − 4 ≥ 0.","Despeja: x ≥ 4. El dominio es [4, ∞)."],
      ["The radicand of a real square root must be greater than or equal to zero.","x − 4 ≥ 0.","Solve: x ≥ 4. The domain is [4, ∞)."],"[4, ∞)","[4, ∞)"),
    ex("func-2","Funciones lineales","Encuentra la recta que pasa por (2, 5) y (4, 9).","Find the line through (2, 5) and (4, 9).",
      ["Pendiente: m = (9 − 5)/(4 − 2) = 2.","Usa y = mx + b y el punto (2,5): 5 = 2(2) + b.","b = 1; la recta es y = 2x + 1."],
      ["Slope: m = (9 − 5)/(4 − 2) = 2.","Use y = mx + b and point (2,5): 5 = 2(2) + b.","b = 1; the line is y = 2x + 1."],"y = 2x + 1","y = 2x + 1"),
    ex("func-3","Exponenciales","Una población inicial de 500 aumenta 8 % por periodo. ¿Cuánto habrá tras 2 periodos?","An initial population of 500 grows by 8% per period. How much will there be after 2 periods?",
      ["Modelo: P(t) = P₀(1 + r)^t.","Sustituye: P(2) = 500(1.08)².","P(2) = 500 × 1.1664 = 583.2; aproximadamente 583 unidades."],
      ["Model: P(t) = P₀(1 + r)^t.","Substitute: P(2) = 500(1.08)².","P(2) = 500 × 1.1664 = 583.2; approximately 583 units."],"583.2 ≈ 583 unidades","583.2 ≈ 583 units"),
    ex("func-4","Logaritmos","Resuelve log₂(x) = 5.","Solve log₂(x) = 5.",
      ["Pasa a forma exponencial: 2⁵ = x.","Calcula 2⁵ = 32.","La solución cumple x > 0: x = 32."],
      ["Convert to exponential form: 2⁵ = x.","Calculate 2⁵ = 32.","The solution satisfies x > 0: x = 32."],"x = 32","x = 32")
  ],
  "math-calculus": [
    ex("calc-1","Límites","Calcula lim(x→2) (x² − 4)/(x − 2).","Evaluate lim(x→2) (x² − 4)/(x − 2).",
      ["La sustitución directa produce 0/0; factoriza el numerador.","x² − 4 = (x − 2)(x + 2).","Para x ≠ 2 se simplifica a x + 2. El límite es 4."],
      ["Direct substitution gives 0/0; factor the numerator.","x² − 4 = (x − 2)(x + 2).","For x ≠ 2, simplify to x + 2. The limit is 4."],"4","4"),
    ex("calc-2","Derivadas","Deriva f(x) = 3x⁴ − 2x² + 7x − 1.","Differentiate f(x) = 3x⁴ − 2x² + 7x − 1.",
      ["Aplica la regla de la potencia: d(xⁿ)/dx = nxⁿ⁻¹.","Deriva término a término: 12x³ − 4x + 7.","La constante −1 deriva a cero."],
      ["Apply the power rule: d(xⁿ)/dx = nxⁿ⁻¹.","Differentiate term by term: 12x³ − 4x + 7.","The constant −1 differentiates to zero."],"f′(x) = 12x³ − 4x + 7","f′(x) = 12x³ − 4x + 7"),
    ex("calc-3","Optimización","Un rectángulo tiene perímetro 20 m. ¿Qué dimensiones maximizan el área?","A rectangle has a perimeter of 20 m. Which dimensions maximize its area?",
      ["2x + 2y = 20, por tanto y = 10 − x.","A(x) = x(10 − x) = 10x − x².","A′(x) = 10 − 2x = 0 da x = 5; entonces y = 5. A″(x) = −2 confirma máximo."],
      ["2x + 2y = 20, so y = 10 − x.","A(x) = x(10 − x) = 10x − x².","A′(x) = 10 − 2x = 0 gives x = 5; then y = 5. A″(x) = −2 confirms a maximum."],"5 m × 5 m; área máxima 25 m²","5 m × 5 m; maximum area 25 m²"),
    ex("calc-4","Integrales","Calcula ∫(6x² − 4x + 3) dx.","Evaluate ∫(6x² − 4x + 3) dx.",
      ["Integra cada término aumentando el exponente en uno y dividiendo por el nuevo exponente.","∫6x² dx = 2x³; ∫−4x dx = −2x²; ∫3 dx = 3x.","Añade la constante de integración C."],
      ["Integrate each term by increasing its exponent by one and dividing by the new exponent.","∫6x² dx = 2x³; ∫−4x dx = −2x²; ∫3 dx = 3x.","Add the integration constant C."],"2x³ − 2x² + 3x + C","2x³ − 2x² + 3x + C")
  ],
  "math-statistics": [
    ex("stat-1","Medidas centrales","Calcula media, mediana y moda de 2, 3, 3, 7, 10.","Find the mean, median and mode of 2, 3, 3, 7, 10.",
      ["Media: (2 + 3 + 3 + 7 + 10)/5 = 25/5 = 5.","Mediana: el valor central de los datos ordenados es 3.","Moda: el valor que más se repite es 3."],
      ["Mean: (2 + 3 + 3 + 7 + 10)/5 = 25/5 = 5.","Median: the middle value in the ordered data is 3.","Mode: the most frequent value is 3."],"Media 5; mediana 3; moda 3","Mean 5; median 3; mode 3"),
    ex("stat-2","Varianza poblacional","Calcula la varianza poblacional de 2, 4, 6.","Find the population variance of 2, 4, 6.",
      ["Media μ = (2 + 4 + 6)/3 = 4.","Desviaciones al cuadrado: (−2)², 0², 2² = 4, 0, 4.","Divide la suma entre N = 3: σ² = 8/3 ≈ 2.667."],
      ["Mean μ = (2 + 4 + 6)/3 = 4.","Squared deviations: (−2)², 0², 2² = 4, 0, 4.","Divide the sum by N = 3: σ² = 8/3 ≈ 2.667."],"σ² = 8/3 ≈ 2.667","σ² = 8/3 ≈ 2.667"),
    ex("stat-3","Probabilidad","Se lanza un dado justo. ¿Cuál es la probabilidad de obtener un número par?","A fair die is rolled. What is the probability of an even number?",
      ["Espacio muestral: {1,2,3,4,5,6}, con 6 resultados.","Casos favorables: {2,4,6}, con 3 resultados.","P = 3/6 = 1/2 = 50 %."],
      ["Sample space: {1,2,3,4,5,6}, with 6 outcomes.","Favorable outcomes: {2,4,6}, with 3 outcomes.","P = 3/6 = 1/2 = 50%."],"1/2 = 50 %","1/2 = 50%"),
    ex("stat-4","Distribución normal","En una distribución normal con μ = 100 y σ = 15, estima el intervalo de una desviación estándar alrededor de la media.","For a normal distribution with μ = 100 and σ = 15, estimate the interval within one standard deviation of the mean.",
      ["El intervalo de una desviación estándar es μ ± σ.","Sustituye: 100 ± 15.","El intervalo es [85, 115]. Aproximadamente 68 % de los datos cae ahí si la distribución es normal."],
      ["The one-standard-deviation interval is μ ± σ.","Substitute: 100 ± 15.","The interval is [85, 115]. About 68% of values fall there for a normal distribution."],"[85, 115]","[85, 115]")
  ],
  "math-linear-algebra": [
    ex("lin-1","Vectores","Dados u = (2, −1) y v = (3, 4), calcula u + v y u · v.","Given u = (2, −1) and v = (3, 4), calculate u + v and u · v.",
      ["Suma por componentes: (2 + 3, −1 + 4) = (5, 3).","Producto punto: 2(3) + (−1)(4).","El producto punto es 6 − 4 = 2."],
      ["Add components: (2 + 3, −1 + 4) = (5, 3).","Dot product: 2(3) + (−1)(4).","The dot product is 6 − 4 = 2."],"u + v = (5, 3); u · v = 2","u + v = (5, 3); u · v = 2"),
    ex("lin-2","Matrices","Suma A = [[1,2],[3,4]] y B = [[2,0],[−1,5]].","Add A = [[1,2],[3,4]] and B = [[2,0],[−1,5]].",
      ["Suma los elementos en la misma posición.","Fila 1: (1+2, 2+0) = (3,2).","Fila 2: (3−1, 4+5) = (2,9)."],
      ["Add entries in matching positions.","Row 1: (1+2, 2+0) = (3,2).","Row 2: (3−1, 4+5) = (2,9)."],"[[3, 2], [2, 9]]","[[3, 2], [2, 9]]"),
    ex("lin-3","Determinantes","Calcula det([[4, 2], [3, 5]]).","Find det([[4, 2], [3, 5]]).",
      ["Para una matriz 2×2, det = ad − bc.","Sustituye: 4(5) − 2(3).","20 − 6 = 14."],
      ["For a 2×2 matrix, det = ad − bc.","Substitute: 4(5) − 2(3).","20 − 6 = 14."],"14","14"),
    ex("lin-4","Eliminación de Gauss","Resuelve x + y = 5 y 2x − y = 1.","Solve x + y = 5 and 2x − y = 1.",
      ["Suma ambas ecuaciones: 3x = 6.","Despeja x = 2.","Sustituye en x + y = 5: y = 3."],
      ["Add both equations: 3x = 6.","Solve x = 2.","Substitute into x + y = 5: y = 3."],"x = 2, y = 3","x = 2, y = 3")
  ],
  "math-differential-equations": [
    ex("ode-1","Orden y solución","Verifica si y = 3e^(2x) satisface y′ = 2y.","Check whether y = 3e^(2x) satisfies y′ = 2y.",
      ["Deriva: y′ = 6e^(2x).","Calcula 2y = 2(3e^(2x)) = 6e^(2x).","Ambos lados coinciden; sí es solución."],
      ["Differentiate: y′ = 6e^(2x).","Compute 2y = 2(3e^(2x)) = 6e^(2x).","Both sides match; it is a solution."],"Sí, satisface la EDO.","Yes, it satisfies the ODE."),
    ex("ode-2","Variables separables","Resuelve dy/dx = 3x² con y(0) = 2.","Solve dy/dx = 3x² with y(0) = 2.",
      ["Separa e integra: dy = 3x² dx.","Integra: y = x³ + C.","Usa y(0)=2: C=2. Entonces y=x³+2."],
      ["Separate and integrate: dy = 3x² dx.","Integrate: y = x³ + C.","Use y(0)=2: C=2. Thus y=x³+2."],"y = x³ + 2","y = x³ + 2"),
    ex("ode-3","Ecuación lineal","Resuelve y′ + 2y = 0.","Solve y′ + 2y = 0.",
      ["Es separable: dy/dx = −2y.","Separa: dy/y = −2 dx.","Integra: ln|y| = −2x + C; por tanto y = Ce^(−2x)."],
      ["It is separable: dy/dx = −2y.","Separate: dy/y = −2 dx.","Integrate: ln|y| = −2x + C; therefore y = Ce^(−2x)."],"y = Ce^(−2x)","y = Ce^(−2x)"),
    ex("ode-4","Aplicación en circuitos","Un circuito RC descarga desde V₀ = 10 V con τ = RC = 2 s. Calcula V(2).","An RC circuit discharges from V₀ = 10 V with τ = RC = 2 s. Find V(2).",
      ["Modelo de descarga: V(t) = V₀e^(−t/τ).","Sustituye t=2 y τ=2: V(2)=10e^(−1).","e^(−1)≈0.3679; V(2)≈3.679 V."],
      ["Discharge model: V(t) = V₀e^(−t/τ).","Substitute t=2 and τ=2: V(2)=10e^(−1).","e^(−1)≈0.3679; V(2)≈3.679 V."],"3.679 V aproximadamente","Approximately 3.679 V")
  ],
  "math-numerical-methods": [
    ex("num-1","Error numérico","Un valor exacto es 50 y una aproximación es 49.2. Calcula el error absoluto y relativo porcentual.","The exact value is 50 and an approximation is 49.2. Find the absolute error and percentage relative error.",
      ["Error absoluto: |50 − 49.2| = 0.8.","Error relativo: 0.8/|50| = 0.016.","Porcentaje relativo: 0.016 × 100 = 1.6 %."],
      ["Absolute error: |50 − 49.2| = 0.8.","Relative error: 0.8/|50| = 0.016.","Percentage relative error: 0.016 × 100 = 1.6%."],"Error absoluto = 0.8; error relativo = 1.6 %","Absolute error = 0.8; relative error = 1.6%"),
    ex("num-2","Bisección y Newton-Raphson","Para f(x)=x²−2, realiza una iteración de Newton desde x₀=1.5.","For f(x)=x²−2, perform one Newton iteration from x₀=1.5.",
      ["f′(x)=2x.","Newton: x₁=x₀−f(x₀)/f′(x₀).","x₁=1.5−(2.25−2)/3=1.4166667."],
      ["f′(x)=2x.","Newton: x₁=x₀−f(x₀)/f′(x₀).","x₁=1.5−(2.25−2)/3=1.4166667."],"x₁ ≈ 1.4166667","x₁ ≈ 1.4166667"),
    ex("num-3","Jacobi","Resuelve una iteración de Jacobi desde (0,0): 4x+y=9; x+3y=7.","Perform one Jacobi iteration from (0,0): 4x+y=9; x+3y=7.",
      ["Despeja: x=(9−y)/4; y=(7−x)/3.","Con el vector anterior (0,0): x₁=9/4=2.25.","Jacobi usa valores anteriores para ambas ecuaciones: y₁=7/3≈2.3333."],
      ["Rearrange: x=(9−y)/4; y=(7−x)/3.","Using the previous vector (0,0): x₁=9/4=2.25.","Jacobi uses old values in both equations: y₁=7/3≈2.3333."],
      "(x₁,y₁) ≈ (2.25, 2.3333)","(x₁,y₁) ≈ (2.25, 2.3333)"),
    ex("num-4","Interpolación de Lagrange","Interpola linealmente los puntos (1,2) y (3,6). Estima y cuando x=2.","Linearly interpolate points (1,2) and (3,6). Estimate y when x=2.",
      ["La pendiente entre los puntos es (6−2)/(3−1)=2.","La recta que pasa por (1,2) es y−2=2(x−1).","Para x=2: y=2+2=4."],
      ["The slope between the points is (6−2)/(3−1)=2.","The line through (1,2) is y−2=2(x−1).","At x=2: y=2+2=4."],"y(2)=4","y(2)=4"),
    ex("num-5","Euler mejorado (Heun)","Usa Heun con y′=x+y, y(0)=1 y h=0.1 para aproximar y(0.1).","Use Heun's method with y′=x+y, y(0)=1 and h=0.1 to approximate y(0.1).",
      ["Pendiente inicial: k₁=f(0,1)=1.","Predicción: y*=1+0.1(1)=1.1; pendiente final k₂=f(0.1,1.1)=1.2.","Promedia: y₁=1+(0.1/2)(1+1.2)=1.11."],
      ["Initial slope: k₁=f(0,1)=1.","Predict: y*=1+0.1(1)=1.1; final slope k₂=f(0.1,1.1)=1.2.","Average: y₁=1+(0.1/2)(1+1.2)=1.11."],"y(0.1) ≈ 1.11","y(0.1) ≈ 1.11"),
    ex("num-6","Integración numérica","Aproxima ∫₀² x² dx con la regla del trapecio compuesto usando n=2 subintervalos.","Approximate ∫₀² x² dx with the composite trapezoidal rule using n=2 subintervals.",
      ["h=(2−0)/2=1; puntos: x₀=0, x₁=1, x₂=2.","f(0)=0, f(1)=1, f(2)=4.","T=(h/2)[f₀+2f₁+f₂]=(1/2)(0+2+4)=3."],
      ["h=(2−0)/2=1; points: x₀=0, x₁=1, x₂=2.","f(0)=0, f(1)=1, f(2)=4.","T=(h/2)[f₀+2f₁+f₂]=(1/2)(0+2+4)=3."],"Aproximación = 3 (valor exacto = 8/3)","Approximation = 3 (exact value = 8/3)")
    ex("num-7","Gauss-Seidel","Aplica una iteración de Gauss-Seidel desde (0,0): 4x+y=9; x+3y=7.","Perform one Gauss-Seidel iteration from (0,0): 4x+y=9; x+3y=7.",
      ["Despeja: x=(9−y)/4 y luego y=(7−x)/3.","Primero calcula x₁=(9−0)/4=2.25.","Usa inmediatamente el nuevo valor: y₁=(7−2.25)/3=1.5833."],
      ["Rearrange: x=(9−y)/4, then y=(7−x)/3.","First calculate x₁=(9−0)/4=2.25.","Immediately use the new value: y₁=(7−2.25)/3=1.5833."],"x₁=2.25; y₁≈1.5833","x₁=2.25; y₁≈1.5833"),
    ex("num-8","Gauss-Jordan","Resuelve el sistema x+y=5; 2x−y=1 mediante eliminación.","Solve x+y=5; 2x−y=1 using elimination.",
      ["Matriz aumentada: [[1,1|5],[2,−1|1]].","R₂ ← R₂ − 2R₁: [[1,1|5],[0,−3|−9]].","Divide R₂ entre −3: y=3. Sustituye en R₁: x=2."],
      ["Augmented matrix: [[1,1|5],[2,−1|1]].","R₂ ← R₂ − 2R₁: [[1,1|5],[0,−3|−9]].","Divide R₂ by −3: y=3. Substitute into R₁: x=2."],"x=2; y=3","x=2; y=3"),
    ex("num-9","Interpolación de Lagrange","Usa los puntos (0,1), (1,3) y (2,2) para estimar f(1.5).","Use points (0,1), (1,3) and (2,2) to estimate f(1.5).",
      ["Polinomio de Lagrange: P(x)=Σ yᵢLᵢ(x).","L₀(1.5)=−0.125; L₁(1.5)=0.75; L₂(1.5)=0.375.","P(1.5)=1(−0.125)+3(0.75)+2(0.375)=2.875."],
      ["Lagrange polynomial: P(x)=Σ yᵢLᵢ(x).","L₀(1.5)=−0.125; L₁(1.5)=0.75; L₂(1.5)=0.375.","P(1.5)=1(−0.125)+3(0.75)+2(0.375)=2.875."],"P(1.5)=2.875","P(1.5)=2.875"),
    ex("num-10","Regresión lineal","Para los puntos (1,2), (2,3), (3,5), calcula la recta de mínimos cuadrados.","For points (1,2), (2,3), (3,5), find the least-squares line.",
      ["x̄=2 e ȳ=10/3.","Pendiente m=Σ(x−x̄)(y−ȳ)/Σ(x−x̄)² = 3/2.","Intercepto b=ȳ−m x̄=1/3. La recta es y=1.5x+0.3333."],
      ["x̄=2 and ȳ=10/3.","Slope m=Σ(x−x̄)(y−ȳ)/Σ(x−x̄)² = 3/2.","Intercept b=ȳ−m x̄=1/3. The line is y=1.5x+0.3333."],"y=1.5x+1/3","y=1.5x+1/3"),
    ex("num-11","Simpson 1/3","Aproxima ∫₀² x² dx con Simpson 1/3 usando n=2.","Approximate ∫₀² x² dx with Simpson's 1/3 rule using n=2.",
      ["h=(2−0)/2=1; f₀=0, f₁=1, f₂=4.","S=(h/3)[f₀+4f₁+f₂].","S=(1/3)(0+4+4)=8/3. Para esta función cuadrática, el resultado es exacto."],
      ["h=(2−0)/2=1; f₀=0, f₁=1, f₂=4.","S=(h/3)[f₀+4f₁+f₂].","S=(1/3)(0+4+4)=8/3. For this quadratic function, the result is exact."],"8/3 ≈ 2.6667","8/3 ≈ 2.6667"),
  ]
};
