#!/usr/bin/env bash
set -e
cd "$(dirname "$0")/claims-backend"
mvn spring-boot:run
