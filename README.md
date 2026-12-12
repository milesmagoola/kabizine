# KABIZINE

Next.js client (`client/`) and Express server (`server/`). The fundraiser data comes from the Givebutter API.

## Setup

- `server/.env` (see `server/.env.example`): `GIVEBUTTER_API_KEY`, `SESSION_SECRET`, `CLIENT_URL` (comma-separated list of allowed frontends). In production also set `NODE_ENV=production`.
- Client: `NEXT_PUBLIC_HTTP_SERVER` is the server's URL (default `http://localhost:4000`).

## Design

```mermaid
classDiagram
  class User {
    _id
    username
    password
    role: FRIEND | CREATIVE | ADMIN
    favoriteColor
    favoriteImage
    joined
    badges: string[]
    causes: string[]
  }
  class Donation {
    _id
    userId
    name
    amount
    date
  }
  class Fundraiser {
    id
    title
    description
    goal
    raised
    current
    url
  }
  class Product {
    _id
    title
    details
    driveLink
    cost
    image
    friend
  }
  class Issue {
    _id
    title
    subtitle
    medium
    synopsis
    cover
    pages
  }
  class Character {
    _id
    name
    backstory
    community
    image
  }
  User "1" --> "0..*" Donation : makes
  User "0..*" --> "0..*" Fundraiser : supports (causes)
  Fundraiser "1" --> "0..*" Donation : receives (Givebutter)
  Fundraiser "1" --> "0..*" Product : sells
```

Fundraiser is the external entity (Givebutter); the other classes live in `server/Kabizine/Database`.
