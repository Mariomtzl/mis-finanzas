# Mis Finanzas

App web instalable (PWA) para iPhone que lleva tus ingresos, gastos, cuentas y deudas en pesos mexicanos. No usa servidor ni cuentas de usuario: todo se guarda en tu teléfono.

## Qué tiene

- **Registro rápido** (botón rojo +): escribes el monto en el teclado y tocas la categoría, y queda guardado. También puedes escribir "café 45", usar tus favoritos o escanear un ticket. Tienes 5 segundos para deshacer.
- **Inicio**: tu saldo total, el saldo del mes (lo que entró − lo que salió − intereses), los próximos 14 días con su nivel de saturación, tu puntaje de salud financiera, avisos, tus cuentas y los últimos movimientos. Al empezar cada mes aparece el resumen del mes anterior con tus logros.
- **Cuentas**: débito, tarjetas de crédito (con meses sin intereses, pago para no generar intereses y mejor día para comprar) y préstamos. Puedes editar cualquier saldo. Además: metas de ahorro, quién te debe y a quién le debes, e importar estados de cuenta (PDF, CSV o Excel, varios a la vez; también PDF con contraseña).
- **Deudas**: resumen de lo que debes y un calendario con pagos, cortes, nómina, suscripciones y recordatorios. Muestra la saturación por día y por mes, los recurrentes que se registran solos y te deja exportar todo al Calendario del iPhone (.ics con avisos).
- **Analista**: reporte semanal, quincenal, mensual o de 6 meses con a dónde se fue tu dinero, lo que detectó y un plan para los próximos días. El reporte se descarga o se copia para pasárselo a una IA. Incluye también:
  - plan para salir de deudas (avalancha o bola de nieve);
  - cómo acomodar las fechas de pago;
  - simulador "¿Me alcanza?" y lista de deseos con espera de 72 h;
  - presupuestos por categoría;
  - tu inflación personal;
  - deducibles para el SAT.
- **Invertir**: tu ruta paso a paso, la regla 50/30/20 con tus datos, opciones de inversión en México, seguimiento de tus inversiones, calculadora de nómina, aguinaldo y finiquito, y retos de ahorro.

## Cómo usarla en el iPhone

1. Abre **https://mariomtzl.github.io/mis-finanzas/** en **Safari**. Está publicada con GitHub Pages desde el repo `Mariomtzl/mis-finanzas`.
2. Toca **Compartir › Agregar a pantalla de inicio**. Se abre como app y funciona sin internet.
3. Atajo para registrar rápido: en la app Atajos crea "Abrir URL" con `https://mariomtzl.github.io/mis-finanzas/index.html?nuevo=gasto` y asígnalo al botón de acción o a la pantalla de inicio.

## Respaldo

Tus datos viven solo en el navegador de ese teléfono. Desde **Ajustes › Respaldo** descargas un archivo JSON (guárdalo en Archivos o iCloud) y con **Restaurar** lo recuperas.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Estructura y estilos |
| `core.js` | Datos y cálculos: saldos, saturación, reportes, deudas, nómina |
| `app.js` | Pantallas y acciones |
| `sw.js`, `manifest.webmanifest`, `icon*` | Instalación y uso sin internet |

La primera vez que escaneas un ticket o importas un PDF o Excel, la app descarga las librerías Tesseract.js, pdf.js y SheetJS, así que necesitas internet.

## Notas

- Los cálculos de ISR usan las tablas de 2025 y son aproximados. La app no sustituye a un contador ni a un asesor de inversiones.
- Para probarla con datos ficticios, elige "Ver primero con datos de ejemplo" al abrirla. Después puedes borrarlos desde el aviso o desde Ajustes.
