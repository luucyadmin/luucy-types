declare namespace data {
    /**
     * Value type of an attribute item
     *
     * - `STRING`, `MULTILINE`, `DATE`: `string`
     * - `LINK`: `string`, a JSON list of `{ label, link }` objects, where every `link` is an http or https URL
     *   (e.g. `[{"label":"Plan","link":"https://example.com/plan.pdf"}]`). A plain URL is rejected.
     * - `NUMBER`: `number`
     * - `BOOLEAN`: `boolean`
     * - `SELECT_SINGLE`: `string` (one of the item's `options`)
     * - `SELECT_MULTI`: `string[]` (subset of the item's `options`)
     */
    type AttributeType = 'STRING' | 'MULTILINE' | 'NUMBER' | 'SELECT_SINGLE' | 'SELECT_MULTI' | 'LINK' | 'DATE' | 'BOOLEAN';

    /**
     * Value of an attribute item. `null` when the value is not set.
     */
    type AttributeValue = string | number | string[] | boolean | null;

    /**
     * One item (field) of an attribute template
     */
    interface AttributeTemplateItem {
        /**
         * Unique id of the item
         */
        readonly id: number;

        /**
         * Name of the item
         */
        readonly name: string;

        /**
         * Value type of the item
         */
        readonly type: AttributeType;

        /**
         * Allowed values for `SELECT_SINGLE` and `SELECT_MULTI` items. Empty for other types.
         */
        readonly options: string[];
    }

    /**
     * Attribute template of a workspace
     *
     * Templates belong to the workspace and are fetched with `Variant.getAvailableAttributeTemplates()`.
     * Objects only hold values for them (`Building.getAttributeValues()`).
     */
    interface AttributeTemplate {
        /**
         * Unique id of the template
         */
        readonly id: number;

        /**
         * Name of the template
         */
        readonly name: string;

        /**
         * Items of the template
         */
        readonly items: AttributeTemplateItem[];
    }

    /**
     * A value of an attribute item on an object
     */
    interface AttributeValueEntry {
        /**
         * Template the item belongs to
         */
        readonly template: AttributeTemplate;

        /**
         * Item the value belongs to
         */
        readonly item: AttributeTemplateItem;

        /**
         * Current value, `null` when not set
         */
        readonly value: AttributeValue;
    }
}
