# gamesUDONE Ranking

Proyecto full stack con Spring Boot 3.5 y Java 25 en la raíz, React + Vite dentro de `frontend/`, y H2 persistente en `data/`.

## Desarrollo local

Desde la raíz, ejecuta un solo comando:

```powershell
mvn spring-boot:run
```

Maven prepara Node.js, instala las dependencias de `frontend/` y compila React/Vite en `target/classes/static`. Spring Boot sirve la página y el API desde el mismo puerto.

Abre `http://localhost:8080/ranking.html`. No se necesita iniciar un segundo servidor.

El endpoint `GET /api/ranking?period=weekly|monthly|all-time` devuelve `{ rankings, resetDate }`. H2 guarda sus archivos en `data/rankingdb`; al primer inicio se insertan 55 registros de demostración por período y se conservan entre reinicios. La consola H2 no está habilitada por defecto.

Para desarrollo con recarga en caliente de Vite, inicia también `npm run dev` dentro de `frontend/`; ese modo usa `http://localhost:8085/ranking.html` y reenvía `/api` al backend.

Para ejecutar pruebas, usa `mvn test` desde la raíz. Maven compila el frontend durante el ciclo de build.
