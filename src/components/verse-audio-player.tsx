import type { VerseAudio } from "@/lib/audio";

export function VerseAudioPlayer({ audio }: { audio: VerseAudio }) {
  return (
    <section className="card spacing-md">
      <div className="section-header">
        <h3>Shlok Audio</h3>
        <p>Recitation and meaning audio are available where recordings exist.</p>
      </div>
      <div className="audio-grid">
        <div className="audio-item">
          <h4>Recitation (Hindi)</h4>
          {audio.recitationUrl ? (
            <audio controls preload="none" src={audio.recitationUrl}>
              Your browser does not support audio playback.
            </audio>
          ) : (
            <p className="muted">Recitation audio not uploaded for this shlok yet.</p>
          )}
        </div>
        <div className="audio-item">
          <h4>Meaning (Hindi)</h4>
          {audio.explanationUrl ? (
            <audio controls preload="none" src={audio.explanationUrl}>
              Your browser does not support audio playback.
            </audio>
          ) : (
            <p className="muted">Meaning audio not uploaded for this shlok yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
