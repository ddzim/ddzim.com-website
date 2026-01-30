#!/bin/bash

# Create directories
mkdir -p assets/images
mkdir -p assets/logos
mkdir -p assets/product-images
mkdir -p assets/testimonials
mkdir -p assets/backgrounds

# Logo / Profile images
curl -L "https://file-uploads.teachablecdn.com/608487ba253d4c0d9ed15a3afc4aebe1/200fc89e364d43c1b7ee228edf16b055" -o assets/logos/david-zimmermann-logo.png

# Homepage images
curl -L "https://uploads.teachablecdn.com/attachments/akYV0cGRiCZ1nn8Hak1g_dz+1_transparent.png" -o assets/images/david-transparent.png
curl -L "https://uploads.teachablecdn.com/attachments/xs9GaRrUQbuuhlHyuzaH_Featured+by.png" -o assets/logos/featured-by.png
curl -L "https://uploads.teachablecdn.com/attachments/La8N2cUZSt25gBV01fp9_ddzim+amazon+tools+league_david+zimmermann+and+amazon+ads+software.png" -o assets/images/amazon-tools-league.png
curl -L "https://uploads.teachablecdn.com/attachments/N2TumJdOSRS26e4LZWSB_profil+formula+screenshot.png" -o assets/images/profit-formula-screenshot.png
curl -L "https://uploads.teachablecdn.com/attachments/BsTtqPLNQ8agkbRBodSy_tablet+without+bg.png" -o assets/images/tablet-mockup.png
curl -L "https://uploads.teachablecdn.com/attachments/B2PJbMBrRD2QMWlPw4YA_amazonAdsFundamentalsCourse.png" -o assets/testimonials/amazon-ads-fundamentals-reviews.png

# Course page images
curl -L "https://uploads.teachablecdn.com/attachments/nX4ws7KZRr6dSIoYjpWS_markus-FXFz-sW0uwo-spiske_unsplash+2.png" -o assets/backgrounds/hero-background.png
curl -L "https://uploads.teachablecdn.com/attachments/WOa1XOc7QeuqKwr7hSxC_featured+by...black+and+white+%281%29.png" -o assets/logos/featured-by-bw.png
curl -L "https://uploads.teachablecdn.com/attachments/J3JMMT0jR6iHpSeqXSZL_aass+cover_260x250.png.png" -o assets/product-images/aass-cover.png
curl -L "https://uploads.teachablecdn.com/attachments/sniQPifSWGy966CY1un5_amazon+ads+basics+course+reviews_best+rated+amazon+ppc+course.png" -o assets/testimonials/course-reviews.png
curl -L "https://uploads.teachablecdn.com/attachments/lwQzhw6RgykDLzPbIuHn_0.+all+udemy+testimonials.png" -o assets/testimonials/all-udemy-testimonials.png
curl -L "https://uploads.teachablecdn.com/attachments/iJDLgausTGGA2yodj5Be_david+zimmermann+amazon+ads+scaling+system+vs+other+ppc+courses.png" -o assets/images/aass-vs-other-courses.png
curl -L "https://uploads.teachablecdn.com/attachments/IBdEvDsjTc2phFFxE7Bd_high+five+1_man+and+woman+in+office.png" -o assets/images/high-five-office.png
curl -L "https://uploads.teachablecdn.com/attachments/WZgzSdGScu3OZPYNtRnu_template+screenshots_blurred.png" -o assets/images/template-screenshots.png
curl -L "https://uploads.teachablecdn.com/attachments/463476590e65427ca8a8ee2cad0a67e0.png" -o assets/images/icon-1.png
curl -L "https://uploads.teachablecdn.com/attachments/9705034019304d23851d2ea4204711db.png" -o assets/images/icon-2.png
curl -L "https://uploads.teachablecdn.com/attachments/3EatpiPtQwy0RkYuBxLE_MeWithNala-tiny.png" -o assets/images/david-with-dog.png
curl -L "https://uploads.teachablecdn.com/attachments/f5GWZCGGT86mKM450JFN_levi-jones-n0CTq0rroso-unsplash.jpg" -o assets/backgrounds/nature-background.jpg
curl -L "https://uploads.teachablecdn.com/attachments/CeZVY3cSSBmUzCfXzDi9_aass-before-after.png" -o assets/images/aass-before-after.png
curl -L "https://uploads.teachablecdn.com/attachments/7WKdRRkOS6KLD062WV5r_tobias+m.+aass+success+story.jpg" -o assets/testimonials/tobias-testimonial.jpg
curl -L "https://uploads.teachablecdn.com/attachments/uF0bXpRSR2mmmdhkEh5i_Only-Great-Testimonials-Wall.png" -o assets/testimonials/testimonials-wall.png

# Product thumbnails
curl -L "https://uploads.teachablecdn.com/attachments/de443486eb494b708685cf3c5274f754.png" -o assets/product-images/1-hour-consulting.png
curl -L "https://uploads.teachablecdn.com/digital-products/sKjvKgDT3iUGyXDawYIO_Free+Amazon+FBA+Tools+%26+Discounted+Software+for+Amazon+Sellers.png" -o assets/product-images/free-amazon-tools.png
curl -L "https://uploads.teachablecdn.com/attachments/X9OWnoYS5WDe0JMLdVag_aass+thumbnail+for+amazon+ads+scaling+system+course+%281%29.png" -o assets/product-images/aass-thumbnail.png
curl -L "https://uploads.teachablecdn.com/attachments/92fc92abb4a24030b03b10f56a381cab.png" -o assets/product-images/full-course-3x-coaching.png
curl -L "https://uploads.teachablecdn.com/attachments/5d2c4239c50c4d9c98f851c7b1a452a2.png" -o assets/product-images/full-course-personal-setup.png
curl -L "https://uploads.teachablecdn.com/attachments/Srlx90wSoOYYwzpODtPQ_homepage+product+image+1024x576+%285%29.png" -o assets/product-images/managed-service.png
curl -L "https://uploads.teachablecdn.com/attachments/49ed5dcc0f564fdda7c6f40682fac2e1.png" -o assets/product-images/regular-coaching.png

# About page images
curl -L "https://uploads.teachablecdn.com/attachments/hAAExVosSYiio8lG5coS_IMG_2557.JPG" -o assets/images/david-photo.jpg
curl -L "https://uploads.teachablecdn.com/attachments/OGGGQKvFQWiP8sjL2xPW_ddzim+pointing+finger+right+2.png" -o assets/images/david-pointing.png

echo "Download complete!"
