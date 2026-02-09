# Energy Ingestion Backend (NestJS)

## Overview

This service ingests telemetry data from smart meters and EV vehicles and provides analytics on energy efficiency.
The system stores both historical readings and the latest state of each device to support fast queries and reporting.

---

## Tech Stack

* NestJS (TypeScript)
* PostgreSQL
* TypeORM

---

## Features

* Polymorphic ingestion API (meter + vehicle)
* History tables for long-term analytics
* Live tables for latest device state
* Upsert logic for fast dashboard queries
* 24-hour performance analytics

---

## Database Design

### History Tables

Store all telemetry readings:

* meter_history
* vehicle_history

Used for analytics and reporting.

### Live Tables

Store latest state only:

* meter_live
* vehicle_live

Updated using upsert for fast reads.

---

## APIs

### POST /ingest

Ingest meter or vehicle data.

Meter payload:

```json
{
  "meterId": "m1",
  "kwhConsumedAc": 10,
  "voltage": 220,
  "timestamp": "2026-02-09T10:00:00"
}
```

Vehicle payload:

```json
{
  "vehicleId": "v1",
  "soc": 60,
  "kwhDeliveredDc": 12,
  "batteryTemp": 35,
  "timestamp": "2026-02-09T10:00:00"
}
```

---

### GET /v1/analytics/performance/:vehicleId

Returns last-24-hour summary:

* total AC energy
* total DC energy
* efficiency ratio
* average battery temperature

Example response:

```json
{
  "vehicleId": "v1",
  "totalAc": 40,
  "totalDc": 36,
  "efficiency": 0.9,
  "avgTemp": 35
}
```

---

## Run Locally

```
npm install
npm run start
```

Server:

```
http://localhost:3000
```

---

## Design Notes

* History tables use append-only writes for analytics.
* Live tables use upsert for current state.
* Analytics queries use a 24-hour window to avoid full table scans.
