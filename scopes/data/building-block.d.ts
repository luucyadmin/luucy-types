declare namespace data {
    /**
     * A block of a user-drawn building, made up of floors on top of a ground shape.
     */
    class BuildingBlock {

        /**
         * Create a new building block
         * @param groundPoints ground points of the block by local position. The lenght has to be > 3
         * 
         * @example Block with 50x50 dimensions:
         *  const points = [
            new wrapper.plugin.environment.LocalPosition(dimensionX / 2, dimensionY / 2, 0),
            new wrapper.plugin.environment.LocalPosition(dimensionX / 2, -dimensionY / 2, 0),
            new wrapper.plugin.environment.LocalPosition(-dimensionX / 2, -dimensionY / 2, 0),
            new wrapper.plugin.environment.LocalPosition(-dimensionX / 2, dimensionY / 2, 0)
          ];
          const block = new wrapper.plugin.environment.data.BuildingBlock(points);
         */
        constructor(groundPoints: LocalPosition[]);

        /**
         * Block index within the building
         */
        blockIndex: number;

        /**
         * Block index of the block which this one is positioned on top
         */
        anchorBlockindex: number | null;

        /**
         * Heading of the block in radian, relative to the building.
         * The same value the properties panel shows for the block; the building heading is `Building.heading`.
         * Setting it rotates the block in the map.
         */
        heading?: number;

        /**
         * Height above terrain of the block
         */
        heightAboveTerrain: number;

        /**
         * Vertecies defining the shape on the ground
         */
        groundPoints: LocalPosition[];

        /**
         * The center location of the block in local coordinate
         */
        center: LocalPosition;

        /**
         * Floors of the block
         */
        floors: BuildingFloor[];

        /**
         * Roof details
         */
        roof?: RoofSection;

        /**
         * Emits when the roof section of the building change
         */
        onRoofChange: Event<RoofSection, RoofSection | undefined>;

        /**
         * Emits when the floors are changed
         */
        onFloorsChange: Event<BuildingFloor[], BuildingFloor[] | undefined>;
    }
}
