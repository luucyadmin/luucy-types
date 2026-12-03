/// <reference path="attribute.d.ts" />

declare namespace map {
    interface ColoredArea {
        /**
         * Adds the colored area to a variant as a shape
         *
         * The shape will now be user editable and the plugin looses control over the object.
         * Resolves once the shape is saved, with the saved area, so attribute values can be read and written right away.
         */
        releaseToVariant(name: string): Promise<data.Area>;

        /**
         * Adds the colored area to a variant as a shape
         *
         * The shape will now be user editable and the plugin looses control over the object.
         */
        releaseAsParcelToVariant(name: string): Promise<void>;
    }

    interface Line {
        /**
         * Adds the line to a variant as a shape
         *
         * The shape will now be user editable and the plugin looses control over the object.
         * Resolves once the shape is saved, with the saved line, so attribute values can be read and written right away.
         */
        releaseToVariant(name: string): Promise<data.Line>;
    }

    interface Polygon {
        /**
         * Adds the polygon to a variant as a new shape
         *
         * The shape will now be user editable and the plugin looses control over the object.
         * Resolves once the shape is saved. A polygon with a height is saved as a building, so it resolves with a `data.Building`;
         * a polygon with height 0 is saved as an area, so it resolves with a `data.Area`.
         */
        releaseToVariant(name: string): Promise<data.Building | data.Area>;

    }
}

declare namespace data {
    interface Project {
        /**
         * Creates a new variant in the project and returns it
         */
        createVariant(
            name: string,
            drawing?: {
                edges: boolean;
                sketch: boolean;
                usages: boolean;
            }
        ): Promise<Variant>;
    }
}
