import { config } from '@/config';

interface RequestConfig {
  params?: Record<string, string>;
  headers?: HeadersInit;
};

class Api {
  private baseURL: string;
  private apiKey: string;

  constructor(config: { baseURL: string; apiKey: string }) {
    this.baseURL = config.baseURL;
    this.apiKey = config.apiKey;
  }

  private async request<T>(
    method: string,
    endpoint: string,
    config?: RequestConfig,
    body?: unknown
  ): Promise<T> {
    const url = new URL(endpoint, this.baseURL);

    url.searchParams.set('apiKey', this.apiKey);

    if (config?.params) {
      Object.entries(config.params).forEach(([key, value]) => {
        url.searchParams.set(key, value);
      });
    }

    const response = await fetch(url, {
      method,
      headers: {
        ...(body !== undefined && {
          'Content-Type': 'application/json',
        }),
        ...config?.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || data?.status === 'error') {
      throw new Error(data?.message || 'Request failed');
    }

    return data as T;
  }

  get<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>('GET', endpoint, config);
  }

  async post<T>(
    endpoint: string,
    body?: unknown,
    config?: RequestConfig
  ) {
    return await this.request<T>('POST', endpoint, config, body);
  }

  put<T>(
    endpoint: string,
    body?: unknown,
    config?: RequestConfig
  ) {
    return this.request<T>('PUT', endpoint, config, body);
  }

  patch<T>(
    endpoint: string,
    body?: unknown,
    config?: RequestConfig
  ) {
    return this.request<T>('PATCH', endpoint, config, body);
  }

  delete<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>('DELETE', endpoint, config);
  }
}

export const api = new Api({
  baseURL: config.api_baseurl,
  apiKey: config.api_key
})