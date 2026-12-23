# spamCheck

[![Node.js CI](https://github.com/jshemas/spamService/actions/workflows/node.js.yml/badge.svg?branch=master)](https://github.com/jshemas/spamService/actions/workflows/node.js.yml)

A simple node module for checking for spam in user inputs. This module comes with a full list of spam words!

## Installation

```bash
npm install spam-check
```

## Usage

```javascript
var spamCheck = require('spam-check');
var options = {'string':'poop'};
spamCheck(options, function(err, results) {
  console.log("err:",err);
  console.log("results:",results);
});
```

You can also set a type flag for either full matches or partial matches. Below is an example for a partial match.

```javascript
var spamCheck = require('spam-check');
var options = {'string':'wordspoopwords','type':'part'};
spamCheck(options, function(err, results) {
  console.log("err:",err);
  console.log("results:",results);
});
```

## Results

Check the return for a `err` flag. If err is set to true, then the input was invalid. Otherwise it will be set to false. The above example will return something like...

```javascript
{ spam: true }
```

## Support

If spam-check helps your project, please consider [sponsoring its maintenance](https://github.com/sponsors/jshemas). Sponsorship supports dependency updates, bug fixes, compatibility testing, documentation, and improvements to the library.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md) for security reporting instructions.
