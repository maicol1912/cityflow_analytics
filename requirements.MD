# 📋 Requerimientos Detallados - CityFlow Analytics MVP

## 🎯 Fase 1: MVP Foundation (6-8 semanas)

### 📊 1. GESTIÓN DE CIUDADES

#### 1.1 Endpoint: Listar ciudades
```
GET /api/v1/cities
```
**Funcionalidad:**
- Devolver lista de todas las ciudades configuradas
- Incluir información de estado (activa/inactiva)
- Mostrar última actualización de datos
- Filtros opcionales: país, estado, nombre

**Respuesta esperada:**
```json
{
  "cities": [
    {
      "id": "nyc",
      "name": "New York City",
      "country": "USA",
      "isActive": true,
      "gtfsStaticUrl": "https://gtfs.nyc/gtfs",
      "gtfsRealtimeUrl": "https://api.mta.info/mta_gtfs_rt/gtfs",
      "lastUpdate": "2024-08-11T10:30:00Z",
      "vehicleCount": 8500,
      "centerCoordinates": {
        "lat": 40.7128,
        "lng": -74.0060
      }
    }
  ],
  "total": 1,
  "timestamp": "2024-08-11T10:35:00Z"
}
```

#### 1.2 Endpoint: Obtener ciudad específica
```
GET /api/v1/cities/{cityId}
```
**Funcionalidad:**
- Devolver detalles completos de una ciudad
- Incluir estadísticas de últimas 24 horas
- Mostrar estado de feeds GTFS

**Respuesta esperada:**
```json
{
  "id": "nyc",
  "name": "New York City",
  "country": "USA",
  "isActive": true,
  "gtfsStaticUrl": "https://gtfs.nyc/gtfs",
  "gtfsRealtimeUrl": "https://api.mta.info/mta_gtfs_rt/gtfs",
  "stats24h": {
    "totalVehicles": 8500,
    "activeVehicles": 7200,
    "totalUpdates": 2400000,
    "avgUpdateFrequency": 28,
    "dataQuality": 98.5
  },
  "feedStatus": {
    "static": "healthy",
    "realtime": "healthy",
    "lastSuccessfulUpdate": "2024-08-11T10:34:30Z",
    "lastFailedUpdate": null
  }
}
```

#### 1.3 Endpoint: Agregar nueva ciudad
```
POST /api/v1/cities
```
**Funcionalidad:**
- Crear nueva ciudad en el sistema
- Validar URLs de feeds GTFS
- Probar conectividad antes de guardar
- Activar ingesta automática

**Request body:**
```json
{
  "id": "madrid",
  "name": "Madrid",
  "country": "Spain",
  "gtfsStaticUrl": "https://opendata.emtmadrid.es/gtfs/gtfs.zip",
  "gtfsRealtimeUrl": "https://opendata.emtmadrid.es/gtfs-rt/vehiclePosition",
  "centerCoordinates": {
    "lat": 40.4168,
    "lng": -3.7038
  },
  "apiKey": "optional-api-key-if-required"
}
```

**Validaciones requeridas:**
- [x] ID único (no duplicado)
- [x] Nombre no vacío
- [x] URLs válidas y accesibles
- [x] Coordenadas dentro de rangos válidos
- [x] Feed GTFS-RT responde correctamente

#### 1.4 Endpoint: Actualizar ciudad
```
PUT /api/v1/cities/{cityId}
PATCH /api/v1/cities/{cityId}
```
**Funcionalidad:**
- Actualizar configuración de ciudad existente
- Validar cambios antes de aplicar
- Reconfigurar ingesta si URLs cambian

#### 1.5 Endpoint: Eliminar ciudad
```
DELETE /api/v1/cities/{cityId}
```
**Funcionalidad:**
- Desactivar ciudad (no eliminar datos históricos)
- Parar ingesta automática
- Confirmar operación

---

### 🚌 2. GESTIÓN DE VEHÍCULOS

#### 2.1 Endpoint: Listar vehículos por ciudad
```
GET /api/v1/cities/{cityId}/vehicles
```
**Funcionalidad:**
- Devolver vehículos activos de una ciudad
- Incluir posición actual y última actualización
- Paginación para ciudades grandes
- Filtros por ruta, estado, tiempo

**Query parameters:**
```
?page=1&limit=100&routeId=M15&since=2024-08-11T10:00:00Z&includeInactive=false
```

**Respuesta esperada:**
```json
{
  "vehicles": [
    {
      "id": "MTA_1001",
      "routeId": "M15",
      "routeName": "M15 Select Bus Service",
      "currentPosition": {
        "lat": 40.7589,
        "lng": -73.9851,
        "timestamp": "2024-08-11T10:34:45Z",
        "speed": 15.2,
        "bearing": 180,
        "accuracy": 5
      },
      "status": "IN_TRANSIT",
      "occupancy": "MANY_SEATS_AVAILABLE",
      "lastUpdate": "2024-08-11T10:34:45Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 100,
    "total": 8500,
    "hasNext": true
  }
}
```

#### 2.2 Endpoint: Obtener vehículo específico
```
GET /api/v1/vehicles/{vehicleId}
```
**Funcionalidad:**
- Devolver detalles completos de un vehículo
- Incluir historial de posiciones reciente
- Mostrar ruta actual y próximas paradas

#### 2.3 Endpoint: Historial de posiciones de vehículo
```
GET /api/v1/vehicles/{vehicleId}/positions
```
**Funcionalidad:**
- Devolver historial de posiciones
- Filtro por rango de tiempo
- Optimizado para visualización en mapas

**Query parameters:**
```
?from=2024-08-11T08:00:00Z&to=2024-08-11T12:00:00Z&interval=1m
```

---

### 🗺️ 3. DATOS GEOESPACIALES

#### 3.1 Endpoint: Vehículos en área geográfica
```
GET /api/v1/vehicles/in-bounds
```
**Funcionalidad:**
- Devolver vehículos dentro de coordenadas específicas
- Soporte para múltiples ciudades
- Optimizado para mapas interactivos

**Query parameters:**
```
?swLat=40.7000&swLng=-74.0200&neLat=40.8000&neLng=-73.9500&cities=nyc,boston
```

#### 3.2 Endpoint: Densidad de vehículos por área
```
GET /api/v1/analytics/vehicle-density
```
**Funcionalidad:**
- Calcular densidad de vehículos por área geográfica
- Grid hexagonal o cuadrícula
- Datos para heatmaps

---

### 📈 4. ANÁLISIS Y ESTADÍSTICAS

#### 4.1 Endpoint: Estadísticas básicas por ciudad
```
GET /api/v1/cities/{cityId}/stats
```
**Funcionalidad:**
- Métricas básicas de la ciudad
- Comparación con períodos anteriores
- KPIs operacionales

**Respuesta esperada:**
```json
{
  "cityId": "nyc",
  "timestamp": "2024-08-11T10:35:00Z",
  "current": {
    "activeVehicles": 7200,
    "totalRoutes": 350,
    "avgSpeed": 18.5,
    "onTimePerformance": 82.3,
    "serviceAlerts": 3
  },
  "trends": {
    "vehicleCount": {
      "change": "+2.5%",
      "period": "24h"
    },
    "avgSpeed": {
      "change": "-1.2%",
      "period": "24h"
    }
  }
}
```

#### 4.2 Endpoint: Comparativa entre ciudades
```
GET /api/v1/analytics/city-comparison
```
**Funcionalidad:**
- Comparar métricas entre múltiples ciudades
- Benchmarking y rankings
- Normalización por población/área

#### 4.3 Endpoint: Estadísticas por ruta
```
GET /api/v1/cities/{cityId}/routes/{routeId}/stats
```
**Funcionalidad:**
- Métricas específicas de una ruta
- Patrones de demanda
- Performance histórica

---

### ⚠️ 5. SISTEMA DE ALERTAS

#### 5.1 Endpoint: Alertas activas
```
GET /api/v1/alerts
```
**Funcionalidad:**
- Listar alertas activas del sistema
- Filtros por ciudad, severidad, tipo
- Paginación y ordenamiento

#### 5.2 Endpoint: Crear alerta
```
POST /api/v1/alerts
```
**Funcionalidad:**
- Crear nueva alerta manualmente
- Validar parámetros y condiciones
- Activar notificaciones

#### 5.3 Endpoint: Configurar reglas de alertas
```
POST /api/v1/alert-rules
```
**Funcionalidad:**
- Definir reglas automáticas para alertas
- Condiciones basadas en métricas
- Umbrales personalizables

---

### 🔄 6. INGESTA DE DATOS (Sistema interno)

#### 6.1 Proceso: Ingesta automática GTFS-RT
**Funcionalidad:**
- Descargar feeds GTFS-RT cada 30 segundos
- Parsear datos Protocol Buffers
- Validar calidad de datos
- Almacenar en base de datos

**Validaciones requeridas:**
- [x] Feed accesible y válido
- [x] Timestamp no más viejo que 5 minutos
- [x] Coordenadas dentro de rangos esperados
- [x] IDs de vehículos consistentes
- [x] Datos no duplicados

#### 6.2 Proceso: Limpieza y deduplicación
**Funcionalidad:**
- Eliminar duplicados por timestamp y vehículo
- Filtrar posiciones GPS inválidas
- Interpolación de datos faltantes
- Detección de anomalías

#### 6.3 Proceso: Agregación de métricas
**Funcionalidad:**
- Calcular estadísticas por minuto/hora/día
- Generar tablas denormalizadas para consultas rápidas
- Actualizar contadores en tiempo real
- Mantener historial agregado

---

### 🗄️ 7. MODELO DE DATOS

#### 7.1 Tabla: cities
```sql
CREATE TABLE cities (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  country VARCHAR(100) NOT NULL,
  gtfs_static_url TEXT NOT NULL,
  gtfs_realtime_url TEXT,
  api_key TEXT,
  center_coordinates POINT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 7.2 Tabla: vehicle_positions
```sql
CREATE TABLE vehicle_positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id VARCHAR(100) NOT NULL,
  route_id VARCHAR(100),
  city_id VARCHAR(50) REFERENCES cities(id),
  coordinates POINT NOT NULL,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL,
  speed DECIMAL(5,2),
  bearing DECIMAL(5,2),
  occupancy VARCHAR(50),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX idx_vehicle_positions_vehicle_time ON vehicle_positions(vehicle_id, timestamp);
CREATE INDEX idx_vehicle_positions_city_time ON vehicle_positions(city_id, timestamp);
CREATE INDEX idx_vehicle_positions_coordinates ON vehicle_positions USING GIST(coordinates);
CREATE INDEX idx_vehicle_positions_timestamp ON vehicle_positions(timestamp);
```

#### 7.3 Tabla: routes
```sql
CREATE TABLE routes (
  id VARCHAR(100) NOT NULL,
  city_id VARCHAR(50) REFERENCES cities(id),
  route_short_name VARCHAR(50),
  route_long_name VARCHAR(300),
  route_type INTEGER,
  route_color VARCHAR(6),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (id, city_id)
);
```

#### 7.4 Tabla: alerts
```sql
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id VARCHAR(50) REFERENCES cities(id),
  route_id VARCHAR(100),
  alert_type VARCHAR(50) NOT NULL,
  severity VARCHAR(20) NOT NULL,
  title VARCHAR(300) NOT NULL,
  description TEXT,
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

### 🔧 8. CONFIGURACIÓN Y ADMINISTRACIÓN

#### 8.1 Endpoint: Health check del sistema
```
GET /health
```
**Funcionalidad:**
- Estado de todos los servicios
- Conectividad a bases de datos
- Status de feeds GTFS
- Métricas de performance

#### 8.2 Endpoint: Configuración del sistema
```
GET /api/v1/config
PUT /api/v1/config
```
**Funcionalidad:**
- Leer/actualizar configuración global
- Intervalos de ingesta
- Límites de rate limiting
- Configuración de alertas

#### 8.3 Endpoint: Métricas de sistema
```
GET /api/v1/system/metrics
```
**Funcionalidad:**
- Métricas técnicas del sistema
- Performance de APIs
- Utilización de recursos
- Estadísticas de ingesta

---

### 📚 9. DOCUMENTACIÓN Y TESTING

#### 9.1 Documentación automática
- [x] Swagger/OpenAPI 3.0 completo
- [x] Ejemplos de request/response
- [x] Códigos de error documentados
- [x] Rate limiting explicado

#### 9.2 Testing requerido
- [x] Unit tests para parsers GTFS
- [x] Integration tests para APIs
- [x] E2E tests para flujos críticos
- [x] Performance tests para endpoints principales

#### 9.3 Postman Collection
- [x] Colección completa de todos los endpoints
- [x] Variables de entorno configurables
- [x] Tests automatizados
- [x] Documentación de uso

---

### 🚀 10. DESPLIEGUE Y MONITORING

#### 10.1 Docker Compose para desarrollo
- [x] PostgreSQL con PostGIS
- [x] Redis para cache
- [x] Todos los microservicios
- [x] Volúmenes para persistencia

#### 10.2 Monitoring básico
- [x] Logs estructurados (JSON)
- [x] Métricas de Prometheus
- [x] Health checks automáticos
- [x] Alertas básicas por email

#### 10.3 CI/CD básico
- [x] GitHub Actions para testing
- [x] Build automático de containers
- [x] Deploy a staging automático
- [x] Smoke tests post-deploy

---

## ✅ Criterios de Aceptación MVP

### Datos funcionando:
- [ ] Mínimo 3 ciudades ingiriendo datos 24/7
- [ ] >100K posiciones GPS almacenadas diariamente
- [ ] <60 segundos de latencia promedio
- [ ] >95% de uptime en ingesta

### APIs funcionando:
- [ ] Todos los endpoints REST documentados
- [ ] <200ms P95 latency para consultas básicas
- [ ] Rate limiting implementado
- [ ] Autenticación JWT funcional

### Calidad de código:
- [ ] >80% test coverage
- [ ] Linting y formatting automático
- [ ] Documentación técnica completa
- [ ] Zero vulnerabilidades críticas

### Operaciones:
- [ ] Deploy automatizado funcionando
- [ ] Monitoring y alertas configuradas
- [ ] Backup de base de datos automático
- [ ] Logs centralizados

---

## 📋 Checklist de Implementación

### Semana 1-2: Base
- [ ] Setup NestJS monorepo
- [ ] Configurar PostgreSQL + PostGIS
- [ ] Implementar parser GTFS-RT
- [ ] Crear entidades de base de datos
- [ ] Scheduler de ingesta básico

### Semana 3-4: APIs Core
- [ ] Endpoints de ciudades (CRUD)
- [ ] Endpoints de vehículos (read)
- [ ] Validaciones y DTOs
- [ ] Documentación Swagger
- [ ] Tests unitarios básicos

### Semana 5-6: Features Avanzadas
- [ ] Consultas geoespaciales
- [ ] Sistema de alertas básico
- [ ] Agregación de estadísticas
- [ ] Rate limiting y auth
- [ ] Integration tests

### Semana 7-8: Production Ready
- [ ] Docker Compose completo
- [ ] Monitoring y logs
- [ ] Performance optimization
- [ ] Deploy automatizado
- [ ] E2E tests funcionando



----------
1. GESTIÓN DE CIUDADES

Poder agregar NYC, Madrid, London manualmente
Configurar sus feeds GTFS-RT
Ver el estado de cada ciudad

2. INGESTA AUTOMÁTICA

Cada 30 segundos descargar datos de cada ciudad
Parsear y guardar posiciones GPS en PostgreSQL
Validar que los datos son correctos

3. CONSULTA DE DATOS

API para ver vehículos activos por ciudad
API para ver posiciones históricas
Filtros por tiempo, ruta, área geográfica

4. ESTADÍSTICAS BÁSICAS

Cuántos vehículos activos por ciudad
Velocidad promedio
Alertas cuando algo falla

📝 Prioridades de implementación:
CRÍTICO (Semanas 1-2):

Endpoints de ciudades (POST, GET, PUT, DELETE)
Ingesta funcionando con 1 ciudad (NYC)
Base de datos guardando datos

IMPORTANTE (Semanas 3-4):

APIs de vehículos funcionando
3 ciudades ingiriendo datos
Validaciones y manejo de errores

BUENO TENER (Semanas 5-6):

Estadísticas y analytics
Sistema de alertas
Performance optimization