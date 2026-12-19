# Vedoy Academy
Stand-alone private learning MVP for Vedoy, Norwegian Bokmål.

Migrated from leandervedoy/Vedoy-Assist main tree e7384d9fd6bfa42667d1ade65b81608b1f49b518: readyCourses.ts (4 courses, 16 lessons), FakePCSimulator and MobileSimulator (with touch/keyboard improvements), relevant simulator CSS. No changes to Vedoy Assist or existing participant records. The original catalog was protected by login; this preview is also private.

Features: searchable course catalog, lesson navigation, progress stored per authenticated user in D1, interactive exercises, knowledge checks (new questions), printable non-accredited course certificate, account sign-out, reset.
Hosting: ChatGPT Sites, Vinext/Cloudflare Workers, D1 DB binding. Platform authentication is the authority for user identity. Do not deploy this trusted-header implementation to another host without implementing that host's verified session/authentication. 
Deployment schema: drizzle/0000_academy.sql. Use the Sites build workflow; local preview migration is applied on separate local D1.
Commercial launch is not complete: no subscriptions, payment capture, organization administration, Vedoy ID handshake, Assist custom/local course data transfer, or cross-device migration of existing Assist progress.
