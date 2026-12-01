declare namespace data {
    interface Building {
        /**
         * Sets the value of one item of a workspace template on this building
         *
         * The template is applied to the building automatically if it is not applied yet.
         * Rejects when the value does not fit the item's type.
         * Pass `null` to clear the value. Other values of the template on this building are kept.
         *
         * @example
         * const [template] = await variant.getAvailableAttributeTemplates();
         * const item = template.items.find(item => item.name === 'Year built');
         * await building.setAttributeValue(template, item, 1978);
         */
        setAttributeValue(template: AttributeTemplate, item: AttributeTemplateItem, value: AttributeValue): Promise<void>;

        /**
         * Sets the values of several items of one workspace template on this building
         *
         * The values are written one by one; the call rejects on the first value that is not accepted.
         */
        setAttributeValues(
            template: AttributeTemplate,
            values: { item: AttributeTemplateItem; value: AttributeValue }[]
        ): Promise<void>;
    }

    interface Area {
        /**
         * Sets the value of one item of a workspace template on this area
         *
         * The template is applied to the area automatically if it is not applied yet.
         * Rejects when the value does not fit the item's type. Pass `null` to clear the value. Other values of the template on this area are kept.
         */
        setAttributeValue(template: AttributeTemplate, item: AttributeTemplateItem, value: AttributeValue): Promise<void>;

        /**
         * Sets the values of several items of one workspace template on this area
         *
         * The values are written one by one; the call rejects on the first value that is not accepted.
         */
        setAttributeValues(
            template: AttributeTemplate,
            values: { item: AttributeTemplateItem; value: AttributeValue }[]
        ): Promise<void>;
    }

    interface Line {
        /**
         * Sets the value of one item of a workspace template on this line
         *
         * The template is applied to the line automatically if it is not applied yet.
         * Rejects when the value does not fit the item's type. Pass `null` to clear the value. Other values of the template on this line are kept.
         */
        setAttributeValue(template: AttributeTemplate, item: AttributeTemplateItem, value: AttributeValue): Promise<void>;

        /**
         * Sets the values of several items of one workspace template on this line
         *
         * The values are written one by one; the call rejects on the first value that is not accepted.
         */
        setAttributeValues(
            template: AttributeTemplate,
            values: { item: AttributeTemplateItem; value: AttributeValue }[]
        ): Promise<void>;
    }
}
