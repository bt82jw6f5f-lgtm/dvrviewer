const KEY = 'dvrviewer.authed';

export function isAuthed(): boolean {
  return localStorage.getItem(KEY) === '1';
}

export function login(): void {
  localStorage.setItem(KEY, '1');
}

export function logout(): void {
  localStorage.removeItem(KEY);
}
