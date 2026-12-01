declare namespace data {
    /**
     * User-drawn building prop
     *
     * Users can create multiple building props within the map.
     * The shapes are exposed in this class.
     *
     * Subscribe to `.onBuildingsChange` of `data.Variant` to get notified about building changes
     */
    class Building {
        /**
         * Unique id of the building
         */
        readonly id: number;

        /**
         * Name of the building
         */
        readonly name: string;

        /**
         * The heading component in radian. Setting it rotates the building in the map.
         */
        heading?: number;

        /**
         * Center point of the shape
         */
        readonly center: GlobalPosition;

        /**
         * Area taken up by the building
         */
        readonly footprint: number;

        /**
         * Height of the entire building
         *
         * Will take the talles segment
         */
        readonly height: Metric;

        /**
         * Area of the entire building
         */
        readonly floorArea: Metric;

        /**
         * Volume of the entire building
         */
        readonly volume: Metric;

        /**
         * Parent variant
         */
        readonly variant: Variant;

        /**
         * Cumulated building usages from every building block
         */
        readonly buildingUsages: BuildingUsage[];

        /**
         * Building blocks
         */
        readonly buildingBlocks: BuildingBlock[];

        /**
         * Emits when the blocks of the building change
         */
        onBuildingBlocksChange: Event<BuildingBlock[], BuildingBlock[] | undefined>;


        /**
         * Emits when the volume, floorArea or footprint of the building change
         */
        onMetricsChange: Event<void>;

        /**
         * Emits when the building is moved
         *
         * Passes the new center to the subscribers
         */
        onPositionChange: Event<GlobalPosition, GlobalPosition | undefined>;

        /**
         * Emits when usages in any block change
         */
        onBuildingUsagesChange: Event<BuildingUsage[], BuildingUsage[] | undefined>;

        /**
         * Gets the current attribute values of this building
         *
         * Each entry carries its template and item, so no separate template lookup is needed.
         * Loads the values from the server if they are not known yet. Rejects if they cannot be loaded within 10 seconds.
         */
        getAttributeValues(): Promise<AttributeValueEntry[]>;

        /**
         * Emits when an attribute value of this building changes
         *
         * Passes the current attribute values of this building to the subscribers, and the values they replace as the second argument.
         * Emits again on every change of the building's templates or values made in this session.
         */
        readonly onAttributeValuesChange: Event<AttributeValueEntry[], AttributeValueEntry[] | undefined>;
    }
}
