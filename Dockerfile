# Usar imagen base nginx:alpine (muy ligera y segura)
FROM nginx:alpine

# Información del mantenedor
LABEL maintainer="Tu Nombre <tu.email@ejemplo.com>"
LABEL description="Aplicación web estática desplegada en OpenShift con Nginx"
LABEL version="1.0"

# Variables de entorno
ENV TZ=America/Mexico_City
ENV NGINX_WORKER_PROCESSES=auto

# Instalar herramientas básicas (opcional)
RUN apk add --no-cache curl

# Crear directorios necesarios con permisos correctos para usuarios sin root
RUN mkdir -p /tmp/client_body /tmp/proxy /tmp/fastcgi /tmp/uwsgi /tmp/scgi && \
    chmod -R 777 /tmp && \
    chown -R nginx:nginx /var/cache/nginx && \
    chmod -R 777 /var/cache/nginx

# Crear directorio de la aplicación
WORKDIR /usr/share/nginx/html

# Copiar archivos de la aplicación al contenedor
COPY index.html ./
COPY css/ ./css/
COPY js/ ./js/

# Copiar configuración personalizada de Nginx
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Asegurar que nginx puede escribir en los directorios necesarios
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

# Verificar que la configuración de Nginx sea válida (como usuario nginx)
RUN nginx -t

# Health check para OpenShift
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/index.html || exit 1

# Exponer puerto (OpenShift requiere 8080)
EXPOSE 8080

# Usuario non-root para seguridad
USER nginx

# Comando por defecto: ejecutar Nginx en primer plano (daemon off)
# Las opciones aseguran que Nginx pueda escribir el PID en /tmp
CMD ["nginx", "-g", "daemon off; pid /tmp/nginx.pid;"]
