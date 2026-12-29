interface NodeRequire {
  context(
    path: string,
    recursive?: boolean,
    filter?: RegExp,
    mode?: 'sync' | 'eager' | 'weak' | 'lazy' | 'lazy-once'
  ): {
    keys(): string[];
    (id: string): unknown;
  };
}
