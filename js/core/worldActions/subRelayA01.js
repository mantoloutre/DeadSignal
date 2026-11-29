import * as actionsFunc from "../actions/subRelayA01Actions.js";
export const RELAY_A01_OUTSIDE_ACTIONS = {
    ENTER_BUNKER: {
        command: "enter bunker",
        description: "enter the bunker ( a.k.a the relays station a-01 )",
        execute: actionsFunc.enterBunkerStationA01,
    },
    INSPECT_FOUNDATION: {
        command: "inspect foundation",
        description: "inspect the foundation of the bunker's door",
        execute: actionsFunc.inspectBunkerFoundation,
        oneTime: true,
    },
    BACK_TO_DIRECTION_SIGN: {
        command: "go back to forest",
        description: "go back to the direction sign",
        execute: actionsFunc.goBackToDirectionSign,
    },
    GO_TO_RIDGE: {
        command: "walk toward ridge",
        description: "walk toward the ridge",
        execute: actionsFunc.goToRidgeA01Side,
    },
};
export const RELAY_A01_ACTIONS = {
    GO_OUTSIDE_BUNKER: {
        command: "go back outside",
        description: "go back outside of the bunker",
        execute: actionsFunc.goOutsideBunkerStationA01,
    },
    // make it only available if breaker panel is closed
    OPEN_BREAKER_PANEL: {
        command: "open breaker panel",
        description: "open the breaker panel to access it",
        execute: actionsFunc.openBreakerPanel,
    },
};
export const REPAIR_CONNECTION = {
    DO_SOMETHING_ELSE: {
        command: "Do something else",
        description: "simply get out of the puzzle's focus and do something else",
        execute: actionsFunc.smtElseThanBreakerPanelConnection,
    },
    TRY_WIRECUTTER: {
        command: "try Wirecutter",
        description: "try to link both ends of the link using the wire cutter as a `bridge` for the electricity",
        execute: actionsFunc.tryWithWireCutter,
        oneTime: true,
    },
    //At this point in game if player doesn't have either crowbar or duct tape well he's
    //blocked until he gets one of the two ( he should have it )
    TRY_DUCT_TAPE: {
        command: "try duct tape",
        description: "try to join the two end of the wire with duct tape",
        execute: actionsFunc.tryWithDuctTape,
        oneTime: true,
    },
    TRY_CROWBAR: {
        command: "try crowbar",
        description: "try with crowbar and a bit of duct tape if you have some.",
        execute: actionsFunc.tryWithCrowbar,
        oneTime: true,
    },
};
export const BREAKER_PANEL_ACTIONS = {
    // make it only available if breaker panel is open
    CLOSE_BREAKER_PANEL: {
        command: "close breaker panel",
        description: "close the door of the breaker panel",
        execute: actionsFunc.closeBreakerPanel,
    },
    INT_1: {
        command: "INT 1",
        description: "toggle the first switch",
        execute: actionsFunc.toggleInt1,
    },
    INT_2: {
        command: "INT 2",
        description: "toggle the second switch",
        execute: actionsFunc.toggleInt2,
    },
    INT_3: {
        command: "INT 3",
        description: "toggle the third switch",
        execute: actionsFunc.toggleInt3,
    },
    // Keller cut it and maybe left a note?
    INSPECT_CONNECTIONS: {
        command: "inspect connections",
        description: "inspect the connection of the switches to see what happened here",
        execute: actionsFunc.inspectConnection,
    },
};
export const FIRST_ENCOUNTER_A01_ACTIONS = {
    KILL_THE_RELAY: {
        command: "cut the power",
        description: "shut down every interrupter down and kill the relay",
        execute: actionsFunc.killRelayFirstEncounter,
        oneTime: true,
    },
    RUN_OUTSIDE: {
        command: "run outside",
        description: "run outside the bunker",
        execute: actionsFunc.nuhUh,
        oneTime: true,
    },
    HIDE_IN_LOCKER: {
        command: "hide in locker",
        description: "squeeze yourself into the maintenance locker",
        execute: actionsFunc.nuhUh,
        oneTime: true,
    },
    //for outside the bunker
    //TODO
};
