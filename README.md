# Fruits

A small demo of a page talking to its own server: one screen that lists fruits
and lets you add a new one.

## What it does

- `backend/` — a small HTTP service with two endpoints:
  - `GET /fruits` — returns the current list.
  - `POST /fruits` — adds a fruit from a JSON body of `{ "name": "..." }`.
- `frontend/` — the page. It loads the list on open, posts a new fruit when the
  form is submitted, then refreshes the list.

The list is kept in memory on the server, so it starts empty and resets on every
restart. There is no database, no accounts, and no persistence.

## Running it

Start the server first, then start the page. Open the page's local address and
the server address stays fixed. The server only accepts requests from the page's
development address (`http://localhost:5173`), so keep both ports unchanged.

## Layout

```
backend/
  main.py             server, models, routes, in-memory store
frontend/
  src/App.tsx         page shell
  src/api/index.ts    client wired to the server address
  src/components/
    Fruits.tsx        loads the list, posts new fruits, renders the page
    AddFruitForm.tsx  input + submit button for a new fruit name
```

## Limitations

- Any name is accepted, including duplicates and blank-looking values.
- No delete, edit, search, or sorting.
- Errors are only logged to the browser console; the user sees nothing.
- No tests, no auth, no rate limiting — a learning/demo project.
