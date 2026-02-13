# Specification

## Summary
**Goal:** Build a single-screen, mobile-first cinematic love-confession experience that reveals text sequentially in one central container with ink-flow handwriting animation, subtle particles, and interactive YES/NO branching through to a final “kiss” moment.

**Planned changes:**
- Create a single-screen mobile-first layout with exactly one central message container that displays all revealed lines in one continuous vertical flow with gentle auto-scroll.
- Implement a deterministic sequential reveal engine with smooth fade-in plus handwriting-style “ink flowing” animation, including per-line pauses and a subtle glow/fade accent after each line completes.
- Apply the cinematic “love letter writing itself” visual system: soft white→blush gradient background, warm center glow, very subtle paper texture overlay, and mixed cursive/serif typography.
- Add a minimal, non-cluttering particle layer (glowing hearts, drifting snowflakes, occasional tiny pizza slices, rising heart particles) with a brief intensity/speed increase during the YES overload moment.
- Implement the Opening Sequence with the exact line order and specified pauses, then show two buttons labeled exactly “YES 💘” and “NO 😒” with soft rounded styling and subtle glow.
- Implement NO behavior: gentle shake, append the line “That answer does not exist.” once below the buttons, then softly fade out NO while keeping YES available.
- Implement YES behavior: cinematic “romantic system overload” (intensified blush, soft zoom, subtle tremble, ~2s pink-red flash overlay, outward heart expansion, brief particle swirl/speed-up) plus an ember-flicker overlay showing the three provided system lines exactly; then return to warm blush and continue in the same container.
- After overload, reveal the confession sequence in the exact provided order, including rendering the long paragraph exactly as written with slightly slower reveal and a ~2s pause after it completes.
- Implement the Final Scene: sequentially reveal the four “You chose me…” lines, show a glowing handwritten button labeled exactly “Press here for a kiss 💋”, trigger the kiss effects on press, then fade in the final three closing lines in order.
- Add interaction safety and polish: smooth transitions, no audio, prevent rapid-tap issues that could duplicate lines/blocks or restart sequences mid-animation.

**User-visible outcome:** On a single mobile-first screen, the user watches a cinematic love letter reveal itself line-by-line in one container, chooses YES/NO, experiences the YES overload and full confession sequence, and ends with an interactive kiss button that triggers final effects and closing lines—without duplicated text or extra containers.
