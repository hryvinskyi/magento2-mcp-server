/**
 * Copyright (c) 2026. Volodymyr Hryvinskyi. All rights reserved.
 * Author: Volodymyr Hryvinskyi <volodymyr@hryvinskyi.com>
 * GitHub: https://github.com/hryvinskyi
 */

/*
 * The type surface of the section switch of the MCP Server page, under the module id the admin's RequireJS loads it
 * by.
 */

declare module 'Hryvinskyi_McpServer/js/section-switch' {
    import type { Fields, PostOptions } from 'Hryvinskyi_AdminUi/js/admin-post';

    /** One listed section after the switch: whether it is off, and how many abilities it exposes */
    export interface SectionState {
        readonly code: string;
        readonly off: boolean;
        readonly exposed: number;
    }

    /** What became of the switch: the page's new state, the endpoint's refusal, or a failure; `aborted` is never shown */
    export type SwitchResult =
        | {
              readonly ok: true;
              readonly message: string;
              readonly exposed: number;
              readonly sections: readonly SectionState[];
          }
        | { readonly ok: false; readonly kind: 'refused'; readonly message: string }
        | { readonly ok: false; readonly kind: 'failed' | 'aborted' };

    /** Posts a switch form's fields to its action; the promise always resolves */
    export type SwitchSection = (url: string, fields: Fields, signal?: AbortSignal | null) => Promise<SwitchResult>;

    /** The module: `create` builds the switch function of one page */
    export interface SectionSwitchModule {
        create(options: PostOptions): SwitchSection;
    }
}
