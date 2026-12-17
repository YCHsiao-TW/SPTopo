# SPTopo

**A browser-based web application for visualizing biodiversity occurrence data for everyone**

[![Web application](https://img.shields.io/badge/Web_app-SPTopo-287A64)](https://ychsiao-tw.github.io/SPTopo/)
[![Preprint DOI](https://img.shields.io/badge/Preprint-10.3897%2Farphapreprints.e226149-blue)](https://doi.org/10.3897/arphapreprints.e226149)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[**Launch SPTopo**](https://ychsiao-tw.github.io/SPTopo/) | [Read the preprint](https://doi.org/10.3897/arphapreprints.e226149) | [Releases](https://github.com/YCHsiao-TW/SPTopo/releases) | [Report an issue](https://github.com/YCHsiao-TW/SPTopo/issues)

## Overview

SPTopo is a free, open-access, browser-based bio-topographic mapping platform for visualizing species occurrence records with geographic and elevational context. It helps researchers create publication-ready distribution maps without installing desktop GIS software or writing code, while offering a reproducible R workflow for advanced customization and offline map reproduction.

SPTopo is designed for taxonomists, systematists, biogeographers, ecologists, conservation practitioners, museum curators, students, and citizen scientists. It supports descriptive mapping, exploratory visualization, biodiversity monitoring, and scientific figure preparation.

The platform runs as a static web application implemented in HTML, CSS, and JavaScript. Imported occurrence tables are processed in browser memory rather than uploaded to a processing server. Online map layers and DEM sampling may request geographic tiles from external data providers.

## Key features

| Feature | Description |
| --- | --- |
| Occurrence data | CSV import, automatic or manual column mapping, coordinate validation, data inspection, and taxon-based and geographic filtering. |
| Bio-topographic mapping | Terrestrial elevation (0–9,000 m), continuous ocean bathymetry (0–11,000 m), hillshade, coastlines, administrative boundaries, freshwater layers, and optional street basemaps. |
| Elevation distributions | User-supplied or DEM-estimated elevations, taxon-specific boxplots, jittered observations, sample sizes, summary statistics, and DEM comparison tables. |
| Spatial co-occurrence | Configurable coordinate aggregation, presence-based and record count-based pie symbols, site IDs, and site reference tables. |
| Scientific cartography | Custom colors, marker shapes, legends, map projections, geographic extents, page dimensions, graticules, north arrows, scale bars, and italicized taxon names. |
| Figure export | PNG, SVG, PDF, and batch ZIP exports for composite and individual-taxon maps. |
| Figure captions | Editable, automatically generated figure captions describing taxa, colors, and symbols, as described in the preprint. |
| Reproducible R workflow | Downloadable R scripts, map settings, occurrence records, and underlying geographic assets for local reproduction and customization. |
| Project persistence | Save complete projects or settings for future revisions. |
| Multilingual interface | Eleven interface languages: English, Traditional Chinese, Simplified Chinese, Spanish, French, German, Japanese, Korean, Russian, Arabic, and Hindi. |

The research workflow described in the preprint includes terrestrial biome boundaries and hierarchical administrative layers. Available layers and their geographic coverage depend on the software release and underlying datasets. The live application may evolve independently of the archived research release.

## Quick start

1. Open [SPTopo](https://ychsiao-tw.github.io/SPTopo/) in a modern web browser.
2. **01 Data:** import an occurrence CSV, use a built-in demonstration dataset, or download a CSV template. Check the detected columns, valid records, and selected taxa.
3. **02 Style:** select the map extent, projection, basemap, geographic layers, marker styles, and legends. Use the Legend studio for further customization.
4. Explore the **Elevation distribution** view if elevational patterns are relevant to your study.
5. **03 Export:** export a map, individual-taxon maps, or a complete project. Open **R map code** to download a reproducible R bundle.

### Input data

Occurrence coordinates must be provided as longitude and latitude in decimal degrees using WGS 84 (EPSG:4326). Longitude and latitude are required; a taxon/group column is recommended for multi-taxon mapping. An optional numeric elevation column (metres) can be selected in the elevation module.

Example CSV (synthetic records):

```csv
Longitude,Latitude,Taxon,Elevation
120.65,24.15,Species A,85
121.03,23.98,Species B,950
121.12,24.10,Species C,1800
```

Use UTF-8 encoding. SPTopo reports excluded coordinate rows and provides diagnostics for records inside and outside the map frame, sampling sites, and selected taxa. Input coverage is limited to approximately 85°S–85°N for the documented geographic layers.

## Mapping and visualization

### Geographic layers and projections

- Global and regional views, configurable geographic bounds, fit-to-record controls, and interactive map-frame selection.
- Web Mercator (EPSG:3857), Equal Earth, and Robinson projections in the documented research release, with antimeridian-crossing extents and Atlantic- or Pacific-centred views where supported.
- Hypsometric terrestrial terrain, continuous marine bathymetry, optional land and ocean contours, and adjustable hillshade.
- Country and subnational boundaries and labels, subject to available source coverage.
- OpenStreetMap-derived coastlines, rivers, lakes, reservoirs, and optional online OpenStreetMap Standard street tiles.
- Independently configurable map furniture, legends, page aspect ratios, dimensions, and orientations.

For an antimeridian-crossing extent, enter a western longitude greater than the eastern longitude (for example, 165° to −145°).

### Spatial co-occurrence

Coordinate aggregation groups records whose longitude and latitude match after independent rounding to a selected precision of two to six decimal places (default: five), using round-half-to-even rounding. Multi-taxon sites are represented by pie symbols with equal sectors for presence-based mapping or sectors proportional to record counts. Aggregation can be disabled to display individual records separately.

These symbols describe spatial co-occurrence at the selected coordinate precision; they do not establish simultaneous occurrence, relative abundance, or ecological interactions.

### Elevation distribution

Choose an original CSV elevation column, request DEM-based elevation estimates, or use the available CSV-first missing-value workflow. DEM estimates can be compared with supplied measurements. The current repository documents fixed zoom-12 DEM sampling independently of the visible map zoom.

The elevation module supports unique-site or record-level statistical summaries. Boxplots display the median, interquartile range, minimum–maximum whiskers, jittered observations, and sample size. Large point clouds may be visually subsampled while summary statistics use all eligible records. Summary and DEM comparison CSVs are available separately.

DEM estimates are not field measurements. Their accuracy depends on the underlying elevation data, coordinate quality, terrain, and source coverage.

## Scientific figure export and reproducibility

- **PNG:** raster figures with configurable output dimensions.
- **SVG:** vector text, markers, and supported geographic layers with embedded raster terrain or street basemaps where applicable.
- **PDF:** browser map exports embed raster imagery; R-generated PDF output depends on the R graphics workflow.
- **Batch ZIP:** composite and individual-taxon maps, with site reference tables and source notes.
- **Projects and settings:** save occurrence records and map configuration, or settings alone, for future revisions.

### Reproduce a map in R

Download the editable ZIP from the **R map code** panel and extract it. The bundle includes `map.R`, `config.json`, `occurrences.csv`, `install_packages.R`, documentation, and the geographic assets required for the exported view.

From the extracted directory, run:

```sh
Rscript install_packages.R
Rscript map.R
```

The script can also be run in RStudio or Positron. Required R packages include `sf`, `terra`, `ggplot2`, `jsonlite`, `png`, `showtext`, `sysfonts`, and `systemfonts`. Internet access is needed to install missing dependencies. Once dependencies and required data are available locally, set `allow_download` to `false` in `config.json` for offline reproduction. PDF and SVG outputs require Cairo support.

The bundle preserves the selected geographic view and supports further editing of occurrence records, symbols, legends, and annotations. For some basemap layers or changes to extent and projection, additional geographic assets or a newly exported bundle may be required. See the exported `SOURCES.txt`, `export_notes.json`, and bundle documentation. Small differences between browser and R rendering may occur.

## Demonstration and research validation

The preprint demonstrates SPTopo with simulated terrestrial and marine datasets, not actual species observations:

- **Figure 1:** Taiwan terrain map of three simulated taxa (45 occurrence records across 39 unique localities), including spatial co-occurrence symbols.
- **Figure 2:** Pacific Ocean bathymetric map of three simulated marine taxa across eight localities.
- **Figure 3:** DEM-estimated elevational distributions of the three terrestrial taxa.
- **Figure 4:** R bundle export and a reproduced map generated in RStudio.

The demonstration CSVs and example R package are provided as supplementary materials to the [preprint](https://doi.org/10.3897/arphapreprints.e226149).

These examples demonstrate the reported workflow; they do not constitute exhaustive validation across every possible location, device, browser, or dataset.

## Data sources and limitations

SPTopo combines geographic data from established public sources. The research release described in the preprint uses Mapzen/Tilezen Terrain Tiles (including SRTM, GMTED2010, and ETOPO1), Natural Earth administrative and hydrographic datasets, RiverATLAS, HydroLAKES, and OpenStreetMap. The evolving application may use updated sources, including Overture Maps/OSM-derived freshwater data. Refer to the application's **Data sources & methods** panel, [third-party notices](THIRD_PARTY_NOTICES.md), and export metadata for the precise versions, processing methods, and attribution requirements applicable to the map being produced.

SPTopo is a descriptive occurrence-mapping and figure-preparation tool, not a species distribution model (SDM) or ecological niche model (ENM). It does not infer species ranges, habitat suitability, true absences, or correct uncertainty in occurrence coordinates. Users are responsible for data quality, taxonomic identification, and interpretation of geographic sampling gaps. Geographic datasets have resolution and coverage limitations, and larger export images do not increase the accuracy of underlying measurements. Online basemap services are subject to provider availability and usage policies.

## Repository layout

- [dist/](dist/) contains the browser application and bundled map data.
- [scripts/](scripts/) contains data preparation tools. Running them can replace bundled assets.
- [docs/](docs/) contains example maps, R validation notes and [historical test notes](docs/WORLD_TESTING.md).
- [tests/](tests/) contains automated checks.
- [reports/](reports/) contains validation reports.

## Local development and testing

The web application is platform-independent. To serve the existing `dist` directory locally, run from the repository root:

```sh
python3 -m http.server 8000 --directory dist
```

Open `http://localhost:8000/` in a browser. Internet access may still be required for online geographic data.

The repository provides automated checks through `npm test`. Follow the repository's development setup and native Canvas requirements. The checks cover data handling, localization, rendering, project compatibility, geographic layers, elevation summaries, and exports, but do not exhaustively test all live upstream services and browser/device combinations.

## Citation

If you use SPTopo in your research, please cite the following preprint and record the software release or commit used to produce your results:

> Hsiao, Y.-C. & Hu, F.-S. (2026). SPTopo: A browser-based web application for visualizing biodiversity occurrence data for everyone. *ARPHA Preprints*, e226149. https://doi.org/10.3897/arphapreprints.e226149

Posted 4 December 2026. This is a preprint and has not been peer reviewed.

### BibTeX

```bibtex
@misc{HsiaoHu2026SPTopo,
  author       = {Hsiao, Yu-Chun and Hu, Fang-Shuo},
  title        = {{SPTopo}: A browser-based web application for visualizing biodiversity occurrence data for everyone},
  year         = {2026},
  month        = dec,
  publisher    = {ARPHA Preprints},
  howpublished = {Preprint},
  doi          = {10.3897/arphapreprints.e226149},
  url          = {https://doi.org/10.3897/arphapreprints.e226149}
}
```

The research release described in the paper is SPTopo v1.0.1. See [CITATION.cff](CITATION.cff) and the [software releases](https://github.com/YCHsiao-TW/SPTopo/releases) for software citation and version information. Cite original occurrence and geospatial datasets as appropriate, and retain required map attribution.

## Authors

**Yu-Chun Hsiao** — Department of Life Sciences, National Chung Hsing University, Taichung, Taiwan. [ORCID: 0009-0006-1635-119X](https://orcid.org/0009-0006-1635-119X)

**Fang-Shuo Hu** — Natural History Museum Denmark, University of Copenhagen, Copenhagen, Denmark. [ORCID: 0000-0003-1269-8904](https://orcid.org/0000-0003-1269-8904)

For academic correspondence, see the preprint. For software questions and bug reports, use [GitHub Issues](https://github.com/YCHsiao-TW/SPTopo/issues).

## License

The original SPTopo source code and R map templates are distributed under the [MIT License](LICENSE). The preprint is distributed under CC BY 4.0. The Zenodo record for v1.0.1 specifies CC BY 4.0, as reported in the preprint. Third-party datasets, fonts, and software retain their own licenses and attribution requirements, including ODbL 1.0 for OpenStreetMap data and derived land polygons. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Keywords

**Preprint keywords:** biodiversity informatics, taxonomy, occurrence records, distribution maps, topography, research software.

**Additional discovery terms:** biogeography, systematics, species occurrence mapping, species distribution maps, biodiversity visualization, elevation distribution, bathymetry, spatial co-occurrence, scientific cartography, reproducible research, R, browser-based mapping.
