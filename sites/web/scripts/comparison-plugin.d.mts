export declare function comparisonPlugin(): {
  name: string;
  resolveId(name: string): string | undefined;
  load(name: string): Promise<string | undefined>;
};
