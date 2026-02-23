import React, { useState } from "react";
import "./Workout.css";

const workouts = [
  {
    title: "Chest (Push)",
    video: "https://www.youtube.com/embed/gRVjAtPip0Y"
  },
  {
    title: "Shoulders (Push)",
    video: "https://www.youtube.com/embed/B-aVuyhvLHU"
  },
  {
    title: "Back (Pull)",
    video: "https://www.youtube.com/embed/eGo4IYlbE5g"
  },
  {
    title: "Biceps (Pull)",
    video: "https://www.youtube.com/embed/ykJmrZ5v0Oo"
  },
  {
    title: "Triceps (Push)",
    video: "https://www.youtube.com/embed/6kALZikXxLc"
  }
];

const Workout = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <div className="workout-page">

      <h1 className="workout-title">Elite Gym Training 💪</h1>

      {/* Weekly Split */}
      <section className="split-section">
        <h2>Weekly Split</h2>
        <div className="split-cards">
          <div className="split-card">Push Day (Chest, Shoulders, Triceps)</div>
          <div className="split-card">Pull Day (Back, Biceps)</div>
          <div className="split-card">Leg Day (Quads, Hamstrings, Glutes)</div>
        </div>
      </section>

      {/* Video Grid */}
      <div className="video-grid">
        {workouts.map((item, index) => (
          <div
            key={index}
            className="video-card"
            onClick={() => setSelectedVideo(item.video)}
          >
            <iframe
              src={`${item.video}?autoplay=1&mute=1&controls=0`}
              title={item.title}
              allow="autoplay"
            ></iframe>
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedVideo && (
        <div className="modal" onClick={() => setSelectedVideo(null)}>
          <div className="modal-content">
            <iframe
              src={`${selectedVideo}?autoplay=1`}
              title="Workout Video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Calorie Calculator */}
      <section className="calculator">
        <h2>Calorie Burn Calculator</h2>
        <p>Calories burned ≈ Weight (kg) × 0.0175 × MET × Minutes</p>
      </section>

      {/* Personal Trainer */}
      <section className="trainer">
        <h2>Personal Trainer Booking</h2>
        <p>Ready to transform your body? Book a session now.</p>
        <a
          href="https://wa.me/919150458168?text=Hi%20I%20want%20personal%20training"
          target="_blank"
          rel="noopener noreferrer"
          className="trainer-btn"
        >
          Book via WhatsApp
        </a>
      </section>

    </div>
  );
};

export default Workout;