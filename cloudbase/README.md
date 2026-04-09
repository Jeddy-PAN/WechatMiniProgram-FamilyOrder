# CloudBase Seed Guide

Env ID: `cloud1-8g6v5y9sfb21ad2a`

This directory contains sample seed data for the first CloudBase setup of this project.

## Collections

Create these collections in CloudBase:

1. `users`
2. `families`
3. `familyMembers`
4. `menuCategories`
5. `menuProducts`
6. `orders`

## Import files

The sample files are under `cloudbase/seed/`:

- `families.json`
- `menuCategories.json`
- `menuProducts.json`
- `orders.json`

Create `users` and `familyMembers` as empty collections. They are populated automatically by the `bootstrapUserContext` cloud function when real WeChat users enter the mini program.

## File format

These files use JSON Lines format:

- one document per line
- each line is a complete JSON object
- do not wrap the file in `[]`

This format is more compatible with CloudBase database import.

## Recommended import path

Prefer the CloudBase web console instead of the WeChat Developer Tools plugin if the IDE reports bucket or import-state errors.

CloudBase console:

- https://tcb.cloud.tencent.com/

## Import steps

1. Open the CloudBase console and switch to environment `cloud1-8g6v5y9sfb21ad2a`.
2. Open `Database`.
3. Create the six collections listed above.
4. Import `families.json`, `menuCategories.json`, `menuProducts.json`, and `orders.json`.
5. Leave `users` and `familyMembers` empty.

## Suggested order

1. `families`
2. `menuCategories`
3. `menuProducts`
4. `orders`

## Notes

- Keep exactly one initial family document. Set `ownerUserId` to an empty string and `memberCount` to `0`.
- The first real WeChat user becomes the owner automatically.
- Later real users are created in `users` and added to `familyMembers` automatically through the same bootstrap cloud function.
- The sample menu data follows the no-price rule and uses `recipeText` for ingredients and cooking steps.
- Order documents store member and menu snapshots so historical orders stay stable after later edits.
