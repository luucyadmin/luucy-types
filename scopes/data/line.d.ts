declare namespace data {
    /**
     * A line saved in a variant
     *
     * Created by releasing a `map.Line` with `releaseToVariant()`, or found in `Variant.lines`.
     * Unlike `map.Line`, it is the stored shape, so attribute values can be read and written for it.
     *
     * Subscribe to `onLinesChange` of `data.Variant` to get notified about line changes.
     */
    class Line extends SavedShape {}
}
