export default function MediaBlock({ title="Media", videoUrl="https://www.youtube.com/embed/OlFaReySsho?si=703O7JtA8tvN40dB", audioUrl="/public/media/chribonn-nature-216798.mp3" }){
  return (
    <div className="row g-3 align-items-stretch my-4">
      <div className="col-lg-7">
        <div className="media-frame ratio ratio-16x9">
          <iframe
            src={videoUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
      <div className="col-lg-5">
        <div className="card-soft p-4 h-100 reveal">
          <h3 className="h5 fw-bold mb-2">Audio: Nature by Chribonn</h3>
          <p className="small-muted">
            Sound can make environmental stories feel real with wind, water, birds, and city noise all reflect the systems we live in.
          </p>
          <audio controls className="w-100">
            <source src={audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </div>
      </div>
    </div>
  );
}
