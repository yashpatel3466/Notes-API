
## API Versioning

All endpoints use the `/api/v1` prefix.

## Pagination

GET /api/v1/notes?page=1&limit=5

- Default page: 1
- Default limit: 10
- Maximum limit: 100

## Filtering

GET /api/v1/notes?category=Study

GET /api/v1/notes?isPinned=true

## Sorting

GET /api/v1/notes?sort=title&order=asc

Supported sort fields:
- title
- createdAt
- updatedAt

Supported orders:
- asc
- desc

## Combined Query

GET /api/v1/notes?page=1&limit=5&category=Study&sort=title&order=asc

## Postman Collection

Import Notes-API.postman_collection.json into Postman to test all endpoints.