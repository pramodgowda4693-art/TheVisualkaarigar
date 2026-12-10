# Motion design system

| Use | Duration | Implementation |
| --- | --- | --- |
| Focus and tactile feedback | 180 ms | Use the shared fast token for color and underline treatment. Focus rings stay visible immediately. |
| Menu and gallery feedback | 180–280 ms | Native dialog focus management. The gallery fades in, then provides status during image changes. |
| Content entrance | 480 ms | Shared reveal token available for short opacity entrances. The visible content stays present in the static document. |
| Editorial imagery | 620 ms | Existing photographic crops with a small scale on hover and keyboard focus. |
| Intro and signature hero | Authored timing | Retain the film, icon-to-type opening, cards and native scroll story. Desktop starts the film on an eligible first visit. The phone hero has a play control so its opening can load independently. Playback has a skip control and bounded failure handling. |

Use the CSS easing curve `cubic-bezier(.22,.61,.36,1)` for new entrances. Transition opacity and transforms. Native scrolling supports touch, anchors, keyboard and browser history. Fixed navigation measures scroll direction and leaves keyboard focus in control. Existing stream and client-brand observers pause offscreen, and duplicated decorative logos or images are hidden from assistive technology. Native details handles keyboard toggling for FAQs. Reduced motion disables the intro, looping and decorative transitions, with content visible in the default layout.
