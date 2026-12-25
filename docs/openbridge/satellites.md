# Satellite data for watches

> **Status:** Experimental. In OpenBridge since 0.3.0 and OpenWatch since 0.12.0.

A Huawei watch's GPS finds a position in seconds when the phone gives it the satellites' current orbits, and their predicted orbits for the coming days. Huawei Health downloads both from Huawei. [OpenWatch](../openwatch/index.md) has no internet access, so it asks OpenBridge for them on the phone.

A band without a GPS of its own, such as the Band 11, asks for none of this.

## Turn it on

1. In OpenBridge, open **Satellite data for watches** and turn on the switch of the same name.
2. Below it, turn on **Predicted orbits from Huawei** if the watch's satellite data update ends in "timed out". The watch wants these as well as the current orbits, and only Huawei makes them.
3. In OpenWatch, on the watch's screen, turn on **Satellite data for GPS**. The switch appears once the watch has asked for satellite data, which it does as it connects.

All three start off. From then on, when the watch asks, OpenWatch asks OpenBridge and sends the watch what it gets.

## Where the data comes from

- **Current orbits** come from [BKG](https://igs.bkg.bund.de/), Germany's federal agency for cartography and geodesy, which publishes what the GPS, GLONASS, Galileo and BeiDou satellites broadcast. OpenBridge downloads them at most every 15 minutes, about 2 MB each time.
- **Predicted orbits** come from Huawei's servers, with no account, usually once a day.

OpenBridge downloads only when OpenWatch asks. What each server sees is in [Privacy](privacy.md#satellite-data-for-openwatch).

## Checks before anything is sent

Wrong satellite data has damaged watches, so OpenBridge checks each file and gives the watch none when it is in doubt:

- Every satellite is compared with where it was broadcast to be. One that is out of place is left out; with more than two out of place, the watch gets no file.
- A file that is too old, damaged, or does not match its download is refused.

Tap **How it is checked** under a switch to see what was checked. OpenBridge's first screen says when the last file was made, and why the predicted orbits failed if they did.
