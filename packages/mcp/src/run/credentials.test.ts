/**
 * Tests for the run_script credential check.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { UserInputError } from '../errors.js';
import { clearVerifiedCredentials, verifyCredentials } from './credentials.js';

const credentials = { organizationId: 'org', apiToken: 'token' };
const respond = (status: number) => async () =>
  new Response(JSON.stringify(status === 200 ? { data: [] } : { errors: [{ detail: 'no' }] }), {
    status,
  });

describe('verifyCredentials', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    clearVerifiedCredentials();
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('accepts credentials that the API accepts, and remembers them for a time', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    fetchMock.mockImplementation(respond(200));
    await verifyCredentials(credentials);
    await verifyCredentials(credentials);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    vi.setSystemTime(Date.now() + 5 * 60 * 1000 + 1);
    await verifyCredentials(credentials);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('does not reuse the result of another token or organization', async () => {
    fetchMock.mockImplementation(respond(200));
    await verifyCredentials(credentials);
    fetchMock.mockImplementation(respond(401));
    await expect(verifyCredentials({ ...credentials, apiToken: 'other' })).rejects.toThrow(
      UserInputError,
    );
    await expect(verifyCredentials({ ...credentials, organizationId: 'other' })).rejects.toThrow(
      UserInputError,
    );
  });

  it.each([401, 403])('rejects credentials on a %i, and does not remember them', async (status) => {
    fetchMock.mockImplementation(respond(status));
    await expect(verifyCredentials(credentials)).rejects.toThrow('valid Productive credentials');
    await expect(verifyCredentials(credentials)).rejects.toThrow('valid Productive credentials');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('rejects the call when the API does not answer correctly', async () => {
    fetchMock.mockImplementation(respond(500));
    await expect(verifyCredentials(credentials)).rejects.toThrow('could not check');
    fetchMock.mockRejectedValue(new Error('network'));
    await expect(verifyCredentials(credentials)).rejects.toThrow('could not check');
  });
});
