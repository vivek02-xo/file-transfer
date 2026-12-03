import React from 'react'
import { Link } from 'react-router-dom'

const HowItWork = () => {
  return (
    <div>
      <h1>This is video link...</h1>
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/ABC123XYZ?autoplay=1&mute=1"
        title="YouTube video player"
        allowFullScreen
      ></iframe>
    </div>
  )
}

export default HowItWork
