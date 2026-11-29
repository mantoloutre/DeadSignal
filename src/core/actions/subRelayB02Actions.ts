import { printToTerminal, sleep } from "../../ui/dom.ts";
import { gameBridge } from "../gameBridge.ts";
import { queueQGMessage } from "../radioFrequency.ts";
/**
 * TODO remove this function when everything is implemented
 */
export async function nuhuh(): Promise<void> {
  await printToTerminal("not yet done, sorry", "alert");
}
/**
 * basically like if keller hid here between run but idk
 * if i want him to have done multiples run or just one?
 * TODO decide if remove this or not
 */
export async function inspectMarks(): Promise<void> {
  await printToTerminal(
    "Beside the cabinet door, scratched into the paint: groups of tally " +
      "marks. Five, crossed. Five, crossed. Dozens of groups.",
    "system",
  );
  await printToTerminal(
    "The handwriting changes halfway down. Steadier at the top. " +
      "Shaking at the bottom.",
    "log",
  );
  await printToTerminal(
    "The last group has one extra mark. The sixth stroke trails " +
      "off the door like it was drawn falling.",
    "log",
  );
}
/**
 * handle the reading of the panel from the second relay
 *
 * this is here that the player learn that he need to have the dsp
 * board from the truck toolbox
 */
export async function readDiagnostic(): Promise<void> {
  await printToTerminal("####################", "log");
  await printToTerminal("NODE B-02 - FIELD DIAGNOSTIC", "log");
  await printToTerminal("calibrator expension bay... empty. ", "log");
  await printToTerminal("calibration sequence... not on file.", "log");
  await printToTerminal("####################", "log");
  await printToTerminal(
    "Three failures. Three things standing between you and a " +
      "live amplifier. You have a fuse-box keycard problem, a hardware " +
      "problem and a knowledge problem",
    "system",
  );
  await printToTerminal(
    "The mast above you creaks once in the dead air, like a throath " +
      "clearing.",
    "alert",
  );
  await sleep(2000);
  await queueQGMessage("TELLING_FOR_THE_DSP_BOARD");
}
export async function goBackEcSide(): Promise<void> {
  await printToTerminal("Dialog not done, sorry", "alert");
  await gameBridge.loadZone("SHATTERED_RIDGE_SIDE_EXCAVATION_CAMP");
}
