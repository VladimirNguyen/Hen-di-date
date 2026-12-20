declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    DATE_MAIL?: string;
    PUBLIC_FORM_ID?: string;
    BUCKET?: R2Bucket;
  }
}
