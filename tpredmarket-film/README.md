# TPredMarket — The World Is In Play
60 seconds · 1080×1920 · 60 fps · H.264. Seven editable Remotion scenes. All product interfaces, charts and community comments are illustrative, not actual screenshots or live data. Brand is a provisional typeset wordmark; replace it with the approved logo before publishing. Original synthesized cinematic score and synchronized transition effects are generated locally with no third-party music.

## Render on a computer
1. Download the generated ElevenLabs narration from https://elevenlabs.io/app/flows/IBg98EzK4qJd94itDhOf. Save it as public/narration.mp3 (create public if needed).
2. Install Node 22 and FFmpeg. From this folder run npm install.
3. Prepare narration: ffmpeg -y -i public/narration.mp3 -af "atempo=0.8856,adelay=300,apad" -t 60 public/narration-timed.mp3
4. npm run render
5. Output: out/tpredmarket.mp4. For visual studio: npm run studio. To preview with narration, switch hasNarration to true in Studio props after creating the timed audio.

## Cloud render without local storage
Use the repository Actions workflow Render TPredMarket Film. Create the repository Actions secret NARRATION_URL containing a valid, private, direct audio download URL (not a canvas page). Run the workflow manually and download the output artifact. Do not commit the audio or its signed URL into this public repository. The URL may expire. Workflow requires the account to allow Actions.

## Review before release
Check the placeholder wordmark and illustrative UI against actual brand assets. Verify voice pronunciation, timing and mobile safe margins. Captions are scene-level approximations, not word-aligned transcription. Verify advertising eligibility and real-money risk disclosure before posting. The composition has not been rendered or visually QA'd in the authoring environment due to restricted npm network access.
