#!/bin/bash
CSV_URL="https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv"
curl -s "$CSV_URL" | tail -n +2 > /tmp/properties.csv

while IFS=',' read -r title price location bedrooms bathrooms area type purpose description images; do
  # Skip header row and empty lines
  [[ "$title" == "Title" ]] && continue
  [[ -z "$title" ]] && continue
  
  # Create JSON object
  jq -n \
    --arg title "$title" \
    --arg price "$price" \
    --arg location "$location" \
    --arg bedrooms "$bedrooms" \
    --arg bathrooms "$bathrooms" \
    --arg area "$area" \
    --arg type "$type" \
    --arg purpose "$purpose" \
    --arg description "$description" \
    --arg images "$images" \
    '{title: $title, price: $price|tonumber, location: $location, bedrooms: $bedrooms|tonumber, bathrooms: $bathrooms|tonumber, area: $area|tonumber, type: $type, purpose: $purpose, description: $description, images: ($images | split(";")), status: "pending_review"}'
done < /tmp/properties.csv | jq -s '.' > /x/creftys/brands/ownit-ug/backend/broker_properties.json

echo "Imported properties from Google Form"
