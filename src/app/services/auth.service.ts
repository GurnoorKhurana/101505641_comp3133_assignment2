import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { Router } from '@angular/router';
import { LOGIN, SIGNUP } from '../graphql/queries';

export interface AuthUser {
  _id: string;
  username: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(this.loadUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private apollo: Apollo, private router: Router) {}

  private loadUser(): AuthUser | null {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  }

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  get currentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  login(username_or_email: string, password: string) {
    return this.apollo.query<{ login: { token: string; user: AuthUser } }>({
      query: LOGIN,
      variables: { username_or_email, password },
      fetchPolicy: 'no-cache'
    });
  }

  setSession(token: string, user: AuthUser): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  signup(username: string, email: string, password: string) {
    return this.apollo.mutate<{ signup: AuthUser }>({
      mutation: SIGNUP,
      variables: { username, email, password }
    });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.apollo.client.clearStore();
    this.router.navigate(['/login']);
  }
}
