"""Run python video/render.py from the site checkout to regenerate the MP4 and poster.
Requires FFmpeg with x264, Python with Pillow, NumPy and fontTools.
Edit walkthrough.json for the device narration and transcript, then run node build.mjs.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from fontTools.ttLib import TTFont
import subprocess, sys, shutil
src=Path(__file__).resolve().parent
assets=src.parent/'dist'/'assets'
with TemporaryDirectory() as tmp:
    work=Path(tmp)
    (work/'assets').symlink_to(assets, target_is_directory=True)
    for name in ['sans','bold']:
        font=TTFont(assets/(name+'.woff'))
        font.flavor=None
        font.save(work/(name+'.ttf'))
    subprocess.run([sys.executable,src/'score.py'],cwd=tmp,check=True)
    subprocess.run([sys.executable,src/'film.py','encode'],cwd=tmp,check=True)
    shutil.move(work/'final.mp4',assets/'CogAIt-walkthrough.mp4')
