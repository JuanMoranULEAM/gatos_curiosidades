# 🚀 Aplicación Web Estática en OpenShift

Proyecto web completamente estático (HTML, CSS, JavaScript) desplegado en OpenShift usando un contenedor Docker con Nginx.

## 📋 Características

- ✅ **100% Estática**: Sin backend, sin dependencias complejas
- ✅ **Contenedor Docker**: Nginx Alpine para máxima ligereza
- ✅ **OpenShift Ready**: Configurado para funcionar directamente en OpenShift
- ✅ **Responsive Design**: Interfaz adaptable a móviles, tablets y escritorio
- ✅ **Interactividad**: JavaScript funcional para manipulación del DOM
- ✅ **Seguridad**: Headers de seguridad configurados
- ✅ **Optimización**: Compresión Gzip y caché de recursos

## 📁 Estructura del Proyecto

```
Prueba_OpenShift/
├── index.html              # Página principal HTML
├── css/
│   └── styles.css          # Estilos CSS
├── js/
│   └── script.js           # Lógica JavaScript
├── nginx/
│   └── default.conf        # Configuración de Nginx
├── Dockerfile              # Configuración del contenedor
├── .dockerignore            # Archivos a ignorar en Docker
└── README.md               # Este archivo
```

## 🛠️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Docker**: [Descargar Docker](https://www.docker.com/)
- **Git**: [Descargar Git](https://git-scm.com/)
- **Cuenta en GitHub**: [Crear cuenta](https://github.com/)
- **Cuenta en OpenShift**: [Red Hat OpenShift](https://www.openshift.com/)
- **CLI de OpenShift** (opcional): `oc` comando

## 🏗️ Construir la Imagen Docker Localmente

### 1. Clonar o descargar el proyecto

```bash
# Si ya está clonado
cd Prueba_OpenShift
```

### 2. Construir la imagen Docker

```bash
docker build -t aplicacion-openshift:1.0 .
```

**Explicación del comando:**
- `docker build`: Construye una imagen
- `-t aplicacion-openshift:1.0`: Asigna etiqueta (nombre y versión)
- `.`: Usa el Dockerfile en el directorio actual

### 3. Verificar que la imagen se creó

```bash
docker images | grep aplicacion-openshift
```

Deberías ver algo como:
```
REPOSITORY              TAG       IMAGE ID      CREATED       SIZE
aplicacion-openshift    1.0       a1b2c3d4e5f6  2 minutes ago 23MB
```

## 🚀 Ejecutar el Contenedor Localmente

### 1. Ejecutar el contenedor

```bash
docker run -d -p 8080:8080 --name mi-app-openshift aplicacion-openshift:1.0
```

**Explicación:**
- `-d`: Ejecutar en background (detached mode)
- `-p 8080:8080`: Mapear puerto 8080 del contenedor al puerto 8080 del host
- `--name mi-app-openshift`: Nombre del contenedor
- `aplicacion-openshift:1.0`: Imagen a ejecutar

### 2. Verificar que el contenedor está corriendo

```bash
docker ps | grep mi-app-openshift
```

### 3. Acceder a la aplicación

Abre tu navegador y ve a:
```
http://localhost:8080
```

Deberías ver la aplicación web funcionando correctamente.

### 4. Ver los logs del contenedor

```bash
docker logs -f mi-app-openshift
```

Presiona `Ctrl+C` para salir.

### 5. Detener el contenedor

```bash
docker stop mi-app-openshift
```

### 6. Eliminar el contenedor

```bash
docker rm mi-app-openshift
```

## 📤 Subir el Proyecto a GitHub

### 1. Crear un repositorio en GitHub

1. Ve a [GitHub.com](https://github.com)
2. Haz clic en el `+` en la esquina superior derecha
3. Selecciona "New repository"
4. Nombre: `aplicacion-openshift-web`
5. Descripción: "Aplicación web estática desplegada en OpenShift"
6. Selecciona "Public" (recomendado)
7. Haz clic en "Create repository"

### 2. Inicializar Git localmente (si no lo has hecho)

```bash
cd Prueba_OpenShift

# Inicializar repositorio Git
git init

# Configurar usuario (si es primera vez)
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"
```

### 3. Añadir archivos y hacer commit

```bash
# Añadir todos los archivos
git add .

# Crear commit
git commit -m "feat: Proyecto web estático OpenShift inicial"
```

### 4. Conectar con GitHub y hacer push

```bash
# Reemplaza con tu usuario de GitHub
git remote add origin https://github.com/TU_USUARIO/aplicacion-openshift-web.git

# Cambiar rama a main (si es necesario)
git branch -M main

# Subir cambios
git push -u origin main
```

**Nota:** Se te pedirá tu contraseña de GitHub o token de acceso personal.

Para generar un token personal:
1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token
3. Selecciona los permisos necesarios (repo)
4. Copia el token y úsalo como contraseña

## 🌐 Desplegar en OpenShift

### Opción 1: Usando OpenShift Console (Interfaz Gráfica) - RECOMENDADO

#### Paso 1: Acceder a OpenShift

1. Ve a tu cuenta de OpenShift: https://console.redhat.com/openshift
2. Selecciona tu cluster
3. Ve a la sección "Developers"

#### Paso 2: Crear un nuevo proyecto

1. Haz clic en "Project" → "+ Create Project"
2. Nombre: `mi-aplicacion`
3. Haz clic en "Create"

#### Paso 3: Importar desde GitHub

1. Ve a "+Add" en el panel izquierdo
2. Selecciona "From Git"
3. Ingresa la URL de tu repositorio: `https://github.com/TU_USUARIO/aplicacion-openshift-web.git`
4. OpenShift detectará automáticamente el Dockerfile
5. Selecciona "Dockerfile" como estrategia de construcción
6. Configura:
   - **Name**: `mi-app`
   - **Port**: `8080`
7. Haz clic en "Create"

#### Paso 4: Monitorear el despliegue

1. Espera a que OpenShift construya la imagen (verás una barra de progreso)
2. Una vez completado, verás "Build successful"
3. La aplicación se desplegará automáticamente

#### Paso 5: Acceder a la aplicación

1. Ve a "Topology" en el panel izquierdo
2. Haz clic en tu aplicación (`mi-app`)
3. En el panel derecho, bajo "Routes", encontrarás la URL pública
4. Haz clic en la URL para acceder a tu aplicación

### Opción 2: Usando CLI de OpenShift (línea de comandos)

#### Paso 1: Instalar OpenShift CLI

Descarga `oc` desde:
https://developers.redhat.com/products/openshift/download

#### Paso 2: Iniciar sesión

```bash
# Obtén el token desde OpenShift Console
# Copy Login Command desde tu perfil
oc login --token=YOUR_TOKEN --server=https://YOUR_SERVER:6443
```

#### Paso 3: Crear proyecto

```bash
oc new-project mi-aplicacion
```

#### Paso 4: Crear aplicación desde GitHub

```bash
oc new-app https://github.com/TU_USUARIO/aplicacion-openshift-web.git \
  --strategy=docker \
  --name=mi-app
```

#### Paso 5: Crear ruta (exposición pública)

```bash
oc expose service mi-app
```

#### Paso 6: Obtener URL pública

```bash
oc get route mi-app -o jsonpath='http://{.spec.host}'
```

La aplicación estará disponible en esa URL.

## 🧪 Pruebas y Verificación

### Verificar que todo funciona correctamente

```bash
# Test 1: Verificar que la aplicación responde
curl http://localhost:8080

# Test 2: Verificar que los archivos estáticos se sirven
curl http://localhost:8080/css/styles.css
curl http://localhost:8080/js/script.js

# Test 3: Verificar que Nginx está corriendo
docker exec mi-app-openshift ps aux | grep nginx
```

### Problemas comunes y soluciones

| Problema | Solución |
|----------|----------|
| Puerto 8080 ya en uso | Cambia a otro puerto: `docker run -p 8081:8080 ...` |
| Contenedor no inicia | Revisa logs: `docker logs mi-app-openshift` |
| Archivos no se sirven | Verifica la ruta en Dockerfile |
| OpenShift rechaza despliegue | Asegúrate que el Dockerfile expone puerto 8080 |

## 📊 Monitorear la Aplicación

### En Docker local

```bash
# Ver uso de recursos
docker stats mi-app-openshift

# Ver logs en tiempo real
docker logs -f mi-app-openshift
```

### En OpenShift

1. Ve a tu proyecto
2. Selecciona tu aplicación
3. Ve a la sección "Monitoring" para métricas
4. Ve a "Logs" para ver los logs del contenedor

## 🔐 Consideraciones de Seguridad

- ✅ Headers de seguridad configurados en Nginx
- ✅ Contenedor ejecuta como usuario no-root
- ✅ Imagen Alpine reduce vulnerabilidades
- ✅ `.dockerignore` previene copiar archivos innecesarios
- ✅ HTTPS se maneja automáticamente en OpenShift

Para mejorar más la seguridad:

1. **Validar entrada del usuario**: El JavaScript actual es básico, pero en producción valida todo
2. **Content Security Policy**: Añade headers CSP en Nginx
3. **HTTPS obligatorio**: OpenShift lo proporciona automáticamente
4. **Actualizaciones**: Mantén la imagen Nginx actualizada

```bash
# Actualizar Nginx a la última versión
docker pull nginx:alpine
```

## 🚀 Mejoras Futuras

- [ ] Añadir API backend para datos dinámicos
- [ ] Implementar PWA (Progressive Web App)
- [ ] Añadir SEO optimizations
- [ ] Integrar CI/CD con GitHub Actions
- [ ] Añadir tests automatizados
- [ ] Implementar versionado semántico
- [ ] Documentación API (si se añade backend)
- [ ] Monitoreo con Prometheus/Grafana

## 📞 Soporte y Ayuda

### Recursos útiles

- [Documentación de OpenShift](https://docs.openshift.com/)
- [Documentación de Docker](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [MDN Web Docs](https://developer.mozilla.org/)

### Comandos útiles

```bash
# Ver versión de Docker
docker --version

# Ver versión de OpenShift CLI
oc version

# Limpiar recursos de Docker
docker system prune

# Mostrar información de imagen
docker inspect aplicacion-openshift:1.0
```

## 📝 Changelog

### v1.0 (2026-04-21)
- ✨ Proyecto inicial
- 🎨 Interfaz moderna y responsive
- 📱 Compatible con móviles
- 🐳 Dockerfile optimizado
- 🚀 Listo para OpenShift

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Creado como ejemplo educativo para despliegues en OpenShift.

---

**¡Gracias por usar esta aplicación! Si te fue útil, no olvides darle una ⭐ en GitHub.**

¿Preguntas? ¡Abre un issue en el repositorio de GitHub!
