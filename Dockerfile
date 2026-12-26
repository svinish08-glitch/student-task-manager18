
# Stage 1: Build React frontend
FROM node:22-alpine AS frontend-build

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build


# Stage 2: Build Spring Boot backend
FROM eclipse-temurin:21-jdk AS backend-build

WORKDIR /app

COPY backend/ ./

# Copy React production files into Spring Boot static folder
COPY --from=frontend-build /app/frontend/dist ./src/main/resources/static

# Build Spring Boot application
RUN chmod +x gradlew && ./gradlew bootJar --no-daemon


# Stage 3: Run the application
FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=backend-build /app/build/libs/taskmanager-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

CMD ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
