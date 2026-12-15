---
title: 'Programación de cirugías electivas con búsqueda tabú y D-MAB'
description: 'Búsqueda tabú con selección adaptativa de movimientos (D-MAB) para programar cirugías electivas en dos etapas, evaluada con protocolos pre-registrados.'
publishDate: '2026-10-01'
isFeatured: true
order: 4.5
seo:
  title: 'Programación de cirugías con búsqueda tabú y D-MAB'
  description: 'Proyecto OII464 (PUCV) de José Basualto: búsqueda tabú con D-MAB para programar cirugías electivas en dos etapas, con protocolos pre-registrados.'
---

**Repositorio:** [Cirugias-Tabu-DMAB-Jose.](https://github.com/Josebasualto06/Cirugias-Tabu-DMAB-Jose.)

Proyecto de la asignatura **OII464: Desarrollo de Diseños Híbridos para Optimización** (PUCV, 2026), desarrollado en equipo con Cristopher Dauros y Carlos Ruz.

## El problema

Programar cirugías electivas en **dos etapas**: anestesia y cirugía. Cada solución define el orden de los pacientes y la sala de cada etapa. Un planificador asigna personal elegible y respeta las precedencias, la disponibilidad de salas y personal, los tiempos de preparación y limpieza, y una **espera máxima** entre el fin de la anestesia y el inicio de la cirugía.

El objetivo combina el makespan (término de la última operación, limpieza incluida), la espera total y la espera máxima:

`f = Cmax + 1e-6 × suma de inicios + 0,5 × espera total + 1,4 × espera máxima`

Los tiempos están en minutos. Makespan y espera también se reportan por separado.

## La solución

Una **búsqueda tabú** en la que el aprendizaje actúa al elegir el movimiento con que se genera cada vecino. **D-MAB** elige entre cinco movimientos: intercambio, inserción, cambio de sala de anestesia, cambio de sala de cirugía y cambio de ambas salas. **UCB1** equilibra la recompensa observada con la exploración, y **Page–Hinkley** reinicia las estimaciones cuando la recompensa cae. No requiere entrenamiento previo: aprende de los candidatos que evalúa en cada corrida.

La versión final es una **cartera fija con respaldo**:

1. Se construyen treinta soluciones iniciales: FIFO, SPT, LPT y veintisiete aleatorias.
2. Se ejecuta la búsqueda tabú con selección uniforme durante **3.030 evaluaciones**.
3. Se ejecuta otra búsqueda tabú con D-MAB durante otras **3.030 evaluaciones**, con la misma semilla inicial y memoria independiente.
4. Se entrega la solución factible de menor objetivo entre ambas.

## Resultados

- En las **12 instancias oficiales**, la cartera supera por **5,89 %** a la mejor regla constructiva (FIFO, SPT o LPT). Dos búsquedas tabú independientes logran 5,90 %, así que esa ventaja no se atribuye al aprendizaje.
- En una **confirmación pre-registrada** con semillas nuevas, **UCB1 mejora a la búsqueda tabú uniforme**: −2,749 unidades de *f*, IC 95 % [−4,069; −1,453] (un valor negativo favorece a UCB1). Equivale a una mejora de 0,92 % en el objetivo, a cambio de 9,8 % más de tiempo.
- **D-MAB completo no mostró una mejora significativa** frente a la búsqueda tabú uniforme: −0,793, IC 95 % [−1,850; +0,279], un intervalo que incluye el cero.

Ese último resultado también es un aporte. Los controles separaron la selección adaptativa del presupuesto, de la repetición de la búsqueda y del reinicio, y los protocolos fijados antes de ejecutar los experimentos impidieron declarar un efecto que los datos no respaldaban.

## Rigor y reproducibilidad

- Catálogo de congestión de **48 instancias**, con **960 pares por estudio**.
- **Protocolos pre-registrados** para las Entregas 2 y 3, con registro de desviaciones.
- **Pruebas automáticas** con pytest sobre restricciones, reproducibilidad y consistencia de las búsquedas.
- **Verificadores de cifras**: scripts que recalculan cada valor citado en el informe a partir de los resultados archivados y comprueban que el texto lo contenga.
- Los datos son sintéticos: las 48 instancias derivan de 12 bases y no representan otros hospitales, por lo que las conclusiones valen para este catálogo.

## Tecnologías

Python, NumPy, SciPy, Matplotlib, PyYAML, pytest, LaTeX.
