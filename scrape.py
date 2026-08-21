import urllib.request
import urllib.parse
import os

base_url = 'https://dilimogakwu.netlify.app'
output_dir = 'd:/BACKUP/Antigravity/Portfolio Site/assets'
os.makedirs(output_dir, exist_ok=True)

media_files = [
    'IMG_0276.jpg',
    '20231230_221952.jpg',
    'Y2k 4.jpg',
    'CDJ scene.png',
    'Bet9ja Top 10.jpg',
    'Trace Live Ruger.jpg',
    '9ine 9ine.jpg',
    'Vamos1.jpg',
    'Fittrack Ad V2.mp4',
    'DJ scene13mb.mp4',
    'Phone Spread 1080 by 1350.mp4',
    'Adventure Time 12fps.mp4',
    "Lord's achievers.mp4",
    'LoadingLowQual.mp4',
    'Stormtrooper and Qbert.mp4',
    'Ghost Bunny.mp4',
    'Fireboy 34.mp4',
    'Event Signboard Teaser.mp4',
    'Glenfiddich.mp4',
    'Stages of Contruction infographic - Nestoil.mp4',
    'Trace Live with Johnny Drille.mp4',
    'These Days Visualizer.mp4'
]

print(f"Downloading {len(media_files)} media files...")
success_count = 0
for filename in media_files:
    encoded_url = base_url + '/' + urllib.parse.quote(filename)
    dest_path = os.path.join(output_dir, filename)
    try:
        req = urllib.request.Request(encoded_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp, open(dest_path, 'wb') as f:
            f.write(resp.read())
        size_mb = os.path.getsize(dest_path) / (1024 * 1024)
        print(f"[OK] {filename} ({size_mb:.2f} MB)")
        success_count += 1
    except Exception as e:
        print(f"[FAIL] {filename}: {e}")

print(f"Finished: {success_count}/{len(media_files)} downloaded successfully.")
