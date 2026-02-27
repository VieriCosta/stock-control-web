<<<<<<< HEAD
# StockControl Web

Frontend application for the StockControl system.

This project provides a user interface to manage products, raw materials, associations, and to calculate a production plan based on available stock.

---

## Tech Stack
=======
#  StockControl Web

Frontend application for the StockControl system.

Provides a user interface to manage products, raw materials, associations, and production planning.

---

##  Tech Stack
>>>>>>> 3657126 (docs: improve README and finalize frontend project)

- React
- TypeScript
- Vite
<<<<<<< HEAD
- CSS (custom styling)
- Fetch API

---

### Dashboard
- Overview of system data
- Quick access to key sections

### Products
- Create and list products
- View product details

### Raw Materials
- Create and manage raw materials
- Track stock quantities

### Associations
- Associate raw materials to products
- Define required quantity per product
- View available stock per material
- Calculate max production per material

### Production Plan
- Calculate production possibilities based on stock
- Display:
  - Product name
  - Quantity possible
  - Unit price
  - Total value
- Show total estimated revenue

---

## How Production Plan Works

The frontend consumes the backend endpoint:


GET /production-plan


Backend returns:

{
  "items": [
    {
      "productId": 1,
      "productName": "Table",
      "quantity": 10,
      "unitPrice": 350,
      "totalValue": 3500
    }
  ],
  "totalRevenue": 3500
}

The frontend renders this data dynamically and calculates totals.

--- 

### Installation

Clone the repository:

git clone https://github.com/YOUR_USERNAME/stockcontrol-web.git

Navigate to the project folder:

cd stockcontrol-web

Install dependencies:

npm install

Run development server:

npm run dev

Application will run at:

http://localhost:5173
Backend Requirement

This frontend requires the backend API running at:

http://localhost:8080

Backend repository:
stockcontrol-api

Project Structure
src/
 ├── pages/
 │    ├── Dashboard.tsx
 │    ├── Products.tsx
 │    ├── RawMaterials.tsx
 │    ├── Associations.tsx
 │    └── ProductionPlan.tsx
 ├── components/
 ├── services/
 └── styles/

---

### Author

Vieri Costa de Oliveira
=======
- CSS
- Cypress (E2E Testing)

---

##  Features

###  Products
- Create
- List
- Delete

###  Raw Materials
- Create
- List
- Delete
- Stock tracking

###  Associations
- Link raw materials to products
- Define required quantities
- Display available stock

###  Production Plan
- Load production simulation
- Display quantity per product
- Display total revenue

---

##  E2E Testing (Cypress)

To run Cypress:

```bash
npx cypress open
```

---

##  Running the Project

Clone repository:

```bash
git clone https://github.com/YOUR_USERNAME/stockcontrol-web.git
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🔌 Backend Requirement

Backend must be running at:

```
http://localhost:8080
```

---

##  Project Structure

```
src/
 ├── pages/
 ├── services/
 ├── components/
 └── styles/
```

---

##  Author

Vieri Costa de Oliveira

---

Developed as part of a technical challenge.
>>>>>>> 3657126 (docs: improve README and finalize frontend project)
