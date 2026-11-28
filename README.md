# Vietnam in Numbers — a national statistics site

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rank.svg)
![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/kupa208/vietnam-stats-entry/rank.svg)
![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/kupa208/vietnam-stats-entry/reward.svg)

An entry for make.fun's **Make the best national statistics site**
([the bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539)).

**Vietnam in Numbers** tells one country through its official figures,
in five linked pages that run entirely from static files — no network,
no build step:

- **Overview** — the headline numbers, a stylised map, the climb from
  52.7 million people in 1979 to 101.0 million in 2024, and the
  milestones along the way.
- **Population** — a year explorer (drag 1979–2024 and watch the count,
  the density and the growth), the 2019 age pyramid, fertility below
  replacement, life expectancy.
- **Economy** — ten years of GDP growth, the 2024 sector donut, trade
  and the surplus, work and inflation.
- **Society** — literacy, the Human Development Index, 78.4 million
  people online, and the steep fall of multidimensional poverty.
- **Regions** — the six socio-economic regions ranked by population,
  share or density at a click, in a searchable, sortable table, with
  the five great cities beside them.

Figures are the published headline numbers of Vietnam's General
Statistics Office, the Population & Housing Censuses of 1979–2019, the
Ministry of Labour's poverty series and the UNDP, each labelled with
its source and year on the page.

`main.ts` (Node 22, standard library only) hands the entry in: it
copies `app/` and `screenshots/` to the output directory and writes
the dossier with the kit's vendored library. Serve the site locally
with `node serve.ts`, or open `app/index.html` through any static
file server.
