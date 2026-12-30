# Animated Webcam Frame

Use `?effect=autumn-lights` for glowing maple-leaf lights in orange, gold,
rust, and amber. Combine with `?frame=none&effect=autumn-lights` for lights alone.
The `'autumn-lights'` block in `config.js` controls `sides` (`'all'` or `'top'`),
spacing, bulb dimensions, inset, leaf `colors`, `veinColor`, `wireColor`,
`holderColor`, and `twinkle`. Reduced-motion preferences disable twinkling.

Standalone version of StreamElements overlay `622a533970978232a446043e`.

## Use in OBS

1. Upload this entire folder to any static web host.
2. Add an OBS **Browser Source** pointing to the hosted `index.html` URL.
3. Set the Browser Source width to **1920** and height to **1080**.

You can also enable **Local file** in OBS and select `index.html` directly.

## Customize

Use `?effect=new-year-lights` for a draped strand of warm gold bulbs with
illuminated “Happy New Year” lettering at the top center. Use
`?frame=none&effect=new-year-lights` to show the lights on their own. In the
`'new-year-lights'` block in `config.js`, set `bannerText` to change the message
or clear it for bulbs alone. Set `letterSize` for the maximum letter size in
pixels and `sides: 'all'` to extend the top strand around the frame. The same block
controls `spacing`, `bulbSize`, `inset`, `wireColor`, `colors`, and `twinkle`.
Reduced-motion preferences keep the bulbs steady.

Use `?frame=win98` for a Windows 98-style beveled window border and blue
title bar with decorative minimize, maximize, and close buttons. The camera
opening stays transparent and the frame fits the browser source dimensions.
Edit `win98.title` in `config.js` to change the title. Size settings in the same
block are `borderWidth`, `titleBarHeight`, `fontSize`, `buttonSize` (height),
and `buttonWidth`, all in
pixels. The title bar grows as needed to fit the text and buttons.
Customize the title-bar gradient with `win98.gradientStart` and `win98.gradientEnd`.
Combine it with effects, for example `?frame=win98&effect=snow`.

Stack effects with commas in the URL, for example
`index.html?effect=snow,xmas-lights` or
`index.html?frame=none&effect=leaves,autumn-lights`.
Single-effect URLs still work. Use `?effect=none` to disable all effects.
You can also set `effect: 'snow,xmas-lights'` in `config.js`.
Canvas effects render in this order (back to front): leaves, snow, bats, bats2.
Light strings render above the canvas effects; URL order does not change layering.

Edit `window.OVERLAY_CONFIG` in `config.js`. The original configured
values are preserved: 1920×1080, a 15-second rotation, and yellow/yellow/dark-red
gradient stops.

Use `?frame=none` (or set `frame: 'none'` in `config.js`) to hide the frame.
Other effects still work, for example `?frame=none&effect=halloween-lights`.

Use `?frame=halloween` for a rotating red, orange, and near-black frame.
Combine it with pumpkins using `?frame=halloween&effect=halloween-lights`.

Select an effect with `index.html?effect=bats2` (or set `effect: 'bats2'` in
`config.js`). The `bats2` preset uses articulated, scalloped wings with subtle
membrane ribs, pointed ears, and smooth banking flight. Adjust its count, size,
speed, and colors in the `bats2` config block.

Use `?effect=bats` for the pixel-art bats from
[Timothy Guo's Bat Pixel Art Animation](https://codepen.io/timothyguo/pen/jbarzP).
The seven original animation frames are cached locally and drawn with crisp
pixels. Adjust count, flight/flap speeds, body/outline/eye colors, and size in
the `bats` config block. Sprite sizes round to multiples of 64 pixels.

The package makes no StreamElements requests and uses no external libraries.
 
Use `?effect=xmas-lights` for a glowing, twinkling light string around all four
edges. Adjust spacing, bulb dimensions, inset, colors, and twinkle in the
`'xmas-lights'` block in `config.js`. Inspired by
[Toby J's Pure CSS Christmas Lights](https://codepen.io/tobyj/pen/QjvEex),
with a continuous perimeter wire and inward-facing bulbs on every side.
The original mask is stored locally at `assets/frame-mask.png`.

Both light effects support `wireColor` and `holderColor` in their config blocks.
Halloween lights also support `holderOutlineColor` for the holder's border.
Set `sides: 'top'` in either light effect's config block for lights along only
the top edge, or `sides: 'all'` (the default) for all four edges.

Use `?effect=halloween-lights` for small glowing jack-o'-lantern lights around
all four edges, with orange pumpkin ribs, warm yellow faces, and a gentle twinkle.
Adjust spacing, bulb dimensions, inset, body color (`color`), face color, and
twinkle in the `'halloween-lights'` block in `config.js`. Set `twinkle: false`
for steady lights. Reduced-motion preferences also disable the twinkle.
Pumpkins alternate between `color` / `faceColor` and `secondColor` /
`secondFaceColor` around the perimeter. Set both pairs alike for a single palette.
