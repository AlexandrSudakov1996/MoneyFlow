import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut
} from "firebase/auth";
import { auth } from "./config";

const provider = new GoogleAuthProvider();

function prefersRedirectAuth() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(max-width: 768px)").matches;
}

export async function loginWithGoogle() {
  if (!auth) {
    throw new Error("Firebase не настроен");
  }

  if (prefersRedirectAuth()) {
    await signInWithRedirect(auth, provider);
    return;
  }

  await signInWithPopup(auth, provider);
}

export async function registerWithEmail(email: string, password: string) {
  if (!auth) {
    throw new Error("Firebase не настроен");
  }

  await createUserWithEmailAndPassword(auth, email, password);
}

export async function loginWithEmail(email: string, password: string) {
  if (!auth) {
    throw new Error("Firebase не настроен");
  }

  await signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  if (!auth) {
    return;
  }

  await signOut(auth);
}
