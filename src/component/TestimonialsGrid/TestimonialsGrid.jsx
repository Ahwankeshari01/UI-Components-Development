// TestimonialsGrid.jsx
import React from 'react';
import './TestimonialsGrid.css';


const testimonials = [
  {
    id: 1,
    name: "Josh Cirre",
    role: "Entrepreneur",
    image: "https://plus.unsplash.com/premium_photo-1664536392779-049ba8fde933?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29uJTIwaWNvbnxlbnwwfHwwfHx8MA%3D%3D",
    text: "AlphaUI really makes it super easy to get a clean looking MVP up and out the door.",
  },
  {
    id: 2,
    name: "Josef Büttgen",
    role: "Developer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBlcnNvbiUyMGljb258ZW58MHx8MHx8fDA%3D",
    text: "Using a component library such as AlphaUI is such a productivity hack. No going back from that.",
  },
  {
    id: 3,
    name: "TikitaTech",
    role: "Indie hacker",
    image: "https://images.unsplash.com/photo-1521341957697-b93449760f30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBlcnNvbiUyMGljb258ZW58MHx8MHx8fDA%3D",
    text: "I use alphaui for every site now!",
  },
  {
    id: 4,
    name: "Joel Pickin",
    role: "Software developer",
    image: "https://plus.unsplash.com/premium_photo-1669879825881-6d4e4bde67d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHBlcnNvbiUyMGljb258ZW58MHx8MHx8fDA%3D",
    text: "Why did it take me so long to pair Tailwind with AlphaUI... Now I feel like a 10X developer.",
  },
  {
    id: 5,
    name: "Nihad",
    role: "Frontend Software Engineer",
    image: "https://images.unsplash.com/photo-1621609764710-57a57cb444f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fHBlcnNvbiUyMGljb258ZW58MHx8MHx8fDA%3D",
    text: "I think AlphaUI is very cool, it's easy to use and you can build a clean UI with it. 👍 😊",
  },
  {
    id: 6,
    name: "Jairon Landa",
    role: "Software developer",
    image: "https://images.unsplash.com/photo-1735827162900-ce59b9f58d3c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fHBlcnNvbiUyMGljb258ZW58MHx8MHx8fDA%3D",
    text: "If you want to create a quick MVP for your next project, I recommend AlphaUI. It offers a simple and elegant design.🐝",
  },
  {
    id: 7,
    name: "Dan Schoonmaker",
    role: "Software engineer",
    image: "https://images.unsplash.com/photo-1735827425590-d19a314b5ae0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTF8fHBlcnNvbiUyMGljb258ZW58MHx8MHx8fDA%3D",
    text: "I'm a big fan of AlphaUI",
  },
  {
    id:8,
    name:"san",
    role:"engineer",
    image: "https://images.unsplash.com/photo-1580902466089-4fbc7914ccdc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE5fHxwZXJzb24lMjBpY29ufGVufDB8fDB8fHww",
    text: "AlphaUI saved me months of component design.",
  },
  {
  id:9,
  name:"sam kumar",
  role:"devloper",
  image:"https://images.unsplash.com/photo-1628035514544-ebd32b766089?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM2fHxwZXJzb24lMjBpY29ufGVufDB8fDB8fHww",
  text:"so good love it"
  }
];

const TestimonialCard = ({ name, role, image, text }) => (
  <div className="testimonial-card">
    <div className="testimonial-content">
      <p className="testimonial-text">{text}</p>
      <div className="testimonial-author">
        <img src={image} alt={name} className="author-image" />
        <div className="author-info">
          <h3 className="author-name">{name}</h3>
          <p className="author-role">{role}</p>
        </div>
      </div>
    </div>
  </div>
);

const TestimonialsGrid = () => {
  return (
    <div className="testimonials-container">
      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            {...testimonial}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialsGrid;