// Run the compilation check against isolated scenes without the game baseline.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'blank-landings-'));
try {
  fs.mkdirSync(path.join(dir, 'village'));
  fs.writeFileSync(path.join(dir, 'village', 'inn.txt'), `*label answer
*set asked true
*gosub clock
The innkeeper answers.
*return
*label clock
*set minutes 5
*return
*label sometimes
*if (asked)
  *return
The innkeeper answers.
*return
`);
  fs.writeFileSync(path.join(dir, 'combat.txt'), `*label start
*choice
  # Aim
    *goto fight_target_multi
  # New action
    *goto unknown_menu
*label fight_target_multi
*choice
  # Cancel
    *finish
*label unknown_menu
*choice
  # Stop
    *finish
`);
  fs.writeFileSync(path.join(dir, 'story.txt'), `*label start
*choice
  # Complete
    *goto complete
  # Missing else
    *goto partial
  # Empty nested arm
    *goto nested
  # Helper
    *gosub describe
    *goto bare
  # Same destination without helper
    *goto bare
  # Narrated answer in another file
    *gosub_scene village/inn answer
    *goto bare
  # A helper that can return silently
    *gosub_scene village/inn sometimes
    *goto skipped
  # Earlier page break
    *if (night)
      *page_break Leave
      *goto complete
    You wait until the morning.
    *goto bare
*label describe
*if (night)
  The moon rises.
*else
  The sun rises.
*return
*label complete
*if (night)
  *if (rain)
    Rain falls.
  *else
    Stars shine.
*elseif (rain)
  Clouds gather.
*else
  The sun shines.
*choice
  # End
    *finish
*label partial
*if (night)
  Stars shine.
*choice
  # End
    *finish
*label nested
*if (night)
  *if (rain)
    *set wet true
  *else
    Stars shine.
*else
  The sun shines.
*choice
  # End
    *finish
*label bare
*choice
  # End
    *finish
*label skipped
*choice
  # End
    *finish
`);
  const result = spawnSync(process.execPath, [path.join(__dirname, 'lint_blank_landing.js'), '--check', dir], { encoding: 'utf8' });
  assert.equal(result.status, 1, result.stderr);
  const flagged = Array.from(result.stderr.matchAll(/ -> (\w+) \(/g), m => m[1]);
  assert.deepEqual(flagged.sort(), ['bare', 'nested', 'partial', 'skipped', 'unknown_menu'], result.stderr);
  console.log('Blank landing regression checks passed.');
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
