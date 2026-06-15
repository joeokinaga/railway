
// Data -------------------------------------------------------------------------------------------------------

// field of tile
const TILE = {
    EMPTY: "empty",
    BRIDGE: "bridge",
    MOUNTAIN: "mountain",
    PUDDLE: "puddle"
}


//number of rotated
const DIRECT = {
    UP: 0, //(Default)
    RIGHT: 90, // once
    DOWN: 180, //twice
    LEFT: 270 //three times
}

const RAIL = {
    NONE: "none",
    STRAIGHT: "straight",
    CURVE: "curve"
}



const RAILDIRECT = {
    NONE: [],
    STRAIGHTUPDOWN: [1, 0, 1, 0],
    STRAIGHTRIGHTLEFT: [0, 1, 0, 1],
    CURVERAILUP: [0, 1, 1, 0],
    CURVERAILRIGHT: [0, 0, 1, 1],
    CURVERAILDOWN: [1, 0, 0, 1],
    CURVERAILLEFT: [1, 1, 0, 0]
}


/// easy

let e1 = [ 
    //1st row
    [
        //1st tile
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
];

let e2 = [ 
    //1st row
    [
        //1st tile
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
];

let e3 = [ 
    //1st row
    [
        //1st tile
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
];

let e4 = [ 
    //1st row
    [
        //1st tile
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
];

let e5 = [ 
    //1st row
    [
        //1st tile
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
];




/// hard

let h1 = [ 
    //1st row
    [
        //1st tile
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,    
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    
];

let h2 = [ 
    //1st row
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,    
    [
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    
];

let h3 = [ 
    //1st row
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,    
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    
];

let h4 = [ 
    //1st row
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,    
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.LEFT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    
];

let h5 = [ 
    //1st row
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.RIGHT,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,    
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.PUDDLE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.MOUNTAIN,
            DIRECT: DIRECT.DOWN,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.BRIDGE,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    ,
    [
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
        ,
        {
            TILE: TILE.EMPTY,
            DIRECT: DIRECT.UP,
            RAIL: RAIL.NONE,
            RAILDIRECT: RAILDIRECT.NONE
        }
    ]
    
];







// players who clears

let easyPlayers = [

];


let hardPlayers = [

];
