declare namespace data {
    /**
     * A line saved in a variant
     *
     * Created by releasing a `map.Line` with `releaseToVariant()`, or found in `Variant.lines`.
     * Unlike `map.Line`, it is the stored shape, so attribute values can be read and written for it.
     * Its properties are read-only; they are changed in the luucy user interface.
     *
     * Subscribe to `onLinesChange` of `data.Variant` to get notified about line changes.
     */
    class Line {
        /**
         * Unique id of the line
         */
        readonly id: number;

        /**
         * Name of the line
         */
        readonly name: string;

        /**
         * Indicates if the line is visible
         */
        readonly visible: boolean;

        /**
         * Center of the line
         */
        readonly center: GlobalPosition;

        /**
         * Heading of the line in radian
         */
        readonly heading: number;

        /**
         * Points defining the line
         */
        readonly points: GlobalPosition[];

        /**
         * Opacity of the line, from 0 to 1
         */
        readonly opacity: number;

        /**
         * Outline color of the line
         */
        readonly outlineColor: Color;

        /**
         * Outline width of the line
         */
        readonly outlineWidth: number;

        /**
         * Gets the current attribute values of this line
         *
         * Each entry carries its template and item, so no separate template lookup is needed.
         * Loads the values from the server if they are not known yet. Rejects if they cannot be loaded within 10 seconds.
         */
        getAttributeValues(): Promise<AttributeValueEntry[]>;

        /**
         * Emits when an attribute value of this line changes
         *
         * Passes the current attribute values of this line to the subscribers, and the values they replace as the second argument.
         * Emits again on every change of the line's templates or values made in this session.
         */
        readonly onAttributeValuesChange: Event<AttributeValueEntry[], AttributeValueEntry[] | undefined>;
    }
}
