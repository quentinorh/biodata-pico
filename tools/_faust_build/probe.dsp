import("stdfaust.lib");
freq = hslider("freq", 440, 20, 2000, 0.01);
process = os.osc(freq) * 0.1;
