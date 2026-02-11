🗄️ Explicación de cada tabla (Finware Backend)

Nota: Todas las cantidades están en centavos (BIGINT).

### 1. users

Tabla que guarda la identidad del inversionista.

¿Para qué sirve?
Registrar al usuario.
Datos básicos: nombre completo, email, fecha de nacimiento.
Gestionar acceso: contraseña hasheada.

Relación 1:1 con wallets.

¿Por qué es necesaria?
Porque cada inversión y cada transacción debe estar asociada a un usuario identificado.

### 2. wallets

Representa la cartera del usuario, donde vive su dinero.

¿Para qué sirve?
Guarda el saldo actual en centavos.
Tiene relación 1:1 con users.
Punto de verdad del dinero del usuario.

Aquí se actualiza el saldo cuando:
Invierte
Se le devuelve dinero
Se hace un ajuste
Se asigna el saldo inicial de $1,000.00

¿Por qué es necesaria?
Fintech = integridad del capital.
Debes separar la identidad (users) del dinero (wallets).

### 3. opportunities

Guarda cada oportunidad de inversión disponible.

¿Para qué sirve?
Almacena:
Nombre
Monto total disponible (límite)
Monto restante disponible
Texto de análisis generado por IA
Estado de la oportunidad

¿Por qué es necesaria?
Sin esto no puedes asignar inversiones ni validar límites.

### 4. investments

Registra cada inversión que un usuario realiza en una oportunidad.

¿Para qué sirve?
Guarda el monto invertido por el usuario.
Relaciona:
userId
opportunityId

Permite calcular cuánto ha invertido un usuario en una oportunidad.

¿Por qué es necesaria?
Es el historial de inversiones.
La cartera guarda el saldo total, pero aquí guardas la operación de inversión como tal.

### 5. transactions

Es un ledger financiero (libro contable).

¿Para qué sirve?
Registrar cada cambio en el saldo del usuario.

Mantiene un historial inmutable:
Inversión
Devolución
Saldo inicial
Ajustes

Guarda:
amount: monto del movimiento (positivo o negativo).
balanceAfter: cómo quedó el saldo después del movimiento.

¿Por qué es necesaria?
En fintech REAL no puedes depender solo del saldo actual.
Necesitas poder auditar cada cambio, detectar fraude y tener trazabilidad.

### 6. ia_jobs

Cola simple para manejar tareas de IA en segundo plano.

¿Para qué sirve?
Cuando creas una oportunidad, debes generar un "análisis de mercado" con Ollama.

Este job guarda:
prompt
resultado
estado (queued, processing, done, failed)
referencia a la oportunidad
