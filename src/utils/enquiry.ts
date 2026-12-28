export interface EnquiryPayload {
  submissionType: 'contact' | 'enrollment' | 'callback';
  fullName: string;
  phone: string;
  email?: string;
  city?: string;
  background?: string;
  program: string;
  message?: string;
  source: string;
  botcheck?: boolean;
}

export interface SubmissionSummary {
  submissionType: 'contact' | 'enrollment' | 'callback';
  fullName: string;
  phone: string;
  email?: string;
  program: string;
  submittedAt: string;
  mode?: string;
}

export const SUBMISSION_STORAGE_KEY = 'divyashakti_last_submission';

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D+/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export async function submitEnquiry(
  payload: EnquiryPayload,
): Promise<{ ok: boolean; error?: string; mode?: string }> {
  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
      mode?: string;
    } | null;

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error || 'Unable to submit your enquiry right now. Please try again.',
      };
    }

    return { ok: true, mode: data.mode };
  } catch {
    return {
      ok: false,
      error: 'Network error while submitting your enquiry. Please check your connection and try again.',
    };
  }
}
