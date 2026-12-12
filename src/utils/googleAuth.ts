import { getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { buildRawGmailMessage, type GmailMessagePayload } from './portfolioLogic';

export const SCOPES = ['https://www.googleapis.com/auth/gmail.send'] as const;

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}
provider.setCustomParameters({ prompt: 'select_account' });

// Keep access token strictly in memory (never localStorage or sessionStorage).
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export interface VerifiedSender {
  email: string;
  displayName: string;
  photoURL: string | null;
}

export function initGoogleAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
}

export async function signInWithGoogleForEmail(): Promise<{
  sender: VerifiedSender;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain Gmail send authorization from Google.');
    }

    const email = result.user.email;
    if (!email) {
      throw new Error('Your Google account did not return a verified email address.');
    }

    cachedAccessToken = credential.accessToken;
    return {
      sender: {
        email,
        displayName: result.user.displayName || '',
        photoURL: result.user.photoURL || null,
      },
      accessToken: cachedAccessToken,
    };
  } finally {
    isSigningIn = false;
  }
}

export function getCachedAccessToken(): string | null {
  return cachedAccessToken;
}

export async function signOutGoogle(): Promise<void> {
  cachedAccessToken = null;
  await auth.signOut();
}

export class GmailAuthExpiredError extends Error {
  constructor(message = 'Your Google verification session expired. Please sign in again.') {
    super(message);
    this.name = 'GmailAuthExpiredError';
  }
}

export async function sendVerifiedGmailMessage(
  payload: GmailMessagePayload
): Promise<{ id: string; threadId?: string }> {
  const token = getCachedAccessToken();
  if (!token) {
    throw new GmailAuthExpiredError();
  }

  const raw = buildRawGmailMessage(payload);
  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw }),
  });

  if (response.status === 401 || response.status === 403) {
    cachedAccessToken = null;
    throw new GmailAuthExpiredError(
      'Gmail permission expired or was not granted. Please sign in with Google again and allow sending email.'
    );
  }

  if (!response.ok) {
    let errorDetail = `Gmail delivery failed (${response.status}).`;
    try {
      const errorJson = (await response.json()) as { error?: { message?: string } };
      if (errorJson?.error?.message) {
        errorDetail = errorJson.error.message;
      }
    } catch {
      // Fall back to status detail
    }
    throw new Error(errorDetail);
  }

  return (await response.json()) as { id: string; threadId?: string };
}
