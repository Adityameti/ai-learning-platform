# Architecture (High level)

```mermaid
flowchart LR
  FE[React App] <--> API[FastAPI]
  API <--> DB[(Postgres)]
  API <--> Cache[(Redis)]
```
