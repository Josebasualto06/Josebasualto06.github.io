---
title: 'JB Barbería: app web para barberos independientes'
description: 'App web con agenda, clientes, reserva online y estadísticas, más predicciones de inasistencias y demanda que solo se muestran si le ganan a una regla simple.'
publishDate: '2026-12-03'
isFeatured: true
seo:
  title: 'JB Barbería: app web con Next.js, Supabase y predicciones'
  description: 'App web de José Basualto para barberos independientes: agenda, reserva online y predicciones de inasistencias y demanda con Python.'
---

**Repositorio:** [jose-barberia](https://github.com/Josebasualto06/jose-barberia) · **App:** [jose-barberia.vercel.app](https://jose-barberia.vercel.app)

## El problema

Un barbero que trabaja de forma independiente lleva solo su agenda, sus clientes y sus reservas. Esta app reúne esas tareas en un solo lugar, con una cuenta por barbero.

## La solución

- **Agenda y clientes**, con estadísticas y reportes en Excel y PDF.
- **Reserva online** por un link público, con cambio de hora, lista de espera y recordatorios por WhatsApp.
- **Aplicación web** en Next.js 16 con TypeScript, Tailwind y shadcn/ui, desplegada en Vercel.
- **Base de datos** Postgres en Supabase, con seguridad a nivel de fila (RLS) en todas las tablas.

## Predicciones (beta)

Un módulo en Python entrena dos modelos por barbero, y cada uno se compara con una regla simple:

| Modelo | Qué estima | Regla simple de comparación |
| --- | --- | --- |
| Inasistencias | Probabilidad de que un cliente no llegue a su cita (regresión logística) | Tasa histórica de inasistencias |
| Demanda | Citas por día y hora en las próximas 2 semanas (regresión de Poisson con tendencia) | Promedio histórico por día de la semana y hora |

Un modelo solo se muestra si el barbero activa las predicciones **y** el modelo le gana a la regla simple. Para eso necesita al menos 90 días de historia y una evaluación temporal, nunca al azar. Además debe superar a la regla (Brier score al menos 2 % mejor en inasistencias, o error de citas por día al menos 5 % menor en demanda) y mantener la mejora en el 90 % de las remuestras bootstrap. Si en una corrida nueva deja de ganar, la app deja de mostrarlo.

## Calidad y privacidad

- Revisión de estilo, verificación de tipos y pruebas sin red; pruebas de extremo a extremo con Playwright en un navegador real; pytest con datos sintéticos para los modelos.
- Tareas programadas que borran la huella de IP de los intentos de reserva con más de 24 horas y anonimizan a los clientes que superan el plazo de conservación.
- La reserva online está protegida con Cloudflare Turnstile, y un endpoint de salud permite monitorear la app y la base de datos.

## Tecnologías

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Supabase (Postgres), Vercel, Python, pandas, scikit-learn, Playwright, pytest.
