pipeline/fetch_energy.py: new. Downloads the two OWID series (Ember solar+wind share, Global Carbon Budget CO2) and writes data/energy/series.json
data/energy/series.json: new. 2 series × 20 points (2006–2025), each point with source and note
data/energy/owid_solar-and-wind-share-of-electricity.csv: new. Untouched copy of the OWID download
data/energy/owid_annual-co2-emissions.csv: new. Untouched copy of the OWID download
data/energy/milestones.json: new. 18 milestones (robotics schema), all status "to_check"; image links, credits and licences filled in by fetch_images.py; image_note on the 6 with no photo
data/energy/images/ene-2006-iter.jpg: new. Licensed photo (CC BY 2.0)
data/energy/images/ene-2007-ps10.jpg: new. Licensed photo (CC BY 2.0)
data/energy/images/ene-2009-eu-bulb-ban.jpg: new. Licensed photo (CC BY-SA 3.0)
data/energy/images/ene-2009-perovskite.jpg: new. Licensed photo (public domain)
data/energy/images/ene-2013-london-array.jpg: new. Licensed photo (CC BY-SA 4.0)
data/energy/images/ene-2015-powerwall.jpg: new. Licensed photo (public domain)
data/energy/images/ene-2016-noor-ouarzazate.jpg: new. Licensed photo (CC BY 2.0)
data/energy/images/ene-2017-hywind.jpg: new. Licensed photo (CC BY-SA 2.0)
data/energy/images/ene-2020-solar-cheapest.jpg: new. Licensed photo (public domain, NASA ISS)
data/energy/images/ene-2022-nif-ignition.jpg: new. Licensed photo (CC BY-SA 3.0)
data/energy/images/ene-2024-flamanville-3.jpg: new. Licensed photo (CC BY-SA 4.0)
data/energy/images/ene-2025-iberian-blackout.jpg: new. Licensed photo (CC BY-SA 4.0)
data/energy/trends.json: new. Projections to 2030/2036/2046 plus a yearly curve (written by trends.py)
data/energy/charts/solar-and-wind-share-of-global-electricity.png: new. "How we predicted this" chart
data/energy/charts/global-co2-emissions-from-fossil-fuels-and-industry.png: new. "How we predicted this" chart
pipeline/trends.py: edited, energy entries only: 2 series in SERIES (CO2 leaves out 2020, with a comment saying why), 2 French labels in LABELS_FR, CO2 added to BETTER_WHEN_LOWER
pipeline/forecast.py: edited, one line only: an "energy" entry in PHOTO_NOTES (ITER photo is from 2018, the bulb is the banned one, Powerwall 2 not 1, the solar farm is an ISS example photo)
handoff/energy/1_paste_into_claude.md: new. Paste-ready message for claude.ai (written by forecast.py --export)
handoff/energy/photos_to_attach/: new. The 12 licensed photos, renamed to milestone ids
site/src/data/domains/energy/milestones.json: new. Written by publish_site.py
site/src/data/domains/energy/series.json: new. Written by publish_site.py
site/src/data/domains/energy/exhibits.json: new. Written by publish_site.py ([] until the stories are imported)
site/public/images/domains/energy/milestones/*.webp: new. 12 converted photos (publish_site.py)
site/public/images/domains/energy/charts/*.webp: new. 2 converted charts (publish_site.py)
