/**
 * Copyright (c) 2026. Volodymyr Hryvinskyi. All rights reserved.
 * Author: Volodymyr Hryvinskyi <volodymyr@hryvinskyi.com>
 * GitHub: https://github.com/hryvinskyi
 */

/*
 * The type surface of the token request of the MCP Server page, under the module id the admin's RequireJS loads it by.
 */

declare module 'Hryvinskyi_McpServer/js/token-request' {
    import type { PostOptions } from 'Hryvinskyi_AdminUi/js/admin-post';

    /** The integration's token, or why there is none; `aborted` is never shown */
    export type TokenResult =
        | { readonly ok: true; readonly token: string }
        | { readonly ok: false; readonly kind: 'refused' | 'failed' | 'aborted' };

    /** What the page hands the module: the POST helper's options, the endpoint and the admin's form key */
    export interface TokenRequestOptions extends PostOptions {
        readonly url: string;
        readonly formKey: string;
    }

    /** Fetches the token of one integration; the promise always resolves */
    export type TokenRequest = (integrationId: string | number, signal?: AbortSignal | null) => Promise<TokenResult>;

    /** The module: `create` builds the request function of one page */
    export interface TokenRequestModule {
        create(options: TokenRequestOptions): TokenRequest;
    }
}
