// Minimal surface used by the demo. The rest of the portfolio still uses @types/node 20.
declare module "node:sqlite" {
  type SqlParameter = string | number | null;

  export class DatabaseSync {
    constructor(location: string);
    exec(sql: string): void;
    prepare(sql: string): {
      run(...params: SqlParameter[]): unknown;
      all(...params: SqlParameter[]): unknown[];
    };
    close(): void;
  }
}
