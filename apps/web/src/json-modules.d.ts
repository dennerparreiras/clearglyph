declare module '*.json' {
  const value: Record<string, unknown>;
  export default value;
}

declare module '@shared/contracts/filename-cases.json' {
  const value: {
    cases: Array<{ id: string; input: string; expectedBase: string }>;
  };
  export default value;
}
