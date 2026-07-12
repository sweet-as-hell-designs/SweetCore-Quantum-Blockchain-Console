/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, signOut } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.addScope('https://www.googleapis.com/auth/drive');
provider.addScope('https://www.googleapis.com/auth/docs');

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize auth state listener
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        // Clear if not in login flow
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Google Sign In Popup
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get access token from Google Auth');
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

// Logout
export const logoutUser = async () => {
  await signOut(auth);
  cachedAccessToken = null;
};

// Get current cached token
export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

// Google Drive: List files (specifically Documents)
export const listGoogleDriveFiles = async (accessToken: string) => {
  const q = encodeURIComponent("mimeType='application/vnd.google-apps.document'");
  const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType,createdTime,modifiedTime)&orderBy=modifiedTime%20desc`;
  
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to list files: ${res.status}`);
  }
  
  return res.json();
};

// Google Docs: Retrieve document detail
export const getGoogleDoc = async (accessToken: string, documentId: string) => {
  const url = `https://docs.googleapis.com/v1/documents/${documentId}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to retrieve Google Doc: ${res.status}`);
  }
  
  return res.json();
};

// Google Docs: Create a new Document
export const createGoogleDoc = async (accessToken: string, title: string) => {
  const url = 'https://docs.googleapis.com/v1/documents';
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ title })
  });
  
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to create Google Doc: ${res.status}`);
  }
  
  return res.json();
};

// Google Docs: Overwrite or update text in Document
export const updateGoogleDoc = async (accessToken: string, documentId: string, text: string, endIndex: number) => {
  const url = `https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`;
  const requests: any[] = [];
  
  // If document is not empty (endIndex > 2), delete the existing content first
  if (endIndex > 2) {
    requests.push({
      deleteContentRange: {
        range: {
          startIndex: 1,
          endIndex: endIndex - 1
        }
      }
    });
  }
  
  // Insert the new text content
  requests.push({
    insertText: {
      location: {
        index: 1
      },
      text: text
    }
  });
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ requests })
  });
  
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to update Google Doc: ${res.status}`);
  }
  
  return res.json();
};

// Google Docs: Extract raw text from structural elements
export function extractTextFromDoc(doc: any): string {
  if (!doc || !doc.body || !doc.body.content) return '';
  let text = '';
  for (const element of doc.body.content) {
    if (element.paragraph && element.paragraph.elements) {
      for (const el of element.paragraph.elements) {
        if (el.textRun && el.textRun.content) {
          text += el.textRun.content;
        }
      }
    }
  }
  return text;
}

// Google Docs: Get end index of a document
export function getDocEndIndex(doc: any): number {
  if (!doc || !doc.body || !doc.body.content) return 1;
  const content = doc.body.content;
  if (content.length === 0) return 1;
  const lastElement = content[content.length - 1];
  return lastElement.endIndex || 1;
}
