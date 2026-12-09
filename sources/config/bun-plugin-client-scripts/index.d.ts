import { type BunPlugin } from "bun";
export declare function loadClientScriptPatterns(): Promise<string[]>;
export declare function loadExternalDependencies(): Promise<string[]>;
export declare function discoverClientScripts(patterns: string[]): Promise<string[]>;
export declare function buildClientScripts(entrypoints: string[], outdir: string, options?: {
    minify?: boolean;
    sourcemap?: "external" | "inline" | "none";
    external?: string[];
    plugins?: BunPlugin[];
}): Promise<void>;
