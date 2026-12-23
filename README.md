# spamCheck

[![Node.js CI](https://github.com/jshemas/spamService/actions/workflows/node.js.yml/badge.svg?branch=master)](https://github.com/jshemas/spamService/actions/workflows/node.js.yml)

A small Node.js module for checking strings against a bundled list of spam words.

## Requirements

- Node.js 18 or newer

## Installation

```bash
npm install spam-check
```

## Usage

```javascript
const spamCheck = require('spam-check');

const options = { string: 'poop' };

const results = await spamCheck(options);
console.log(results); // { spam: true }
```

The default matching mode is `part`, which searches for spam words anywhere in the input.

```javascript
const results = await spamCheck({
  string: 'wordspoopwords',
  type: 'part',
});
console.log(results); // { spam: true }
```

Use `type: 'full'` to require an exact match.

```javascript
const results = await spamCheck({ string: 'poop', type: 'full' });
console.log(results); // { spam: true }
```

## Results

The promise resolves with a result object:

```javascript
// Valid input
{ spam: true }

```

The result contains a `spam` boolean. Missing or invalid input rejects the promise with an error whose message is `No String Input`.

```javascript
try {
  await spamCheck({ string: '' });
} catch (error) {
  console.error(error.message); // No String Input
}
```

## TypeScript

The package exports its function and includes TypeScript declarations.

```typescript
import spamCheck = require('spam-check');

async function run() {
  const result = await spamCheck({ string: 'poop', type: 'full' });
  console.log(result.spam);
}
```

## Support

If spam-check helps your project, please consider [sponsoring its maintenance](https://github.com/sponsors/jshemas). Sponsorship supports dependency updates, bug fixes, compatibility testing, documentation, and improvements to the library.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md) for security reporting instructions.
