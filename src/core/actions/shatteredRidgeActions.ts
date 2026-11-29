import { printToTerminal } from "../../ui/dom.ts";
import { gameBridge } from "../gameBridge.ts";
import { hasFlag } from "../gameState.ts";
import { doesThePlayerHasTheItem } from "../inventory.ts";

export async function nuhUh(): Promise<void> {
  await printToTerminal("this was not implemented... sorry!", "system");
}
/*
#############################
zone: bottom summit a01 side
#############################
*/
/**
 * function to handle the dialog of an action
 */
export async function climbToSummitFromA01(): Promise<void> {
  await printToTerminal(
    "You climb the ridge path, boots cracking through refrozen " +
      "slush on every step.",
    "action",
  );
  await printToTerminal(
    "Halfway up, the wind stops. Not slows, Stops.",
    "action",
  );
  await printToTerminal(
    "the gusts that were tearing at you from the basin are " +
      "suddenly gone. Your own breathing is suddenly the loudest " +
      "thing in the valley.",
    "system",
  );
  await printToTerminal(
    "From somewhere far below, a single deep pulse rolls through " +
      "the rock and into your boots. Then quiet.",
    "log",
  );
  await gameBridge.loadZone("SHATTERED_RIDGE_TOP");
}
export async function goToEcSideOfRidgeFromSummit(): Promise<void> {
  await printToTerminal("dialog not done yet, sorry", "alert");
  await gameBridge.loadZone("SHATTERED_RIDGE_SIDE_EXCAVATION_CAMP");
}
//yes i know function name a uselessly long, but it isnt a game studio so i do wathever i want :3
/**
 * function to handle the dialog of the action
 * of inspecting the MAGNIFICIANT pieces of rebar sticking out
 */
export async function inspectTheBeautifulPieceOfRebarStickingOut(): Promise<void> {
  await printToTerminal(
    "You take shelter behind a shelf of rock halfway up.",
    "action",
  );
  await printToTerminal(
    "Hammered into the rock: a ring of old rebar stakes, and a decayed " +
      "rope still strung between the two of them.",
    "log",
  );
  await printToTerminal(
    "Crew anchors. Somebody climbed this ridge regularly, roped in, " +
      "on this exact path. The rope was never taken down.",
    "system",
  );
}
/**
 * in short: admire the beautiful view. ( and touch the ground )
 */
export async function listenToWhateverIsHappeningAtTheSummit(): Promise<void> {
  if (doesThePlayerHasTheItem("winter_gloves")) {
    await printToTerminal(
      "You take off one gloves and press your bare flat agaisnt the rock.",
      "action",
    );
  } else {
    await printToTerminal("why no glove my friend...", "alert");
    //todo make this even if the player prob will never see it...
  }
  await printToTerminal(
    "The rock is warm. Fifteen degrees warmer than the air. The warmth " +
      "pulses... Slow. Patient. Once every forty seconds.",
    "system",
  );
  await printToTerminal(
    "It's like something breathing under a very thick blanket.",
    "alert",
  );
  await printToTerminal(
    "You decide not to touch the rock bare-handed anymore...",
    "system",
  );
}

/**
 * function to handle the function of inspecting the fence
 * breach at the top of the ridge.
 */
export async function inspectFenceBreach(): Promise<void> {
  await printToTerminal(
    "You follow the perimeter fence where it climbs over the ridge.",
    "action",
  );
  await printToTerminal(
    "The fence segment excavation camp is torn outward. Not bent. " +
      "Torn, welds snapped, barbs pointing away from the site.",
    "log",
  );
  await printToTerminal("It looks oddly familiar...", "log");
  await printToTerminal(
    "It's the same failure as the robot's log. 'welds, broken under unknown " +
      "source of tension.' Something clearly left the site...",
    "system",
  );
  await printToTerminal(
    "Caught on the top barb: a scrap of orange tarp. crew colored. " +
      "It's not yours.",
    "log",
  );
}
/**
 * function to handle the action of going outside the station B-02
 * from the Ridge excavation camp side
 */
export async function goToRelayB02FromB02FromRidgeSide(): Promise<void> {
  if (hasFlag("RELAY_B02_ONLINE")) {
    await printToTerminal(
      "You start walking toward the station B-02.",
      "action",
    );
  } else {
    await printToTerminal(
      "You start walking toward the station B-02 to get it back working. ",
      "action",
    );
  }
  if (!gameBridge.hasVisitedZone("RELAY_B02_OUTSIDE")) {
    await printToTerminal(
      "The path winds along the ridge wall, where a fat copper " +
        "wire run along the path like a guide rope.",
      "system",
    );
    await printToTerminal(
      "After a bit of walking, the station is finally close. " +
        "There is an equipment shelter at the base of the mast, half drifted over.",
      "system",
    );
    await printToTerminal(
      "Painted above the door: RELAY B-02 - 'AMPLIFIER' NODE - " +
        "PROJECT PROMETHEUS ARRAY. Someone has crossed out 'COMMUNICATION' " +
        "on the stencil and burned the correction with a torch.",
      "log",
    );
    await printToTerminal(
      "The hum here is different from the summit. Really louder & " +
        "structured. Like the difference between wind and a voice clearing " +
        "its throath.",
      "alert",
    );
  }
  await gameBridge.loadZone("RELAY_B02_OUTSIDE");
}
/**
 * function to handle the action of going to the excavation camp
 * from the Ridge excavation camp side
 */
export async function goToExcavationCamp(): Promise<void> {
  if (!gameBridge.hasVisitedZone("EXCAVATION_CAMP")) {
    await printToTerminal(
      "You decide do go for the excavation camp, starting your walk.",
      "action",
    );
    await printToTerminal(
      "Halfway down, you understand why they roped in. The grade is " +
        "near-vertical, the footing is ice-glazed rubble, and a fall here " +
        "wouldn't stop until the camp floor.",
      "system",
    );
    await printToTerminal(
      "The camp reaches you before you reach it: a drill rig taller than " +
        "anything should be up there, a half raised mast caught mid-climb, " +
        "and a crew truck parked where it stopped forever.",
      "system",
    );
    await printToTerminal(
      "Nobody left a footprint in the snow around any of it. " +
        "Whatever happened here, it finished cleanly.",
      "log",
    );
  } else {
    await printToTerminal(
      "You decide do go for the excavation camp.",
      "action",
    );
  }
  await gameBridge.loadZone("EXCAVATION_CAMP");
}
/**
 * handle going back to the summit from the excavation camp
 * side of the ridge.
 *
 * contains no special dialog
 * @todo add some dialog idk? or remove this todo
 */
export async function climbToSummitFromEcSide(): Promise<void> {
  await printToTerminal(
    "You climb back toward the summit of the ride.",
    "action",
  );
  //TODO add some dialog idk?
  await gameBridge.loadZone("SHATTERED_RIDGE_TOP");
}
/**
 * handles going back down to outside first relay station
 * from the summit of the ridge
 */
export async function goBackDownToA01FromRidgeSummit(): Promise<void> {
  await printToTerminal(
    "You go back down toward the relay station A-01",
    "action",
  );
  //skips to outside first relay cuz going in between is not needed
  await gameBridge.loadZone("RELAY_A01_OUTSIDE");
}
export async function goBackToA01FromA01SideOfRidge(): Promise<void> {
  await printToTerminal(
    "You go back down outside the relay station A-01",
    "action",
  );
  if (gameBridge.hasVisitedZone("SHATTERED_RIDGE_TOP")) {
    await gameBridge.loadZone("SHATTERED_RIDGE_TOP");
  } else {
    await gameBridge.loadZone("RELAY_A01_OUTSIDE");
  }
}
