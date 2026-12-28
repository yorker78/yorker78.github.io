# Diagram drafts

Architecture diagrams for the project cards. The site uses the rendered SVGs (copied into `public/assets/img/`); edit a `.dot` file and re-render to change one. Each `.dot` file renders its `.svg` with GraphViz:

```bash
dot -Tsvg home_price.dot -o home_price.svg
```

| Draft | Card | Section |
| --- | --- | --- |
| `home_price.svg` | Home Price ML Pipeline | Process & Solution |
| `canvas_ci.svg` | Canvas Capture | What Could Be Improved |
| `audrey_cluster.svg` | Hello, Audrey! | Process & Solution |
| `af_network.svg` | Atrial Fibrillation Detection | Process & Solution |
| `nn_graph.svg` | Neural Network Library | What Could Be Improved |
| `btree_page.svg` | On-Disk B-Tree | Process & Solution (drawn by `btree_page.mjs`, run with `node`) |
| `xeno_commands.svg` | Hunt the Xenomorph | Process & Solution |
| `bgg_two_tower.svg` | Board Game Recommender | Process & Solution |
| `bgg_results.svg` | Board Game Recommender | Results (drawn by `bgg_results.mjs`, run with `node`) |
| `weather_pipeline.svg` | Weather on AWS | Project Overview |

Colors match the site's chart palette (green `#2e9b56`, purple `#9d6fd9`, amber `#c27a1a`, gray `#8f9689`), which stays readable on both the light and dark themes.
