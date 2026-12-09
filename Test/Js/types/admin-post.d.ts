/**
 * Copyright (c) 2026. Volodymyr Hryvinskyi. All rights reserved.
 * Author: Volodymyr Hryvinskyi <volodymyr@hryvinskyi.com>
 * GitHub: https://github.com/hryvinskyi
 */

/*
 * The admin POST helper of the admin UI module, as narrowly as this module's scripts use it.
 */

declare module 'Hryvinskyi_AdminUi/js/admin-post' {
    /** What one POST came to; `json` is `undefined` when the body is not JSON */
    export type Reply =
        | { readonly kind: 'answered'; readonly status: number; readonly json: unknown }
        | { readonly kind: 'failed' }
        | { readonly kind: 'aborted' };

    /** Form fields as name and value pairs, the form key among them */
    export type Fields = ReadonlyArray<readonly [string, string]>;

    /** Posts the fields; the promise always resolves */
    export type Post = (url: string, fields: Fields, signal?: AbortSignal | null) => Promise<Reply>;

    /** What a page hands the helper: the browser's `fetch` and `AbortSignal`, and the deadline of each POST */
    export interface PostOptions {
        readonly fetch: (url: string, init: RequestInit) => Promise<Response>;
        readonly AbortSignal: { timeout(milliseconds: number): AbortSignal };
        readonly timeoutMs?: number | undefined;
    }

    export interface AdminPost {
        create(options: PostOptions): Post;
    }
}
