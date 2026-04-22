FROM nginx:alpine

LABEL maintainer="Tu Nombre <tu.email@ejemplo.com>"
LABEL description="Aplicación web estática desplegada en OpenShift con Nginx"
LABEL version="1.0"

ENV TZ=America/Mexico_City

RUN apk add --no-cache curl

WORKDIR /usr/share/nginx/html

COPY index.html ./
COPY css/ ./css/
COPY js/ ./js/

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

# Dar permisos para OpenShift (CLAVE)
RUN chmod -R 777 /usr/share/nginx/html && \
    chmod -R 777 /var/cache/nginx && \
    chmod -R 777 /var/run

RUN nginx -t

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/index.html || exit 1

EXPOSE 8080

# ❌ ELIMINAR ESTA LÍNEA
# USER nginx

CMD ["nginx", "-g", "daemon off;"]
