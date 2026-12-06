import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {
  collection,
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const firebase = initializeApp({
  apiKey: 'AIzaSyAixCmrUuZ-6sx02pt2ojfD9qN9bOR9aRE',
  authDomain: 'manaka-cake.firebaseapp.com',
  projectId: 'manaka-cake',
  storageBucket: 'manaka-cake.firebasestorage.app',
  messagingSenderId: '59951414663',
  appId: '1:59951414663:web:8f7e55a818869458e02722'
});

const db = getFirestore(firebase);
const auth = getAuth(firebase);
const state = doc(db, 'staff', 'workspace');
const menu = doc(db, 'public', 'menu');
const orders = collection(db, 'orders');

export const owner = '20139coumJYkf2hPGcwxxyEJbLl1';

export const session = callback => onAuthStateChanged(auth, callback);
export const login = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);
export const logout = () => signOut(auth);

export const getMenu = async () => (await getDoc(menu)).data();
export const watchOrders = (callback, error) =>
  onSnapshot(orders, callback, error);
export const watchState = (callback, error) =>
  onSnapshot(state, callback, error);

export const newOrderId = () => 'MC-' + doc(orders).id;

export const submitRequest = (id, request) =>
  setDoc(doc(orders, id), {
    ...request,
    submittedAt: serverTimestamp()
  });

export async function saveWorkspace(
  workspace,
  revision,
  { order, menuData } = {}
) {
  const orderRef = order ? doc(orders, order.id) : null;

  return runTransaction(db, async transaction => {
    const current = await transaction.get(state);
    const currentOrder = orderRef ? await transaction.get(orderRef) : null;
    const savedOrderRevision = currentOrder?.exists()
      ? (currentOrder.data().revision ?? 0)
      : null;

    if (
      (current.data()?.revision ?? 0) !== revision ||
      (order && savedOrderRevision !== order.revision)
    ) {
      throw new Error(
        'Another session updated these records. Reopen the order or form and try again.'
      );
    }

    const nextRevision = revision + 1;
    transaction.set(state, { ...workspace, revision: nextRevision });

    if (menuData) {
      transaction.set(menu, menuData);
    }

    if (order) {
      transaction.set(orderRef, {
        ...order,
        revision: (order.revision ?? 0) + 1
      });
    }

    return nextRevision;
  });
}
