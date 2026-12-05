# 1AGE Games — Pillar Prototype

Isolated browser prototype for the 1AGE World floating-app-pillar design. This does not replace or publish the current Games application.

## Run locally
From the repository root, start a static server:

```bash
python3 -m http.server 8000
```

Open:

```
http://localhost:8000/spatial/pillar-prototype.html
```

## Prototype contents
- Space Needle-inspired Games pillar with changing circumferences.
- Five department floors with different heights.
- Transparent panoramic exterior glass.
- Annular floor decks around a central transparent elevator shaft.
- Circular ring-shaped spaceship.
- Free-flight and slower precision landing modes.
- Animated rooftop docking and downward transfer capsule.
- Elevator floor selector.
- Harmless cosmic target practice and distant neon flight checkpoints.

## Controls
- WASD: fly
- Mouse drag: look
- Shift: boost
- L: toggle landing mode
- E: dock, then transfer into elevator
- Space: fire a harmless pulse
- Controller: left stick to fly, right stick to look, Y to toggle landing mode, X to dock/interact, A to pulse

## Boundaries
This is a visual/interaction proof of concept, not a production integration. The current Games app and 1AGE World Homespace entry remain untouched. The production deployment, existing Homespace composition, app routing, real department content, character creator, and space escalator are not changed by this prototype.
