import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client/core';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
    provideApollo(() => {
      const httpLink = inject(HttpLink);

      const authLink = new ApolloLink((operation, forward) => {
        const token = localStorage.getItem('token');
        operation.setContext(({ headers = {} }: { headers: Record<string, string> }) => ({
          headers: {
            ...headers,
            ...(token ? { authorization: `Bearer ${token}` } : {})
          }
        }));
        return forward(operation);
      });

      return new ApolloClient({
        link: ApolloLink.from([authLink, httpLink.create({ uri: environment.graphqlUrl })]),
        cache: new InMemoryCache()
      });
    })
  ]
};
