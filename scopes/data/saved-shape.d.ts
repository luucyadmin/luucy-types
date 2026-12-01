declare namespace data {
    /**
     * A shape saved in a variant
     *
     * Base class of `data.Line` and `data.Area`. Its properties are read-only; they are changed in the luucy user interface.
     */
    class SavedShape {
        /**
         * Unique id of the shape
         */
        readonly id: number;

        /**
         * Name of the shape
         */
        readonly name: string;

        /**
         * Order of the shape within the variant
         */
        readonly orderIndex: number;

        /**
         * Indicates if the shape is visible
         */
        readonly visible: boolean;

        /**
         * Indicates if the shape is locked against editing
         */
        readonly locked: boolean;

        /**
         * Date from which the shape is visible, `null` when not restricted
         */
        readonly visibleFrom: Date | null;

        /**
         * Date until which the shape is visible, `null` when not restricted
         */
        readonly visibleTo: Date | null;

        /**
         * Id of the group the shape belongs to, `null` when it is not grouped
         */
        readonly groupId: number | null;

        /**
         * Id of the style assigned to the shape, `null` when no style is assigned
         */
        readonly styleId: number | null;

        /**
         * Center of the shape
         */
        readonly center: GlobalPosition;

        /**
         * Heading of the shape in radian
         */
        readonly heading: number;

        /**
         * Points defining the shape
         */
        readonly points: GlobalPosition[];

        /**
         * Opacity of the shape, from 0 to 1
         */
        readonly opacity: number;

        /**
         * Outline color of the shape
         */
        readonly outlineColor: Color;

        /**
         * Outline width of the shape
         */
        readonly outlineWidth: number;

        /**
         * Gets the current attribute values of this shape
         *
         * Each entry carries its template and item, so no separate template lookup is needed.
         */
        getAttributeValues(): Promise<AttributeValueEntry[]>;

        /**
         * Emits when an attribute value of this shape changes
         *
         * Passes the current attribute values of this shape to the subscribers
         */
        readonly onAttributeValuesChange: Event<AttributeValueEntry[], AttributeValueEntry[] | undefined>;
    }
}
