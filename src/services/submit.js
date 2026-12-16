/**
 * Posts multipart client capture data to the Metamorphosys API.
 * Configured via Vite env: VITE_API_BASE_URL, VITE_FORM_SUBMIT_SECRET.
 */
export async function submitClientCapture(payload) {
  const rawBase = (import.meta.env.VITE_API_BASE_URL?.trim() ||
    (import.meta.env.DEV ? 'http://localhost:3001/api' : '')).replace(/\/+$/, '');
  const isRemoteHost =
    typeof window !== 'undefined' &&
    !/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname);
  const apiBase =
    import.meta.env.PROD && isRemoteHost && /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(\/|$)/i.test(rawBase)
      ? ''
      : rawBase;
  const secret = import.meta.env.VITE_FORM_SUBMIT_SECRET?.trim();

  if (!apiBase || !secret) {
    throw new Error('The demo form is not configured. Please contact our team to request a demo.');
  }

  const signal = AbortSignal.timeout(45_000);
  let response;
  let data;
  try {
    response = await fetch(apiBase + '/clients/submit', {
      method: 'POST',
      headers: { 'X-Form-Secret': secret },
      body: payload,
      signal,
    });

    if (response.status === 204) return {};
    data = await response.json().catch((error) => {
      if (signal.aborted) throw error;
      return null;
    });
  } catch (error) {
    throw new Error(signal.aborted
      ? 'The request timed out. Please check your connection and try again.'
      : 'Could not reach the demo service. Please check your connection and try again.',
    { cause: error });
  }

  if (!response.ok || data?.success === false) {
    const detail = typeof data?.error === 'string' ? data.error.trim() : '';
    throw new Error(detail || 'The demo request failed (' + response.status + '). Please try again.');
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('We could not confirm that your demo request was received. Please try again.');
  }
  return data;
}
