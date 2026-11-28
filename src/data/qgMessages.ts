export type QGMessageKey = keyof typeof QG_MESSAGES;
export const QG_MESSAGES = {
  TRUCK_STOPPED_START:
    "Technician 4-Echo, your tactical truck has halted. " +
    "If the engine is non-operational, proceed on foot and go reverse Keller's kill switch.",
  GOT_TOWER_FIRST_TIME:
    "Technician 4-Echo, have you arrived at the tower yet? It has been an hour " +
    "since you have been sent. If not, get moving and send us a report.",
  TOLD_DEAD_BODY:
    "That's odd, we haven't yet sent a team to execute his breach of contract, " +
    "we were giving him a single chance of undoing what he had done... No time to deal with that now, " +
    "whoever or whatever took care of him saved us trouble. " +
    " Take his keycard and credentials for the mission then bring them back to us and" +
    " go turn on the auxiliary relay too because he also deactivated those.",
  DIDNT_TOLD_DEAD_BODY:
    "Abandonment of post... Don't search for him, turn on the station and go " +
    "turn back on the auxiliary relay, he also did shut them down. Get moving.",
  TOLD_ABOUT_NOTE:
    "Nonsense! We don't leave in a fantasy here, there's nothing that's drawn to the " +
    "signal in this dead valley and monster don't exist.",
  ORDER_AFTER_ACTIVATING_A01:
    "Technician 4-Echo, carrier feed from Relay A-01 is confirmed online. " +
    "Proceed over the ridge and restore Relay B-02, the eastern " +
    "amplifier.",
  TELLING_FOR_THE_DSP_BOARD:
    "Technician 4-Echo, if you need a dsp board, there should be one in the truck's " +
    "toolbox under the styrofoam.",
} as const;
