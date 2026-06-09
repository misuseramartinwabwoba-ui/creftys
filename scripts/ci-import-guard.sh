#!/bin/bash
cd "$(dirname "$0")/.."
node scripts/ci/boundary-check.cjs
