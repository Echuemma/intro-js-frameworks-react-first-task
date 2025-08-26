import React from 'react';
import ProfileCard from './components/ProfileCard';
import './App.css';

function App() {
  const profiles = [
    {
      name: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b169?w=400&h=400&fit=crop&crop=face",
      description: "Full-stack developer with 5 years of experience in React and Node.js. Passionate about creating user-friendly applications and solving complex problems."
    },
    {
      name: "Michael Chen",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      description: "UI/UX Designer specializing in mobile applications. Loves crafting intuitive interfaces that provide exceptional user experiences."
    },
    {
      name: "Emily Rodriguez",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      description: "Data scientist and machine learning engineer. Expert in Python, TensorFlow, and turning data insights into actionable business solutions."
    }
  ];

  return (
    <div className="App">
      <header className="app-header">
        <h1>Our Team</h1>
        <p>Meet the talented professionals behind our success</p>
      </header>
      
      <main className="profiles-container">
        {profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            name={profile.name}
            image={profile.image}
            description={profile.description}
          />
        ))}
      </main>
    </div>
  );
}

export default App;