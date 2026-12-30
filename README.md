# recipe-scaler

Scales a recipe up or down to a number of portions. Used by the kitchen script
and by the web team's recipe pages.

## Run

    node src/cli.js recipes/leek-soup.json 40

Quantities are converted to a bigger unit when that reads better (1500 g comes
out as 1.5 kg). Metric and spoon units only.

For one shopping list across several recipes:

    node src/cli.js shop 40 recipes/leek-soup.json

## Tests

    npm test
