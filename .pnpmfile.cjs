'use strict';

/**
 * @hey-api/openapi-ts still needs the TypeScript 6 JS compiler API.
 * pnpm parent>child overrides do not re-bind a peer already satisfied by the
 * workspace root (typescript@7.1.2 matches `>=6.0.0`). Drop the peer and pin
 * typescript as a real dependency so only this package gets TS 6.
 * Remove with the workspace override once https://github.com/hey-api/hey-api/issues/3182 ships.
 *
 * @param {Record<string, unknown>} pkg
 */
function readPackage(pkg) {
  if (pkg.name !== '@hey-api/openapi-ts') {
    return pkg;
  }

  const dependencies = {
    ...pkg.dependencies,
    typescript: 'npm:@typescript/typescript6@6.0.2',
  };
  const peerDependencies = { ...pkg.peerDependencies };
  delete peerDependencies.typescript;

  return {
    ...pkg,
    dependencies,
    peerDependencies,
  };
}

module.exports = {
  hooks: { readPackage },
};
