import { config } from '@/config';

interface RequestConfig {
  params?: object;
  headers?: HeadersInit;
}

interface ApiOptions {
  baseURL: string;
  apiKey: string;
}

interface ApiResponseBody {
  status?: string;
  message?: string;
}

class Api {
  private readonly baseURL: string;
  private readonly apiKey: string;

  constructor({ baseURL, apiKey }: ApiOptions) {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
  }

  private async request<T>(
    method: string,
    endpoint: string,
    requestConfig?: RequestConfig,
    body?: unknown,
  ): Promise<T> {
    const url = new URL(endpoint, this.baseURL);

    url.searchParams.set('apiKey', this.apiKey);

    for (const [key, value] of Object.entries(requestConfig?.params ?? {})) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }

    const headers = new Headers(requestConfig?.headers);

    if (body !== undefined && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const data = (await response.json().catch(() => null)) as ApiResponseBody | null;

    if (!response.ok || data?.status === 'error') {
      throw new Error(data?.message ?? 'Request failed');
    }

    return data as T;
  }

  get<T>(endpoint: string, requestConfig?: RequestConfig) {
    return this.request<T>('GET', endpoint, requestConfig);
  }

  post<T>(endpoint: string, body?: unknown, requestConfig?: RequestConfig) {
    return this.request<T>('POST', endpoint, requestConfig, body);
  }

  put<T>(endpoint: string, body?: unknown, requestConfig?: RequestConfig) {
    return this.request<T>('PUT', endpoint, requestConfig, body);
  }

  patch<T>(endpoint: string, body?: unknown, requestConfig?: RequestConfig) {
    return this.request<T>('PATCH', endpoint, requestConfig, body);
  }

  delete<T>(endpoint: string, requestConfig?: RequestConfig) {
    return this.request<T>('DELETE', endpoint, requestConfig);
  }
}

export const api = new Api({
  baseURL: config.api_baseurl,
  apiKey: config.api_key,
});