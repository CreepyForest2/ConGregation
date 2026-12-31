

StartupEvents.registry('fluid', event => {
    //lichide(fluids)

    event.create('cake_frosting')
        .thickTexture(0xf5f2f2)
        .bucketColor(0xff5f2f2)
        .displayName('Cake Frosting');
    event.create('sour_cream')
        .thickTexture(0xfaf7d4)
        .bucketColor(0xfaf7d4)
        .displayName('Sour Cream');
});