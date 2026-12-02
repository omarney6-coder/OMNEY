from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8")
segs, info = m.transcribe("transcribe/audio.ogg", language="ar", word_timestamps=True)
with open("transcribe/transcript.txt", "w") as f, open("transcribe/words.tsv", "w") as w:
    for s in segs:
        f.write(f"{s.start:.2f}\t{s.end:.2f}\t{s.text.strip()}\n")
        for x in s.words:
            w.write(f"{x.start:.2f}\t{x.end:.2f}\t{x.word.strip()}\n")
