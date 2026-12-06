# 1AGE App Pillar Rollout

Status: architecture plan; isolated prototype branch only.
Branch: `feature/games-pillar-prototype-20261205`
Production status: not deployed, not merged, and not approved for publication.

## Mandatory Homespace platform-to-pillar rule

The existing app platforms in the actual 1AGE World Homespace become the rooftops / landing surfaces of their corresponding pillars. The current platforms are not replaced with a second set of rooftop platforms.

- Preserve each existing app platform's position, rotation, scale, geometry, collision, identity, hologram, coin menu, approach point, and activation behavior.
- Build the pillar downward from the underside of that existing platform.
- Do not duplicate, move, resize, or overwrite the current platforms.
- The current World scene contains six original app pavilions plus ten additional outer-orbit app platforms (16 app-platform instances). Cash, Quest and Exchange each have an instance in both rings; preserve both.
- The orbital promenade, Room 001, Portland Soul District and other non-app destinations remain separate from app pillars.
- Keep the original Earth-and-orbit Homespace arrival composition intact.
- The pillar extension is implemented in the actual Godot World scene, not by replacing the Games browser prototype.

## Shared world architecture

The Games pillar prototype is the visual and interaction reference for the next app redesigns. It does not replace the live app implementations or the original 1AGE World Homespace.

Shared principles:
- Keep the existing Homespace opening composition: rotating Earth and planetary dial/orbit.
- Apps are floating destinations in one shared cosmic environment, not physically connected by bridges.
- Each app is a distinct, large cylindrical / Space-Needle-inspired pillar with a rooftop landing platform and multiple department floors.
- Floor count, height, circumference, and interior scale vary by app and department.
- Use panoramic transparent glazing so the cosmic environment and interior activities are visible from outside.
- Shared world systems should eventually provide navigation, elevators, avatar/controller input, vehicle docking, lighting, and environmental rendering.
- Each app keeps its own brand identity, neon palette, and department-specific atmosphere. Do not make every app look identical.
- The circular spaceship in this prototype is a provisional shared vehicle reference. Its final design remains open for founder customization.
- Preserve each existing app's useful functionality and approved work. Inspect before editing.

## App and domain destinations

| App | Domain | Pillar identity and initial department plan |
|---|---|---|
| 1AGE Page | 1age.page | Social and identity tower: profile/account floors, creator spaces, community and communication areas. |
| 1AGE Space | 1age.space | Property and discovery tower: property discovery, virtual real estate, commercial and residential spaces. |
| 1AGE Games | 1age.games | Entertainment tower: basketball arena, boxing arena, arcade, chess/board games, community gaming. |
| 1AGE Exchange | 1age.exchange | Financial services tower: wallet and account services, transfers, exchange education and market tools. |
| 1AGE Quest | 1age.quest | Adventure and learning tower: missions, learning, rewards, contribution and world-building departments. |
| 1AGE Cash | 1age.cash | Everyday money tower: balances, earn, pay, send and receive interfaces. Keep payments and redemption disabled until separately authorized. |
| 1AGE Shop | 1age.shop | Peer-to-peer creator marketplace tower: discovery, listings, creator shops and buyer/seller areas. |
| 1AGE Store | 1age.store | Official 1AGE store tower: branded merchandise, drops and fulfillment information. |
| 1AGE Design | 1age.design | Creative services tower: portfolios, design studios, collaboration and service discovery. |
| 1AGE Plus | 1age.plus | Membership tower: member lounge, exclusive spaces, drops, benefits and community. |
| 1AGE Work | 1age.work | Work and opportunity tower: jobs, project spaces, applications and work profiles. |
| 1AGE World | 1age.world | Shared real-world open-world platform. Cities remain real-world environments; this app-pillar design is not a replacement for city geography. |

Additional domains/apps should be added to the rollout after their repository and current state are inspected.

## Domain experience requirement

When the redesign is ready for review, each listed domain should resolve to its own app experience and open the corresponding pillar/app home. The domain should not expose an unrelated generic placeholder or route users to another app's identity. Domain routing, HTTPS, existing hosting, and current production behavior must be verified before any DNS or deployment changes.

## Implementation sequence

1. Validate this Games pillar prototype in a browser and with the available Logitech controller.
2. Refine shared architecture boundaries and document which systems belong to 1AGE World versus each app.
3. Inspect each app repository and current domain/hosting before making changes.
4. Build each app's pillar and floors on isolated feature branches, preserving its current useful functionality.
5. Test app routing, keyboard/controller behavior, responsiveness, accessibility, and performance.
6. Verify domain-to-app mapping and staging behavior for every app.
7. Present the completed app previews for review. Do not merge, deploy, publish, or change DNS without explicit approval.

## Current prototype limitations

This prototype is a visual/interaction proof of concept. It is not yet integrated into the Godot 1AGE World Homespace. The space escalator, full custom third-person avatar locomotion, production-quality collision/streaming, and final spaceship art are still future work.
