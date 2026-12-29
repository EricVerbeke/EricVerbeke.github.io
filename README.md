# Eric Verbeke's website

Source for <https://ericverbeke.github.io>. It is a [Jekyll](https://jekyllrb.com) site built by GitHub Pages: every push to the `master` branch is published automatically, usually within a minute or two.

All of the edits below can be made in GitHub's web editor or in a local copy.

## Common updates

### Add a publication

1. Open [`_data/publications.yml`](_data/publications.yml).
2. Copy an existing entry to the top of the list (the page shows papers in file order, newest first) and edit it:

   ```yaml
   - title: "Title of the paper"
     authors: "A Author, EJ Verbeke, B Author"
     venue: "Journal Name"
     year: 2026
     url: "https://doi.org/..."
     image: "publications/short_name.jpg"
   ```

   "EJ Verbeke" is bolded automatically. `year` can be left empty; the paper is then listed under "In press".
3. Add the image named in `image:` to the `images/` folder (see next section).

Papers are grouped under year headings, and the first four entries in the file also appear on the homepage under "Recent Publications".

To add link buttons to a paper's card, add any of these optional lines to its entry:

```yaml
     pdf: "https://..."        # or "/files/name.pdf" for a file in files/
     preprint: "https://..."
     code: "https://..."
```

### Make a first-page image for a paper

On a Mac, from the repository folder:

```
scripts/pub_thumb.sh path/to/paper.pdf short_name
```

This saves the first page as `images/publications/short_name.jpg`. The PDF itself is not added to the site. Any other image works too: put it in `images/` and give its file name in `image:`.

### Add a new tab (page)

1. Create a file in `_pages/`, for example `_pages/talks.md`:

   ```markdown
   ---
   layout: archive
   title: "Talks"
   permalink: /talks/
   ---

   Page text goes here, written in Markdown.
   ```

2. Add it to the top bar in [`_data/navigation.yml`](_data/navigation.yml):

   ```yaml
     - title: "Talks"
       url: /talks/
   ```

Tabs appear in the order they are listed. To hide a tab without deleting its page, put `#` in front of its two lines. The Portfolio page (`/portfolio/`) is currently hidden this way.

### Update the CV

Replace `files/Verbeke_CV.pdf` with the new PDF, keeping the same file name. The "CV" tab links straight to that file, and the old address `/cv/` redirects to it.

### Change the homepage text

Edit [`_pages/about.md`](_pages/about.md). A line starting with `## ` makes a section heading. The title shown in the browser tab and in search results is the site title plus the tagline, both set in [`_config.yml`](_config.yml), as is the short `description` used in search results and link previews.

### Change the homepage figure

The research overview on the homepage is five files in `images/`: `summary_figure_wide_light.svg`, `summary_figure_wide_dark.svg`, `summary_figure_stacked_light.svg` and `summary_figure_stacked_dark.svg` (desktop and phone layouts, in light and dark colors), plus `summary_figure.png`, the picture shown when a link to the site is shared. They are drawn by a Python script (`build_figure.py`, using matplotlib) that is kept outside this repository. To change the figure, edit and re-run that script, then replace the five files, keeping their names. The description read by screen readers is in `_includes/summary-figure.html`.

### Change the photo, tagline, or profile links

Edit the `author:` section of [`_config.yml`](_config.yml). The photo is `images/profile.jpg`. A profile link (Google Scholar, ORCID, GitHub, X, LinkedIn) is shown when its value is filled in; the X handle goes in the `twitter:` setting. The same links appear in the footer of every page.

### Change the browser-tab icon

Replace `images/favicon.svg`, `images/favicon-32.png` (32 x 32) and `images/apple-touch-icon.png` (180 x 180), keeping the file names.

### Change colors

All theme colors are at the top of [`_sass/_theme.scss`](_sass/_theme.scss): one block for the light theme, one for the dark theme.

### Change how much a paper's image enlarges on hover

On desktop, a paper's image grows while the mouse is over it. The size is the `--pub-zoom` value near the top of [`_sass/_publications.scss`](_sass/_publications.scss) (1.4 means 1.4 times; 1 turns the effect off).

### Use math on a page

Add `mathjax: true` to the page's front matter (the block between the `---` lines at the top of the file).

## Where things are

| Path | What it holds |
|---|---|
| `_config.yml` | Site title, description, author details |
| `_data/navigation.yml` | Tabs in the top bar |
| `_data/publications.yml` | Publication list |
| `_pages/` | One file per page |
| `images/`, `files/`, `media/` | Images, downloadable files, animations |
| `_includes/`, `_layouts/` | HTML templates |
| `_sass/`, `assets/` | Styles and scripts |
| `scripts/` | Helper scripts (not published) |

## Preview locally

With Ruby and Bundler installed:

```
bundle install
bundle exec jekyll serve --config _config.yml,_config.dev.yml
```

Then open <http://localhost:4000>. Restart the server after editing `_config.yml`.

## Credits

Built on the [academicpages](https://github.com/academicpages/academicpages.github.io) template by Stuart Geiger, a fork of the [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) Jekyll theme, © 2016 Michael Rose, released under the MIT License (see `LICENSE`).
