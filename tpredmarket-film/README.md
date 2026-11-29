# TPredMarket — The World Is In Play
60 seconds · 1080×1920 · 60 fps · H.264. Seven editable Remotion scenes, original synthesized soundtrack and transition effects. Selected voice: ElevenLabs Matilda – Knowledgable, Professional (take 2, 48.76 seconds). No further voice generation is needed.

## One-time audio setup
Download the selected Matilda take at https://elevenlabs.io/app/speech-synthesis/text-to-speech?historyItemId=sJt4kxSBOFUP8Kv6xFve and name it narration.mp3. Upload the MP3 to tpredmarket-film/public/narration.mp3 on main. That upload automatically triggers the render workflow. Alternatively set the Actions secret NARRATION_URL to the private, valid direct download URL for Matilda take 2, then run the workflow manually. The workflow downloads and commits the MP3 (requires write permission), so later renders do not need a secret. Never commit a signed URL. This is a public repository: the committed MP3 will be public.

## Render
The workflow generates the original score, prepares the narration automatically, renders the 60-second composition, and uploads the MP4 as a workflow artifact. Once the audio is bundled, simply use Run workflow again. Locally, install Node 22 and FFmpeg, then run npm install and npm run render from this folder. Output: out/tpredmarket.mp4. npm run studio opens the editor. Narration preparation uses mild pitch-preserving tempo adjustment (0.92), initial silence and end padding.

## Review before release
All product interfaces, charts and community comments are illustrative, not actual screenshots or live data. Brand is a provisional typeset wordmark. Check against approved brand assets before publishing. Captions are approximate, not word-aligned. Check the narration timing, pronunciation, mobile safe margins, and applicable advertising eligibility. The composition has not been rendered or visually QA'd in the authoring environment.
