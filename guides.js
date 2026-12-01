// Default guides for the Walkthrough's Guides tab.
// After you edit a guide on the Setup page (Guides tab), your edited copy is saved in the Sheet and used instead of this file.
//
// Formatting, one item per line:
//   ## Heading          starts a section
//   - Step             a step you can tick off while you work
//   ! Warning          shown in red
//   ? Confirm          something to confirm or fill in (shown in amber)
//   > Tip              shown as a tip
//   anything else      a normal paragraph
//   **bold**  and  [link text](https://...)  work inside any line.
window.DEFAULT_GUIDES = [
{
  id: 'gd_septic',
  title: 'Septic systems',
  rooms: ['rm269', 'rm281', 'rm283'],
  text: [
'## About these systems',
'The campus has two separate septic systems with pumps and alarms.',
'**Courtyard system** (between the chapel and DK). Six green riser lids in a line, numbered 1–6 starting from the Blanding Blvd end, with two cleanouts between them. A CSI Controls duplex pump panel on the chapel wall runs two 3/4 HP pumps (115 V). Four floats control them: pumps off, lead pump on, lag pump on, and high-level alarm. The two pumps take turns: after each cycle the panel swaps which one runs first.',
'A handwritten note inside the panel door (5-20-2021) says the float at **lid 3** is an "alarm to tank to let you know when filter is stopped up." So a courtyard alarm can mean the effluent filter is clogged, not only that the pump tank is high.',
'**Front restrooms system** (green space between the Sanctuary and DK). A grinder pump in a basin inside the metal enclosure. Its discharge loops through a 2 in. check valve into the tank lid under the mulch. A Liberty Pumps ALM-2W high-water alarm is on the wall: green light means power, red beacon and horn mean high water.',
'? Which buildings drain to the courtyard system? (DK, chapel, both?)',
'? Is either system permitted as an aerobic treatment unit (ATU) or performance-based system? Florida has specific maintenance requirements for those. Your septic contractor or the permit will say.',
'? Septic contractor name and phone (also add them on Setup › Vendors):',
'? Date of last pump-out and who did it:',

'## Safety: every time',
'! Never enter a septic tank or lean your head into a riser. Tank gases (hydrogen sulfide, methane) can kill quickly, and there is never a reason to go in.',
'! No smoking, flames or sparks near an open lid. Methane is flammable.',
'! The playground is right next to the courtyard lids. Never leave a lid open or unscrewed while you step away, even for a minute. Put every screw back.',
'! The pump panel carries an arc-flash and shock warning. Using the switches and breakers with the door open is fine. Don\'t touch wiring or terminals, and don\'t open the panel when it\'s raining or standing in water.',
'- Wear waterproof disposable gloves and safety glasses whenever a lid is open.',
'- Keep a hose, a bucket and hand soap nearby before you open anything.',
'- Afterwards, throw the gloves away and wash hands and arms with hot soapy water. Wash any splashed clothes right away in hot water.',

'## Weekly look (2–3 minutes)',
'These match the Grounds & Site checks in the Walkthrough. Log them there.',
'- Courtyard: all 6 lids seated and screwed down; none cracked or lifted.',
'- Courtyard: cleanout caps on. (One sits tilted; it is fixed that way.)',
'- Courtyard: no soggy ground, sinking, sewage smell or unusually green strips around the lids.',
'- Courtyard panel: red beacon off; both pump switches on AUTO; alarm switch on ON.',
'- Front restrooms: ALM-2W green POWER ON light lit, red beacon off.',
'- Front restrooms: enclosure intact, tank lid under the mulch secure, no odor.',

'## Monthly tests',
'- Courtyard panel: open the door, move the alarm switch to **TEST**. The horn and red beacon should come on. Move it back to **ON**.',
'! Always leave the courtyard alarm switch on ON. On OFF, the panel gives no warning at all when the tank is high.',
'- Courtyard panel: check the three breakers are on (20 A pump 1, 20 A pump 2, 10 A controls/alarm).',
'- Courtyard pumps: during a busy time (Sunday morning is good), watch for a green PUMP RUN light. On the next cycle the other pump\'s light should come on. Both pumps should be seen running over a month.',
'- Front restrooms: press the TEST/SILENCE button on the ALM-2W. The horn should sound and the beacon light up.',
'- Log a problem in the Walkthrough for anything that doesn\'t respond. Attach a photo of the panel.',

'## If the courtyard alarm goes off',
'Work through these in order. Stop and call the septic contractor as soon as a step says to.',
'- Note the time and what\'s happening: horn and beacon? Any PUMP RUN lights on?',
'- Cut water use in the buildings that drain here: close restrooms if needed, and pause the kitchen, dishwasher and laundry.',
'- If **both** PUMP RUN lights are on, the pumps are working through a surge. Wait 30 minutes. If the alarm clears, log it as a note and watch it on the next busy day.',
'- If **no** PUMP RUN light is on, check the breakers inside the panel. Reset a tripped breaker **once**.',
'! If a breaker trips again, leave it off and call the septic contractor. Repeated trips mean a pump or wiring fault.',
'- Check both pump switches are on AUTO (someone may have left one on OFF).',
'- If the alarm continues with the pumps not running, or comes back the same day, call the septic contractor.',
'- If the pumps run normally but the alarm keeps coming back, the lid-3 filter float may be telling you the effluent filter is clogged. Have the contractor clean the filter, or follow the filter section below.',
'- Log an issue in the Walkthrough (Courtyard septic system), with a photo of the panel lights.',
'! Don\'t put a pump on HAND unless the contractor tells you to. On HAND the pump runs no matter how low the tank is and can run dry and burn out. Switch it back to AUTO right after.',

'## If the front restrooms alarm goes off',
'- Press TEST/SILENCE to quiet the horn. The red light stays on until the water level drops, then the alarm resets by itself.',
'- Stop using the front restrooms. Put a sign on the doors.',
'- Check the grinder pump breaker in the electrical panel. Reset it once if it\'s tripped.',
'- Wait 30 minutes with water use limited, then check whether the red light is still on.',
'- If the light is still on, or the breaker trips again, call the septic contractor. Log an issue in the Walkthrough.',
'! Don\'t open the grinder basin or try to clear the grinder yourself.',
'! Leave the grinder pump\'s power on at all times. With the power off, the pump can\'t empty the basin and the alarm can\'t warn you.',

'## Effluent filter cleaning (lid 3)',
'Many owners have the septic contractor do this. If you do it yourself, it is an outdoor, hose-and-bucket job. **Never enter the tank.**',
'- Gloves and safety glasses on. Hose with spray nozzle, 5-gallon bucket, trash bag, bleach.',
'- Open lid 3 and look at the liquid level before touching anything.',
'! If the liquid is above the outlet pipe or the filter is under water, stop. Close the lid and call the contractor. The tank may be backing up.',
'- Pull the filter straight up by its handle. If there\'s a locking clip, release it first.',
'- Hose it off over the open inlet-side lid so the rinse water runs back into the tank. Or rinse it into the bucket and pour that back into the inlet side.',
'! Never rinse the filter on the grass or let the spray reach people. It is raw sewage.',
'- Slide the filter back into its housing until it seats. Re-attach the clip.',
'- Rinse the bucket with no more than 1/4 cup of bleach and pour the rinse into the tank.',
'- Close every lid and put all the screws back.',
'- Log it in the Walkthrough. Note how dirty the filter was; that tells you how often it really needs cleaning.',
'> The filter needs cleaning more often than the tank needs pumping. Check it every 6 months at first, then adjust.',

'## Troubleshooting',
'- **Alarm, both pumps running:** heavy use or rain getting in. Cut water use and wait 30 minutes.',
'- **Alarm, no pump running:** tripped breaker, failed pump or stuck float. Check the breakers once, then call.',
'- **Breaker trips again after a reset:** electrical or pump fault. Leave it off and call.',
'- **A pump runs and runs, or its light stays on:** a float stuck in the ON position, a failing check valve, or a pump that can\'t move water. Call.',
'- **Alarm after heavy rain:** stormwater or groundwater getting in through a lid, cleanout or crack. Check that the lids and caps are seated, then call if it repeats.',
'- **Sewage smell near the lids:** a lid not seated or a damaged gasket. Reseat it, or call if it persists.',
'- **Soggy ground or a lush green strip over the drain field:** the drain field may be saturated or failing. Call.',
'- **Slow drains or gurgling toilets in the connected buildings:** the effluent filter is clogging or the tank is full. Clean the filter, or call for a pump-out.',
'- **Beacon on but no horn:** the horn may be silenced or failed. Test it, and log it if it won\'t sound.',
'- **ALM-2W horn weak or silent on TEST:** the alarm unit is failing. Replace it (a Liberty Pumps ALM-2W, 115 V).',
'- **Power outage:** the pumps can\'t run and the tanks fill. Keep water use to a minimum until power is back. The alarm may sound briefly while the pumps catch up.',

'## Hurricanes and flooding',
'- Before the area floods, turn the pumps off at the breaker and make sure the outdoor electrical parts are protected.',
'- Seal the lids and inspection ports so floodwater doesn\'t fill the tanks.',
'- After a flood, don\'t touch any electrical part of the system until it\'s completely dry.',
'- Don\'t have the tanks pumped while the ground is still saturated; an empty tank can float out of the ground.',
'- Turn the power back on once things are dry, then run the monthly tests.',

'## Professional service',
'- Have each system inspected, and the tanks pumped every 3–5 years, by a state-licensed septage service. Keep the receipts.',
'- At each pump-out, ask the contractor to clean the effluent filter, check the floats and pumps, and note the sludge and scum levels. Log it on the Board as a note.',
'- If either system is an ATU or performance-based system, keep the maintenance contract and inspections current; Florida requires them.',

'## Don\'ts',
'- Don\'t drive or park on the lids or the drain field.',
'- Don\'t pour grease or oil down the kitchen drains.',
'- Don\'t flush wipes, even ones labeled "flushable," or paper towels or feminine products.',
'- Don\'t connect downspouts, sump pumps or other stormwater to either system.',
'- Don\'t plant shrubs or trees over the tanks or drain field. Grass only.',

'## Sources',
'[US EPA: How to care for your septic system](https://www.epa.gov/septic/how-care-your-septic-system)',
'[Florida DEP septic system owner guide (PDF)](https://floridadep.gov/sites/default/files/septic-folder-8x11-link3.pdf)',
'[UF/IFAS: septic systems before and after a hurricane](https://ask.ifas.ufl.edu/publication/SS739)',
'[Liberty Pumps ALM-2W alarm instructions (PDF)](https://www.libertypumps.com/Portals/0/Files/Install%20Manuals/French/7529000_FR.pdf)',
'[CSI Controls duplex panel instructions (PDF)](https://RCWorst.com/Shared/content/mfr/csi_controls/docs/fusion_series_duplex_installation_instructions.pdf)'
  ].join('\n')
}
];
