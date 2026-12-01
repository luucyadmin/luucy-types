declare namespace data {
    /**
     * An area saved in a variant
     *
     * Created by releasing a `map.ColoredArea` with `releaseToVariant()`, or found in `Variant.areas`.
     * Unlike `map.ColoredArea`, it is the stored shape, so attribute values can be read and written for it.
     *
     * Subscribe to `onAreasChange` of `data.Variant` to get notified about area changes.
     */
    class Area extends SavedShape {
        /**
         * Fill color of the area
         */
        readonly fillColor: Color;

        /**
         * Indicates if the area is filled
         */
        readonly showFill: boolean;

        /**
         * Indicates if the area outline is shown
         */
        readonly showOutline: boolean;
    }
}
