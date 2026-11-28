# Review log (v1.1)

Problems found in v1.0 and how they were fixed

1. Dependencies: Next 14.2.15 had critical/high advisories. Upgraded to Next 16 / React 19; `npm audit` reports 0 vulnerabilities.
2. Privacy contradiction: Google Fonts leaked visitors' IPs to a third party. Removed; system fonts only, CSP now allows own origin only.
3. Overstated claim: "strict CSP" while allowing inline scripts (needed by Next). Wording corrected on the Privacy page.
4. API crash: a JSON body of `null` caused a 500. Body shape is now validated. Added same-origin check, request cap, and order counters.
5. Study hydration risk: random order was chosen during render, which can mismatch server and browser. Now chosen after mount.
6. Study validity: the plain listing held less information than the structured one (content confound). Both now contain identical facts; only layout differs. Added a consent gate (18+, anonymous, voluntary).
7. Data: every product is now traceable to a cited source. Added Boka Chaul, Chokuwa Rice, Hathei Chilli, Mizo Ginger, Mizo Tawlhlohpuan; corrected Naga Cucumber districts; removed unsupported descriptions; removed two unverified links.
8. Region facts added with sources: 7.97% of area, 3.78% of population, 200+ ethnic groups (MHA); 22 GI crops (ICAR 2025).
9. Accessibility: darker text and accent colours for better contrast; reduced-motion support; site icon added.

Known limits: no browser-level test was run; DoNER and NEDFi links were not confirmed by search; study data is a self-selected pilot; one person can still submit more than once.
