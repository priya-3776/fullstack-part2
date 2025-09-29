import React from 'react'

// Shows the course name
const Header = ({ name }) => <h2>{name}</h2>

// Shows one part (name + exercises)
const Part = ({ part }) => (
  <p>
    {part.name} {part.exercises}
  </p>
)

// Shows all parts by looping through them
const Content = ({ parts }) => (
  <div>
    {parts.map(part => (
      <Part key={part.id} part={part} />
    ))}
  </div>
)

// Combines everything together
const Course = ({ course }) => (
  <div>
    <Header name={course.name} />
    <Content parts={course.parts} />
  </div>
)

export default Course
