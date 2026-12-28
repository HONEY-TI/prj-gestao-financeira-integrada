import { TestBed } from '@angular/core/testing';
import { TokenStorageService } from '..';

describe('TokenStorageService', () => {
  let service: TokenStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenStorageService);
    sessionStorage.clear();
    localStorage.clear();
    document.cookie = '_gi_refresh_token=; path=/; max-age=0';
    document.cookie = 'refresh-token=; path=/; max-age=0';
    document.cookie = '%40refresh-token=; path=/; max-age=0';
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should save and get access token', () => {
    service.saveAccessToken('access123');
    const token = service.getAccessToken();
    expect(token).toBe('access123');
    expect(localStorage.getItem('@access-token')).toBe('access123');
  });

  it('should overwrite access token', () => {
    service.saveAccessToken('oldToken');
    service.saveAccessToken('newToken');
    const token = service.getAccessToken();
    expect(token).toBe('newToken');
    expect(localStorage.getItem('@access-token')).toBe('newToken');
  });

  it('should save and get refresh token', () => {
    service.saveRefreshToken('refresh123');
    const token = service.getRefreshToken();
    expect(token).toBe('refresh123');
    expect(document.cookie).toContain('_gi_refresh_token=refresh123');
  });

  it('should read refresh tokens persisted under the previous cookie name', () => {
    document.cookie = 'refresh-token=legacy-refresh123; path=/';

    expect(service.getRefreshToken()).toBe('legacy-refresh123');
  });

  it('should clear session and remove refresh token', () => {
    service.saveAccessToken('access123');
    service.saveRefreshToken('refresh123');
    service.clear();
    expect(service.getAccessToken()).toBeNull();
    expect(service.getRefreshToken()).toBeNull();
    expect(localStorage.getItem('@access-token')).toBeNull();
    expect(service.getRefreshToken()).toBeNull();
  });

  it('should leave the independent theme cookie untouched when clearing tokens', () => {
    document.cookie = '_gi_theme=dark; path=/';
    service.saveAccessToken('access123');
    service.saveRefreshToken('refresh123');

    service.clear();

    expect(service.getAccessToken()).toBeNull();
    expect(service.getRefreshToken()).toBeNull();
    expect(document.cookie).toContain('_gi_theme=dark');
  });

  it('should sign out and clear stored tokens', () => {
    service.saveAccessToken('access123');
    service.saveRefreshToken('refresh123');
    service.signOut();
    expect(service.getAccessToken()).toBeNull();
    expect(service.getRefreshToken()).toBeNull();
  });
});
