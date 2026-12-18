-- PostgreSQL: pehle pgAdmin/psql mein ye ek baar chalayein:
-- CREATE DATABASE apexhealth;
-- phir apexhealth database connect karke neeche wala chalayein.

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);