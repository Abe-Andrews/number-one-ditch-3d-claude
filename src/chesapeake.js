'use strict';
// Chesapeake: Abe and Hannah's street and condo. (All the words are from the 2-D game. So far: the
// places themselves. The story, the dog and the golf course come next.)
(function () {
  const { W, G } = E, C = E.Cp, I = E.Ci, X = C.X, Z = C.Z, IX = I.X, IZ = I.Z, UP = I.UP, N = 'Nate', PI = Math.PI;
  const { S, p, script, wait, fade, say, lines } = G; let F = {};

  const spot = (x, z, r, go, label, o) => W.spots.push(Object.assign({ x, z, r, label, go: () => { S.partner = null; script.run(typeof go === 'function' ? go() : lines(...[].concat(go).map((t) => (Array.isArray(t) ? t : [null, t])))()); } }, o));
  const goTo = (id, x, z, yaw, o) => () => G.travel(id, x, z, yaw, o);

  function street() {
    const s = (tx, tz, r, ...t) => spot(X(tx), Z(tz), r, t);
    spot(-11.25, -2.2, 1.7, goTo('condo', IX(11.9), IZ(16.4), PI), 'Go in');
    spot(X(17.6), Z(13), 1.7, goTo('condo', IX(2.3), IZ(5.1), PI / 2, { y: 0 }), 'Go in');
    s(33.6, 15.4, 2.6, 'A silver Jeep, parked in the driveway.'); s(25.2, 32.6, 2.6, 'The neighbors\' black SUV. Very shiny.'); s(42.4, 9, 2.6, 'A black SUV in one of the visitor spots.'); s(42.4, 18, 2.6, 'A blue SUV in a visitor spot. Somebody has company.');
    s(30.8, 13.35, 1.7, 'A little fenced-in spot for the trash and recycling.'); s(16, 11.5, 1.5, 'A wood privacy fence between their patio and the neighbors\'.');
    for (const z of [13.6, 14.5]) s(14.6, z, 1.1, 'A white plastic lawn chair, pointed at the golf course. Front-row seats.'); for (const z of [7.4, 15.8]) s(17.4, z, 1.4, 'An air conditioner, humming away. Virginia summers do not mess around.');
    s(18, 19.2, 1.9, 'A big round bush by the corner of the house. Abe\'s hiding spot.'); s(3, 6, 2.4, 'A sand bunker. Nate the geologist: mostly quartz. Nate the golfer: avoid.'); s(2, 22, 2, 'Another sand bunker. There is a golf ball buried in it. Nate leaves it for its owner.');
    for (const [x, z] of [[36.6, 12.5], [36.8, 21.5]]) s(x, z, 1.2, 'A black lamp post.'); s(26, 6.4, 1.6, 'Another duplex, a lot like Abe and Hannah\'s, with a big half-round window. Nobody answers.');
  }

  function condo() {
    const d = (tx, tz, r, ...t) => spot(IX(tx), IZ(tz), r, t, null, { y: 0 }), u = (tx, tz, r, ...t) => spot(IX(tx), IZ(tz), r, t, null, { y: UP });
    spot(IX(12.1), IZ(18.7), 1.3, goTo('street', -11.25, -1.2, 0), 'Go out', { y: 0 }); spot(IX(1.4), IZ(5.1), 1.2, goTo('street', X(16.6), Z(13), -PI / 2), 'Go out', { y: 0 });
    d(2, 3.9, 1.1, 'A huge monstera plant. It is thriving. Somebody in this house has a green thumb.'); d(5.6, 3.5, 1.4, 'A dark carved sideboard. Bottles, candlesticks, a little plant and a lamp on top.'); d(5.6, 6, 1.7, 'A light wood table and four white spindle-back chairs.'); d(9.4, 7.8, 1, 'Romulus\'s food and water bowls, up on a little wooden stand.');
    d(1.3, 14.4, 1.7, 'The fireplace: a white mantel and a marble surround, with a window on each side looking out at the golf course.'); d(1.2, 9.3, 1.1, 'A white cabinet with glass doors, and a lamp with a pleated shade on top.'); d(2.1, 10.75, 1, 'Romulus\'s bed. Plush, and absolutely covered in dog hair.'); d(4.6, 10.35, 1.1, 'A cream armchair.'); d(5.3, 14.1, 1.4, 'A dark wood trestle coffee table, with a wooden bowl on it.'); d(8.6, 11.9, 0.95, 'A little cream end table with a drawer, and a brass lamp with a crystal shade.'); d(8.3, 14.1, 1.6, 'The cream couch. Comfy. Prime real estate.'); d(8.9, 18.5, 1, 'A small wooden chest of drawers, with a pothos on top.');
    d(5.2, 17.75, 1, 'A reading chair by the big window, a knit blanket over the arm. A book lies face-down on the cushion, holding somebody\'s place.', [N, 'Hannah\'s chair. She\'s at work. She will know if I move that book.']); d(6.35, 17.7, 0.8, 'A little side table: a mug of tea gone cold, a candle, and a pile of bookmarks.'); d(4, 18.2, 0.85, 'A to-be-read pile: A Court of Thorns and Roses, Throne of Glass, Crescent City... It\'s mostly Sarah J. Maas, and it is not getting any shorter.', 'A sticky note on top: DO NOT MOVE. IT\'S IN ORDER.');
    d(10.6, 3.5, 1.1, 'A stainless fridge. On the door, under a crab-shaped magnet: a picture from Abe and Hannah\'s wedding.', 'Nate in a gray suit, arms crossed, looking VERY serious, next to a big leafy bush.', [N, 'I remember this. Great venue. And THAT bush. Everybody at the wedding noticed that bush.']); d(12.82, 3.5, 0.95, 'A glass-top range, with the microwave right above it.'); d(13.6, 3.5, 0.7, 'The dishwasher.'); d(15.1, 3.5, 1, 'The kitchen sink.'); d(14.75, 6.7, 1.5, 'The breakfast bar.');
    d(20.2, 5, 1.6, 'The washer and dryer face each other across the laundry room. Like a standoff.'); d(15.75, 15.3, 1.05, '...It\'s a toilet, Nate.'); d(17.8, 18.1, 1.5, 'A bathtub with a leafy shower curtain: green leaves and little yellow flowers.'); d(23.1, 11.6, 1, 'A closet with white bifold doors.'); d(25, 11.6, 1, 'The other closet. Also white bifold doors. Two closets: one each.');
    d(25.4, 14.55, 1, 'A white nightstand, and a lamp made of stacked amber glass balls under a burlap shade.'); d(24.4, 16, 1.5, 'Abe and Hannah\'s bed: green and white sheets, green pillowcases. Unmade.'); d(25.4, 17.5, 0.95, 'A dark wood nightstand, with a white-shaded lamp.'); d(21.1, 18.5, 1.1, 'A cream dresser with fancy brass pulls.');
    u(1.4, 5.4, 1.2, 'The big loft window, looking out over the golf course.'); u(2.75, 3.4, 0.75, 'A brass floor lamp with a pleated shade.'); u(3.5, 3.5, 0.75, 'A yellow electric guitar. Abe\'s, obviously. It matches the cables.'); u(6.3, 3.5, 1.3, 'A big TV on a cherry console. It\'s showing the ocean. Very relaxing.'); u(6.3, 5.15, 1.3, 'A big gray ottoman. Somebody left a game of cards on it.'); u(6.3, 7.3, 1.7, 'A light gray couch, piled with striped pillows and a fuzzy white throw.');
    u(16, 10.1, 0.8, 'A black floor lamp with a white shade.'); u(20.8, 11, 0.8, 'A gray office chair. It spins. Nate spins it.'); u(16.75, 15, 1.7, 'The spare bed: a black iron headboard and a white comforter with gray vines. Made, for once.'); u(18.3, 15, 0.9, 'A dark wood chest at the foot of the bed.'); u(21.4, 18.5, 1.3, 'A white cube shelf: books, a whole row of records, two Catan boxes and little speakers, with a printer, a record player and a lamp on top.'); u(24.7, 18.5, 1.3, 'Three more of Abe\'s guitars, leaning in the corner. How many guitars does one man need? More. The answer is always more.'); u(24.55, 9.6, 0.8, 'Two framed vintage guitar ads: old-timey paintings, with speech bubbles about guitars.'); u(25.45, 9.6, 0.75, 'A framed concert poster: WILCO, at the Dome in Virginia Beach. Seagulls and beach umbrellas.'); u(19.4, 18.7, 1.2, 'A double window, right over the front door.');
    u(16.2, 5.2, 1.4, 'A bathtub behind sliding glass doors.'); u(19, 3.4, 1, 'The upstairs vanity.'); u(19.8, 6.4, 1, 'Another toilet. Still a toilet, Nate.'); u(20.8, 4.4, 1.4, 'Shelves crammed with stuff: a LEGO Technic box, a shoe box, a coil of yellow guitar cable, and a framed jersey number 5, signed by everybody.'); u(23.2, 3.5, 1.1, 'Jackets, a plaid shirt, and a garment bag on the rod.'); u(25.4, 4.4, 0.7, 'A tweed guitar case. "Vintage," Abe would say.'); u(21.6, 7.6, 0.75, 'A sunburst acoustic guitar on a stand. One of Abe\'s. There are a LOT of Abe\'s guitars.'); u(21.6, 8.5, 0.7, 'A black electric guitar with a white pickguard. Another one of Abe\'s.'); u(25.4, 6, 0.8, 'A little guitar amp. Nate leaves the volume knob alone.'); u(25.3, 8, 1, 'Boxes, zippered storage bags, and an ugly Christmas sweater with a gingerbread man on it, dumped on top.');
  }

  function* arrive() {
    yield fade(0, 0.9); yield wait(0.3);
    yield say(N, 'This is Abe and Hannah\'s street. Their place is across from the visitor parking, and the front door is around the side, past the garage.'); F.arrived = true;
  }

  E.level('chesapeake', {
    tag: 'CHESAPEAKE', area: 'street', zones() {}, ambient() {}, music: () => 'home',
    start() { F = S.f; p.x = X(52); p.z = Z(2.5); p.y = 0; p.yaw = p.camYaw = -PI / 2; },
    setup(id) { (id === 'street' ? street : condo)(); },
    begin: arrive,
    respawn() {},
    title(t) { const a = t * 0.05 + 0.75; return [[Math.sin(a) * 27 - 4, 8 + Math.sin(t * 0.13) * 1.4, Math.cos(a) * 25 - 4], [-9, 3, -8], 0.9, [-6, 0, -4]]; },
    draw() {}, goal: () => (W.cur === 'street' ? [-11.25, -2.2] : null), dots: () => [],
  });
}());
