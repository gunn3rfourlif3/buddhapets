#!/usr/bin/env bash
# Create the three Quiet Hours products in WooCommerce.
#
# WooCommerce is headless here: it owns price, stock and the cart, while all the
# marketing copy lives in apps/web/lib/content.ts. So these records carry a name,
# a slug and a price and nothing else — the slug is the join key the storefront
# looks up through the Store API (productIdBySlug).
#
# Without these records the storefront renders the product pages and Add to Cart
# fails with "This product isn't available to order yet". Run this BEFORE
# deploying the Quiet Hours commit.
#
# Idempotent: skips any product whose slug already exists.
#
#   cd ~/buddhapets/infra && bash create-quiet-hours.sh
set -euo pipefail

wp() { docker compose run --rm -T wpcli wp "$@" </dev/null; }

create() {
  local slug="$1" name="$2" price="$3"
  local existing
  existing=$(wp post list --post_type=product --name="$slug" --field=ID --format=ids | tr -d '\r')
  if [ -n "$existing" ]; then
    echo "  = $slug already exists (ID $existing) — leaving it alone"
    return
  fi
  local id
  id=$(wp wc product create \
        --name="$name" \
        --slug="$slug" \
        --type=simple \
        --regular_price="$price" \
        --status=publish \
        --catalog_visibility=visible \
        --manage_stock=false \
        --stock_status=instock \
        --user=1 \
        --porcelain | tr -d '\r')
  echo "  + $slug created (ID $id) at R$price"
}

echo "Creating Quiet Hours products..."
create low-light-felt-cave        "Low Light Felt Cave"        799
create quiet-work-puzzle-feeder   "Quiet Work Puzzle Feeder"   799
create level-ground-feeding-stand "Level Ground Feeding Stand" 1299

echo
echo "Verifying through the Store API (what the storefront actually reads)..."
for slug in low-light-felt-cave quiet-work-puzzle-feeder level-ground-feeding-stand; do
  found=$(curl -s "https://cms.buddhapets.co.za/wp-json/wc/store/v1/products/?slug=$slug" \
          | grep -o "\"slug\":\"$slug\"" | head -1)
  if [ -n "$found" ]; then echo "  ok  $slug"; else echo "  FAIL $slug — not visible to the Store API"; fi
done
