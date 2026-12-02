# Pizzeria

A full-stack pizza ordering application where users can browse pizzas, build a custom pizza by selecting ingredients, and manage their cart.

## Features

- Browse the pizza menu
- Add pizzas to the cart and adjust quantities
- Build a custom pizza by selecting ingredients
- View ingredient pricing
- Review cart items and order totals
- Confirm an order using Pay
- Clear the cart
- Reset cart and builder selections after payment or clearing the cart

## Tech Stack

**Frontend**

- React 19
- TypeScript
- Vite
- Bootstrap
- Bootstrap Icons
- React Router
- Axios

**Backend**

- Node.js
- Express 5
- TypeScript
- MongoDB
- Mongoose

## Project Structure

```text
Pizzeria/
├── client/    # React + TypeScript frontend
└── server/    # Express + TypeScript backend
```

## Prerequisites

- Node.js and npm
- MongoDB

## Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=3000
```

Create a `.env` file in the `client` directory:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Do not commit environment files containing private or sensitive values.

## Setup and Running

### 1. Start MongoDB

Make sure your MongoDB service is running.

### 2. Install and start the backend

From the project root:

```bash
cd server
npm install
npm run dev
```

The backend development script compiles the TypeScript code and runs `dist/server.js`. Nodemon watches the `src` directory for TypeScript changes.

### 3. Install and start the frontend

Open a separate terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available Scripts

### Client

Run these commands from the `client` directory.

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Type-check and build the frontend |
| `npm run lint`    | Run ESLint                        |
| `npm run preview` | Preview the production build      |

### Server

Run these commands from the `server` directory.

| Command        | Description                                               |
| -------------- | --------------------------------------------------------- |
| `npm run dev`  | Compile and run the backend in development mode           |
| `npm run seed` | Compile and run the database seed script                  |
| `npm test`     | Runs the placeholder test script; no tests are configured |

## API Endpoints

| Method | Endpoint       | Purpose                        |
| ------ | -------------- | ------------------------------ |
| `GET`  | `/pizzas`      | Retrieve the pizza menu        |
| `GET`  | `/ingredients` | Retrieve available ingredients |

The frontend uses Axios to communicate with the backend.

## Usage

1. Browse the available pizzas on the Order Pizza page.
2. Add pizzas to your cart and adjust quantities.
3. Use Build Your Pizza to select ingredients.
4. Review the cart and total amount.
5. Select Pay to confirm the order, or Clear to empty the cart.

## Notes

- The frontend API base URL is configured through `VITE_API_BASE_URL`.
- The backend uses MongoDB through Mongoose.
- Keep `node_modules`, build output, and environment files out of version control.
