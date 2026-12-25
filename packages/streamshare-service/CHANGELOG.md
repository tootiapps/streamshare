# Changelog

All notable changes to `@streamshare/service` will be recorded here.

## 1.0.3

### Patch Changes

- 2beefb5: Accept season zero for specials in season and episode results. Episode numbers still start at one. The service protocol remains at version 1.

## 1.0.2

### Patch Changes

- Replace the legacy package contents with the complete public service protocol
  v1 contracts, runtime validators, authentication lifecycle, compatibility
  metadata, documentation, and repository provenance.

## 1.0.1

- Define the explicit StreamShare service protocol v1 manifest and response contracts.
- Add runtime validation for manifests, results, navigation, playback variants, facets, and pagination.
- Add a device-code authentication contract with access-token renewal.
- Add a machine-readable application compatibility matrix.
