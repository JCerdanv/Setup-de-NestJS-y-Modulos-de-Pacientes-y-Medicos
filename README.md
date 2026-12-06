# API Clínica Salud Integral

Backend RESTful desarrollado con **NestJS**, **Prisma ORM** y **PostgreSQL** para la gestión integral de pacientes, médicos, especialidades y citas médicas, con autenticación JWT, control de acceso basado en roles (RBAC) y aislamiento de datos por médico.

---

## Repaso Integrador: Pipeline completo en `POST /citas`

Cuando un cliente envía una petición `POST /citas`, NestJS ejecuta las siguientes capas en estricto orden:

1. **`JwtAuthGuard` / `RolesGuard`**: Verifica que exista un token JWT válido en el header `Authorization: Bearer <token>` y comprueba que el rol del usuario sea `RECEPCIONISTA`. Si falla, detiene la petición con `401` o `403`.
2. **`LoggingInterceptor` (entrada)**: Captura el método (`POST`), la ruta (`/citas`) y registra el tiempo inicial (`Date.now()`) antes de pasar el control al handler.
3. **`ValidationPipe`**: Valida el cuerpo (`body`) contra `CreateCitaDto` (`whitelist: true`, `transform: true`), asegurando tipos correctos y fechas ISO 8601 válidas. Si hay errores, responde `400 Bad Request`.
4. **`CitasController` → `CitasService`**: El controlador delega el DTO al servicio, el cual consulta a `PacientesService.findOne(dto.patientId)` para verificar si el paciente existe (`404 Not Found` si no existe) y luego guarda la cita mediante `PrismaService`.
5. **`PrismaExceptionFilter`**: Si Prisma lanza un error conocido (por ejemplo, `P2003` si el `doctorId` no existe en la base de datos), el filtro intercepta la excepción y la traduce a una respuesta HTTP limpia (`400 Bad Request`).
6. **`LoggingInterceptor` (salida)**: Al completarse la respuesta (mediante el operador `tap()` de RxJS), calcula los milisegundos transcurridos e imprime en consola `[HTTP] POST /citas -> 201 (XXms)`.

---

## Instalación y puesta en marcha

1. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```

3. **Ejecutar migraciones y poblar datos iniciales (Seed):**
   ```bash
   pnpm prisma migrate dev
   pnpm prisma db seed
   ```

4. **Levantar el servidor en modo desarrollo:**
   ```bash
   pnpm run start:dev
   ```

5. **Documentación interactiva (Swagger):**
   Abrir `http://localhost:3000/api/docs`

---

## Variables de entorno

Validadas automáticamente al arrancar mediante `@nestjs/config` y `Joi`:

| Variable | Requerida | Por defecto | Descripción |
| :--- | :---: | :--- | :--- |
| `DATABASE_URL` | Sí | — | Cadena de conexión a PostgreSQL. |
| `JWT_SECRET` | Sí | — | Secreto para firmar tokens JWT (mínimo 10 caracteres). |
| `PORT` | No | `3000` | Puerto HTTP del servidor. |
| `CORS_ORIGINS` | No | `http://localhost:3000` | Orígenes permitidos por CORS separados por coma. |

---

## Credenciales de prueba (`src/config/seed.ts`)

| Rol | Correo | Contraseña | Permisos |
| :--- | :--- | :--- | :--- |
| **RECEPCIONISTA** | `recepcion@clinica.pe` | `ingresos` | Gestión completa de pacientes, médicos y citas. |
| **MEDICO** | `alberto@salud.pe` | `doc123` | Listar, consultar y actualizar solo sus pacientes asignados. |
| **GERENCIA** | `gerencia@clinica.pe` | `manager` | Acceso administrativo. |
