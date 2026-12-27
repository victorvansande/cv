#!/bin/sh
# De zon zoals ze door de glazen letters van de hero schijnt (26 dec 2026): dezelfde foto als
# erachter, met een warme gloed rond de sikkel en vervaagd zoals achter mat glas. style.css legt
# haar op precies dezelfde plaats. Vervang je zon-hero.jpg, draai dit dan opnieuw
# (ImageMagick) en hoog de ?v= van de foto op in style.css en in de kop van index.html.
set -e
cd "$(dirname "$0")/.."
convert assets/photos/zon-hero.jpg -resize 1600x1200 \
  \( +clone -colorspace Gray -blur 0x70 -colorspace sRGB +level-colors black,'#ffb27a' -evaluate multiply 1.5 \) \
  -compose screen -composite -blur 0x16 \
  \( +clone -fill '#ffe9d2' -colorize 100 \) -compose multiply -composite \
  -resize 1000x750 -strip -quality 95 assets/photos/zon-glas.jpg
