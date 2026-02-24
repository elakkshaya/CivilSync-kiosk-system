# CivicSync System Architecture

## Overview

CivicSync follows a three-tier architecture:

1. Frontend (Kiosk Interface)
2. Backend (API & Business Logic)
3. Database (PostgreSQL)

## Data Flow

User → Kiosk UI → API Gateway → Backend Services → Database

## Deployment Model

Hybrid Model:
- Cloud hosted backend
- Local kiosk frontend