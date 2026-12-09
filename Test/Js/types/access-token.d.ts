/**
 * Copyright (c) 2026. Volodymyr Hryvinskyi. All rights reserved.
 * Author: Volodymyr Hryvinskyi <volodymyr@hryvinskyi.com>
 * GitHub: https://github.com/hryvinskyi
 */

/*
 * The access token of the MCP Server page, as narrowly as the checked scripts use it.
 */

declare module 'Hryvinskyi_McpServer/js/access-token' {
    /** A token in the form a Bearer header allows, or why the text is not one */
    export type ParsedToken =
        | { readonly ok: true; readonly token: string }
        | { readonly ok: false; readonly reason: 'empty' | 'format' };

    export interface AccessToken {
        parse(text: unknown): ParsedToken;
    }
}
