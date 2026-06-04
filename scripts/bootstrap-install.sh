#!/usr/bin/env bash

echo "🧠 Creftys Install Guardian Starting..."

rm -rf node_modules pnpm-lock.yaml

pnpm store prune

pnpm install \
  --prefer-offline \
  --network-concurrency 1 \
  --fetch-retries 10 \
  --fetch-timeout 600000

echo "✅ Install Complete + Stable Cache Built"