/**
 * Credential check for the `run_script` tool.
 *
 * The HTTP transport only decodes the bearer token: the Productive API is what
 * rejects a wrong one. A script can run without any API call, so its
 * credentials are checked here before the sandbox starts.
 */

import { ProductiveApi, ProductiveApiError } from '@studiometa/productive-api';
import { createHash } from 'node:crypto';

import type { ProductiveCredentials } from '../auth.js';

import { UserInputError } from '../errors.js';

/** How long accepted credentials are trusted without a new check. */
const TTL_MS = 5 * 60 * 1000;
const MAX_ENTRIES = 1000;

/** Accepted credentials: a hash, never the token, and its expiry. */
const accepted = new Map<string, number>();

export type CredentialsVerifier = (credentials: ProductiveCredentials) => Promise<void>;

/** Forget every accepted credential (for testing). */
export function clearVerifiedCredentials(): void {
  accepted.clear();
}

/**
 * Check credentials against the Productive API with one small read.
 *
 * Fails closed: any API error rejects the call. Only accepted credentials are
 * remembered, so a rejected token is checked again each time.
 */
export const verifyCredentials: CredentialsVerifier = async (credentials) => {
  const baseUrl = process.env.PRODUCTIVE_BASE_URL;
  const key = createHash('sha256')
    .update(JSON.stringify([baseUrl, credentials.organizationId, credentials.apiToken]))
    .digest('hex');
  const now = Date.now();
  const expiry = accepted.get(key);
  if (expiry !== undefined && expiry > now) return;
  accepted.delete(key);

  const api = new ProductiveApi({
    config: {
      apiToken: credentials.apiToken,
      organizationId: credentials.organizationId,
      userId: credentials.userId,
      baseUrl,
    },
  });

  try {
    await api.getPeople({ perPage: 1 });
  } catch (error) {
    if (
      error instanceof ProductiveApiError &&
      (error.statusCode === 401 || error.statusCode === 403)
    ) {
      throw new UserInputError('run_script needs valid Productive credentials.', [
        'Check the organization ID and the API token, then connect again.',
      ]);
    }
    throw new Error('run_script could not check the Productive credentials. Try again later.', {
      cause: error,
    });
  }

  // Maps keep insertion order: the first key is the oldest.
  if (accepted.size >= MAX_ENTRIES) {
    const oldest = accepted.keys().next().value;
    if (oldest !== undefined) accepted.delete(oldest);
  }
  accepted.set(key, now + TTL_MS);
};
