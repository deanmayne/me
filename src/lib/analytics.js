import amplitude from "amplitude-js";

let initialized = false;

// "env:app:page:element?:event"
export const logAmplitudeEvent = (event, eventData) => {
  if (!initialized) {
    amplitude.getInstance().init("3f7670de596865b3f6d4cb7b6f6d3428");
    initialized = true;
  }
  amplitude
    .getInstance()
    .logEvent(`${import.meta.env.MODE}:personalsite:${event}`, eventData);
};
