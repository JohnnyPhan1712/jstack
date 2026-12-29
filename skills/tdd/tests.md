# Examples of observable tests

Adapted from [Matt Pocock's test examples](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/tdd/tests.md).

A fully discounted order costs zero. Check the quote the buyer receives.

```js
assert.equal(quote({ amount: 250, discountPercent: 100 }).total, 0)
```

This catches an implementation that always charges at least one. Asserting that an internal coupon function was called would miss it. Repeating the discount algorithm inside the test could repeat the bug too.

For persistence, save through the public interface, then retrieve the result through the normal reader. An assertion on a database row alone misses a broken read path.
