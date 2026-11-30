# Donut Duel: The 1 kg High-Protein Recipe

Entry for the make.fun competition
[u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/competitions/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
("Donut Duel: The 1 kg High-Protein Recipe").

One complete donut recipe for 1 kg of high-protein flour: exact amounts of
flour, yeast, sugar, eggs, milk, butter and salt; kneading, proofing and
frying steps with times and temperatures; two topping/glaze variations; and
three fail-proof tips for donuts that are not greasy, rise fully and stay
soft.

## How to run

Requires Node 22 or later. It writes the recipe to
`${MAKEFUN_OUTPUT_DIR}/entry.txt` (defaults to `/output` when the variable
is unset):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program is deterministic, uses no network, and reads nothing outside
this repository.

## License

MIT — see [LICENSE](LICENSE).
