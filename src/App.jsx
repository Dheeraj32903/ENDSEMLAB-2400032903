import { useState } from 'react'
import './App.css'

const initialState = {
  studentName: '',
  email: '',
  course: '',
  rating: '',
  comments: '',
}

function App() {
  const [formData, setFormData] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.studentName || !formData.email || !formData.course || !formData.rating) {
      alert('Please fill in all required fields.')
      return
    }
    setSubmitted(true)
    setFormData(initialState)
  }

  return (
    <main className="feedback-page">
      <section className="feedback-card">
        <p className="eyebrow">College of Learning</p>
        <h1>Student Feedback Form</h1>
        <p className="intro">
          Help us improve by sharing how your classes are going. It takes less than a minute.
        </p>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <label>
            Student name*
            <input
              type="text"
              name="studentName"
              placeholder="Jane Doe"
              value={formData.studentName}
              onChange={handleChange}
            />
          </label>
          <label>
            Email address*
            <input
              type="email"
              name="email"
              placeholder="jane@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Course / subject*
            <input
              type="text"
              name="course"
              placeholder="e.g., Computer Science 101"
              value={formData.course}
              onChange={handleChange}
            />
          </label>
          <label>
            Overall experience*
            <select name="rating" value={formData.rating} onChange={handleChange}>
              <option value="">Choose one</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="average">Average</option>
              <option value="needs_improvement">Needs improvement</option>
            </select>
          </label>
          <label>
            Additional comments
            <textarea
              name="comments"
              placeholder="Share highlights, suggestions, or issues..."
              rows="4"
              value={formData.comments}
              onChange={handleChange}
            />
          </label>
          <button type="submit">Submit feedback</button>
        </form>

        {submitted && (
          <p className="success">Thanks! Your feedback was sent to the academic team.</p>
        )}
      </section>
    </main>
  )
}

export default App
