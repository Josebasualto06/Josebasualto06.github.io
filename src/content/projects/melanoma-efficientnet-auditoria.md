---
title: 'Clasificación de melanoma con EfficientNet-B0 y la auditoría de un atajo'
description: 'Proyecto educativo: clasificador de melanoma con F1 = 0,9988 en Kaggle y la auditoría que reveló que el modelo detectaba compresión JPEG en vez de la lesión. Incluye una demo interactiva en el navegador.'
publishDate: '2025-10-24'
isFeatured: true
seo:
  title: 'Melanoma con EfficientNet-B0: auditoría de shortcut learning'
  description: 'Proyecto educativo de José Basualto (PUCV): EfficientNet-B0 para melanoma, y la fuga de datos y el atajo JPEG que encontró al auditar el modelo.'
---

**Repositorio:** [melanoma-efficientnet](https://github.com/Josebasualto06/melanoma-efficientnet) · **Demo interactiva:** [probar en el navegador](/melanoma-efficientnet/)

Proyecto educativo del **Desafío Kaggle del Laboratorio 1** del curso **ICD4160/ICI5142: Optimización 2 / Investigación de Operaciones Avanzada** (PUCV, segundo semestre de 2025), desarrollado de forma individual.

## El problema

Clasificar imágenes dermatoscópicas de lesiones de piel en **melanoma** o **no melanoma**, con el F1 como métrica de la competencia. El dataset tenía 7.288 imágenes de entrenamiento, 2.080 de validación y 1.042 de test, balanceadas 50/50.

## La solución

Un **EfficientNet-B0** preentrenado en ImageNet, ajustado con *transfer learning* en PyTorch:

- Cabeza `Linear(1280, 1)` con `BCEWithLogitsLoss`.
- **AdamW** (tasa de aprendizaje 1e-3, *weight decay* 1e-4) con **CosineAnnealingLR**.
- *Early stopping* sobre el F1 de validación, con paciencia de 5 épocas.
- Aumentos de datos: volteos, rotaciones de ±20° y ColorJitter.
- Semilla fija en Python, NumPy y PyTorch para que el resultado sea reproducible.

El entrenamiento tomó unos 5,5 minutos en una GPU T4 de Kaggle.

## Resultados

El modelo obtuvo **F1 = 0,9988** en el test de la competencia. En validación el F1 fue de **1,000**, un resultado tan perfecto que me llevó a auditar el pipeline.

## La auditoría

1. **Fuga de datos.** Los nombres de archivo mostraban versiones aumentadas de una misma lesión repartidas entre entrenamiento y validación: el **43,8 %** del set de validación compartía lesión con el de entrenamiento. Rehice la división **a nivel de lesión**: 4.752 lesiones para entrenamiento y 1.189 para validación, sin ninguna compartida.
2. **Un atajo (*shortcut learning*).** Con la división limpia, el F1 siguió en 1,000. La clase melanoma eran **1.257 lesiones multiplicadas hasta 4.684 imágenes JPEG de 224×224**, mientras que la clase no melanoma eran 4.684 lesiones originales en mejor calidad. Al comprimir una imagen benigna en JPEG a 224×224, sin tocar la lesión, la probabilidad de melanoma pasa de ≈ 0,000 a ≈ 0,999. Rotarla o voltearla no cambia la predicción.

![Cuatro lunares benignos: tal cual el modelo les asigna probabilidad 0 de melanoma; la misma imagen en JPEG de 224×224 recibe cerca de 1](../../assets/images/projects/melanoma-auditoria-jpeg.png)

El 0,9988 es válido dentro de la competencia, porque el test parece estar construido de la misma forma, pero no mide la capacidad de detectar melanoma. La [demo interactiva](/melanoma-efficientnet/) permite comprobarlo con los ejemplos o con cualquier imagen, y todo corre en el navegador.

## Lo que haría distinto

- Igualar el formato de todas las imágenes antes de entrenar, o aplicar compresión JPEG aleatoria como aumento en ambas clases.
- Evaluar con datos externos que no hayan pasado por el pipeline de la competencia.
- Revisar con Grad-CAM qué zonas de la imagen usa el modelo antes de confiar en una métrica perfecta.
- Usar validación cruzada agrupada por lesión (`GroupKFold`) desde el inicio.

Es un ejercicio académico: el modelo **no** es una herramienta de diagnóstico médico.

## Tecnologías

Python, PyTorch, torchvision, scikit-learn, ONNX Runtime Web, Gradio, Kaggle.
