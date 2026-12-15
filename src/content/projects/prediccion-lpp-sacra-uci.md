---
title: 'Predicción de lesión por presión sacra en adultos mayores de UCI'
description: 'Proyecto de título: modelos de machine learning sobre MIMIC-IV v3.1 que anticipan lesiones por presión sacra con datos de las primeras 48 horas, explicados con SHAP y un LLM local.'
publishDate: '2026-12-05'
isFeatured: true
seo:
  title: 'Predicción de LPP sacra en UCI con MIMIC-IV'
  description: 'Proyecto de título de José Basualto: predicción de lesión por presión sacra en adultos mayores de UCI con MIMIC-IV v3.1, SHAP y un LLM local.'
---

**Repositorio:** [Proyecto_Tesis_LPP](https://github.com/Josebasualto06/Proyecto_Tesis_LPP)

## El problema

Las lesiones por presión en la zona sacra son una complicación frecuente y evitable en pacientes críticos. En la práctica, el riesgo se estima con la escala de Braden. Este proyecto evalúa si un modelo entrenado con los datos registrados durante las **primeras 48 horas** en UCI puede ordenar mejor a los pacientes según su riesgo.

## Datos y cohorte

- Base de datos clínica **MIMIC-IV v3.1**, cargada y procesada en **DuckDB** con SQL y Python.
- Cohorte: admisiones de personas de 60 años o más, con al menos 24 horas de hospitalización y una estancia en UCI: **28.902 admisiones** de **23.640 pacientes**, de las cuales 1.033 presentaron la lesión (alrededor de 3,6 %).
- **231 variables de entrada** (signos vitales, exámenes, escala de Braden, comorbilidades con el índice de Charlson, entre otras).
- Partición 70 / 15 / 15 agrupada por paciente, para que ninguna persona aparezca en entrenamiento y prueba a la vez.

## Modelos y resultados

Se compararon **regresión logística**, **bosque aleatorio** y **XGBoost**. En el conjunto de prueba:

| Modelo | AUROC |
| --- | --- |
| Regresión logística | 0,863 |
| Bosque aleatorio | 0,856 |
| XGBoost | 0,853 |
| Escala de Braden sola (referencia) | 0,796 |

La evaluación incluyó validación cruzada repetida 5 × 5, la prueba t con corrección de Nadeau y Bengio, la prueba de Friedman con comparaciones post hoc, calibración de los puntajes y análisis de utilidad clínica con una carga fija de alertas.

## Explicación con SHAP y un modelo de lenguaje local

Cada predicción se explica con **valores SHAP**. Una capa adicional envía la predicción y sus factores principales a un modelo de lenguaje que corre localmente (**Gemma 3 4B en Ollama**) y lo transforma en un reporte en lenguaje natural. Un **verificador automático** revisa que el texto no invierta el efecto de ningún factor, y la capa se evaluó con distintas temperaturas y semillas sobre una muestra de 200 admisiones.

## Reproducibilidad y ética de datos

- Cada una de las 1.850 cifras del informe quedó registrada con el archivo del que sale, y un script comprueba que el informe y los resultados coincidan.
- El repositorio publica el código y los resultados agregados, **sin datos de pacientes**, tal como exige el acuerdo de uso de datos de PhysioNet.

**Tecnologías:** Python, SQL, DuckDB, Pandas, Scikit-learn, XGBoost, SHAP, SciPy, Matplotlib, Ollama, LaTeX.
