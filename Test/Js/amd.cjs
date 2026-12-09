/**
 * Copyright (c) 2026. Volodymyr Hryvinskyi. All rights reserved.
 * Author: Volodymyr Hryvinskyi <volodymyr@hryvinskyi.com>
 * GitHub: https://github.com/hryvinskyi
 */

'use strict';

/**
 * Loads one of the module's AMD files in Node, with the modules it asks for
 *
 * An id of this module resolves to its own scripts. An id of another module it requires, `Hryvinskyi_<Module>/js/…`,
 * resolves to that module's admin scripts beside this one, where the modules sit side by side as in `app/code`.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '../../view/adminhtml/web/js');
const PREFIX = 'Hryvinskyi_McpServer/js/';
const SIBLING = /^Hryvinskyi_(\w+)\/js\/(.+)$/;

/**
 * The file of a module id
 *
 * @param {string} id
 * @returns {string}
 */
function fileOf(id) {
    const sibling = id.startsWith(PREFIX) ? null : SIBLING.exec(id);

    if (sibling) {
        return path.resolve(__dirname, '../../..', sibling[1], 'view/adminhtml/web/js', sibling[2] + '.js');
    }

    return path.join(ROOT, (id.startsWith(PREFIX) ? id.slice(PREFIX.length) : id) + '.js');
}

/**
 * @param {string} id e.g. "Hryvinskyi_McpServer/js/connection-card"
 * @returns {*} What the module's factory returns
 */
function load(id) {
    const file = fileOf(id);
    let exported;

    vm.runInNewContext(fs.readFileSync(file, 'utf8'), {
        define: (deps, factory) => {
            exported = factory(...deps.map(load));
        },
        AbortController,
        WeakSet,
        Map,
        Error
    }, {filename: file});

    return exported;
}

module.exports = {load};
