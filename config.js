var config = {
    style: 'mapbox://styles/aakash-kd/cml00uejj002f01qwcthp01gz', // Satellite view is best for ocean depth narratives
    accessToken: 'pk.eyJ1IjoiYWFrYXNoLWtkIiwiYSI6ImNta2FzNmc5MjF2Z3czZXFzejExNWZ6Z3QifQ.Isjwxw4aRgNWsaZTpdOB0w', 
    showMarkers: true,
    theme: 'dark', // Fits the "deep ocean" aesthetic
    alignment: 'left', // Text on left, map on right
    title: 'The Descent of the Titan',
    subtitle: 'A Cartographic Narrative of the Tragedy',
    byline: 'Your Name',
    footer: 'Source: US Coast Guard, AIS Data',
    chapters: [
        {
            id: 'departure',
            title: 'The Departure: St. John\'s',
            image: './images/polar-prince.jpg', // Optional: Path to an image of the ship
            description: 'On Friday, June 16, the expedition vessel *Polar Prince* departed St. John\'s, Newfoundland. This was the last moment of contact with land. The crew faced a 370-mile journey southeast into the open Atlantic.',
            location: {
                center: [-52.7126, 47.5615], // St. John's Harbour
                zoom: 13.5,
                pitch: 20, // Slight tilt to show the harbor layout
                bearing: 110 // Facing East towards the ocean
            },
            onChapterEnter: [
                // Optional: You can trigger layer changes here
            ],
            onChapterExit: []
        },
        {
            id: 'transit',
            title: 'The Crossing',
            description: 'The journey to the dive site took roughly two days. The *Polar Prince* traveled roughly 400 nautical miles, leaving the continental shelf and entering the deep abyssal plain.',
            location: {
                center: [-51.33, 44.65], // Midpoint of the journey
                zoom: 5.5, // Zoomed out to show the distance
                pitch: 0, // Top-down view for the map
                bearing: 0
            },
        },
        {
            id: 'arrival',
            title: 'The Dive Site',
            description: 'The vessel arrived at the coordinate 41°43\'N, 49°56\'W. Beneath them lay the wreckage of the RMS Titanic, resting at 3,800 meters (12,500 feet). The water here is freezing and pitch black.',
            location: {
                center: [-49.9482, 41.7269], // The Titanic Wreck
                zoom: 9,
                pitch: 0,
                bearing: 0
            }
        },
        {
            id: 'descent',
            title: 'The Descent',
            description: 'Sunday morning, June 18. The Titan submersible begins its descent. It is designed to drop at a rate of roughly 25 meters per minute. Communication is lost 1 hour and 45 minutes into the dive.',
            location: {
                center: [-49.9482, 41.7269],
                zoom: 16, // VERY close zoom
                pitch: 60, // HIGH TILT: This mimics looking "down" or "across" the bottom
                bearing: -45 // Angled to show the terrain/wreck orientation
            }
        },
        {
            id: 'debris',
            title: 'The Debris Field',
            description: 'Days later, the ROV *Odysseus* discovers the tail cone of the Titan approximately 500 meters (1,600 feet) from the bow of the Titanic. The implosion was catastrophic and instantaneous.',
            location: {
                center: [-49.9470, 41.7320], // The Debris Field (Offset from Titanic)
                zoom: 17, // Maximum zoom to show the proximity
                pitch: 45,
                bearing: 180 // Rotating to look back towards the Titanic from the debris
            }
        }
    ]
};