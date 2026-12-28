import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../environments/environment';
import { AuthResource } from '../services/resources/auth.resource';
import { JwtInterceptor } from './jwt.interceptor';

describe('JwtInterceptor', () => {
  const header = (url: string): string | null => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
      ],
    });
    spyOn(AuthResource, 'getToken').and.returnValue('abc');
    TestBed.inject(HttpClient).get(url).subscribe();
    return TestBed.inject(HttpTestingController).expectOne(url).request.headers.get('Authorization');
  };

  it('should send the token to the API', () => {
    expect(header(`${environment.basePath}api/v1/snippet/`)).toBe('Token abc');
  });

  it('should not send the token to other hosts', () => {
    expect(header('https://example.com/data.json')).toBeNull();
  });
});
