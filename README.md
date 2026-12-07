# AHA Product Line-up website

A static website: no build step and no server code. Open `index.html` in a browser to test it on your computer.

## Folder contents

- `index.html`: the page itself (layout, styles, scripts)
- `data.js`: all products and specs (panels, podiums, parts, accessories, EVC, Healthcare)
- `i18n.js`, `i18n_data.js`: English / Korean / Uzbek text
- `pdfs.js`: which PDF belongs to which model
- `img/`, `hero/`, `about/`: photos
- `pdf/`: product spec sheets
- `catalog/`: full catalogs

## To update a product later

Edit `data.js`. To add a PDF, put the file in `pdf/` and add a line to `pdfs.js`.
