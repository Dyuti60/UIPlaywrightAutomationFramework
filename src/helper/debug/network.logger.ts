import { Page, Request, Response } from 'playwright';

type FailedRequest = {
  url: string;
  method: string;
  status?: number;
  requestHeaders?: Record<string, string>;
  requestBody?: string | null;
  curl?: string;
};

class NetworkLogger {
  private static failedRequests: FailedRequest[] = [];
  private static requestMap = new Map<string, Request>();

  static init(page: Page) {
    // Capture outgoing requests
    page.on('request', (request: Request) => {
      this.requestMap.set(request.url(), request);
    });

    // Capture failed responses
    page.on('response', async (response: Response) => {
      const status = response.status();

      if (status >= 400) {
        const request = response.request();

        const headers = request.headers();
        const body = request.postData();

        const failed: FailedRequest = {
          url: request.url(),
          method: request.method(),
          status,
          requestHeaders: headers,
          requestBody: body,
          curl: this.buildCurl(request)
        };

        this.failedRequests.push(failed);
      }
    });
  }

  static getFailedRequests() {
    return this.failedRequests;
  }

  static clear() {
    this.failedRequests = [];
    this.requestMap.clear();
  }

  // 🔥 Build real curl command
  private static buildCurl(request: Request): string {
    let curl = `curl -X ${request.method()} '${request.url()}'`;

    const headers = request.headers();
    for (const [key, value] of Object.entries(headers)) {
      curl += ` \\\n  -H '${key}: ${value}'`;
    }

    const body = request.postData();
    if (body) {
      curl += ` \\\n  --data '${body.replace(/'/g, `'\\''`)}'`;
    }

    return curl;
  }
}

export default NetworkLogger;
