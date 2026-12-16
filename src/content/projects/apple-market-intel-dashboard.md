---
title: 'Apple Market Intel: dashboard de inteligencia competitiva'
description: 'Dashboard en Dash y Plotly que compara a Apple con Microsoft, NVIDIA, Alphabet y Amazon con datos diarios de Polygon.io. Cada página termina en una decisión calculada con los datos del día.'
publishDate: '2026-06-26'
isFeatured: true
seo:
  title: 'Apple Market Intel: dashboard en Dash y Plotly'
  description: 'Dashboard de José Basualto: Apple frente a Microsoft, NVIDIA, Alphabet y Amazon con datos de Polygon.io, detección de anomalías y proyección ARIMA.'
---

**Repositorio:** [apple-market-intel-dashboard](https://github.com/Josebasualto06/apple-market-intel-dashboard)

Proyecto final del curso **Visualización de Datos** (PUCV, 2026), rediseñado y ampliado como proyecto de portafolio.

![Página "Pulso del sector" del dashboard: indicadores de las cinco empresas, ranking de volatilidad y matriz de correlación](../../assets/images/projects/apple-market-intel-pulso.png)

## El problema

Un analista de Apple necesita saber cada mañana dónde está la empresa frente a sus competidores directos. Precio, volumen, riesgo y tendencia están en series separadas, y un gráfico que solo muestra datos no dice qué hacer con ellos.

## La solución

Un panel de **6 páginas**. Cada una responde una pregunta de negocio con una lectura generada a partir de los números del día y termina en la **decisión que habilita**:

| Página | Pregunta | Decisión |
| --- | --- | --- |
| Pulso del sector | ¿Cómo amanece el sector hoy? | Diversificar fuera de Big Tech si Apple se mueve casi igual que un par (r ≥ 0,8) |
| Apple vs competencia | ¿Dónde estamos frente al mercado? | Mantener, aumentar o revisar la ponderación |
| Patrones históricos | ¿Hay tendencias estacionales? | Programar compras en un día específico solo si el efecto es estadísticamente real |
| Detector de anomalías | ¿Hay movimientos inusuales hoy? | Pausar las operaciones algorítmicas ante un desacople entre precio y volumen |
| Scoreboard del año | ¿Quién lidera el sector este año? | Ajustar pesos entre líderes y rezagadas, y desapalancar si el riesgo de cola es alto |
| Proyección 7 sesiones | ¿Qué rango de precios esperar? | Cubrirse con opciones *put* si el escenario pesimista supera una pérdida de 5 % |

## Datos y métodos

- **ETL** desde la API de Polygon.io: velas diarias ajustadas de las 5 empresas, con reintentos ante el límite del plan gratuito, fechas normalizadas y una ventana común para que las series calcen día a día. Los datos se guardan en **SQLite** y se actualizan de lunes a viernes a las 08:00 con APScheduler, mientras la app está abierta.
- **Volatilidad EWMA** (λ = 0,94) y **correlación móvil** de 60 sesiones.
- **Anomalías** con la distancia de Mahalanobis sobre retorno y cambio de volumen (d > 3), que considera ambos y su correlación.
- **VaR 95 % de Cornish-Fisher**, ajustado por asimetría y curtosis.
- **Efecto día de la semana** con intervalos de confianza y **corrección de Bonferroni**. Sin ella, un día parecía tener un sesgo que no resiste la corrección, y el panel lo informa así.
- **Proyección ARIMA(1,1,1)** a 7 sesiones con bandas del 80 % y 95 %, y un **backtest** en 6 ventanas frente a la proyección ingenua (mañana = hoy). Como en la mayoría de los precios de acciones, el modelo no le gana a la ingenua, así que el panel usa la proyección como rango de riesgo y no como predicción de dirección.

![Página "Detector de anomalías": precio y volumen en paneles separados y días anómalos en el espacio de Mahalanobis](../../assets/images/projects/apple-market-intel-anomalias.png)

## Diseño visual

- Cada empresa tiene **siempre el mismo color**, con una paleta validada para daltonismo rojo-verde. Apple es el acento y los competidores, el contexto.
- **Sin doble eje Y**: precio y volumen van en paneles separados.
- Escala divergente **azul ↔ rojo con gris en el cero** para retornos y correlaciones.
- Los estados llevan **icono y texto** (▲ Líder, ● Neutral, ▼ Rezagada), nunca solo color.
- Títulos que dicen el hallazgo, etiquetas solo en los datos que importan y una tabla **"Ver datos"** bajo los gráficos principales.
- Todo en español, con coma decimal y meses en español también dentro de Plotly.

## Calidad de datos

El panel nunca mezcla datos reales con simulados. Si Polygon falla para una empresa, conserva los datos anteriores y muestra el error en el menú lateral. Sin API key, entra en un modo demo con datos simulados y lo indica. La clave vive en un archivo `.env` que no se publica.

## Tecnologías

Python, Dash, Plotly, pandas, NumPy, SciPy, statsmodels, SQLite, APScheduler, Polygon.io.
