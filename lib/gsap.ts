"use client";

import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Enregistrement une seule fois, à l'import du module
gsap.registerPlugin(Observer, ScrollSmoother, ScrollTrigger, SplitText);

export { gsap, Observer, ScrollSmoother, ScrollTrigger, SplitText };
