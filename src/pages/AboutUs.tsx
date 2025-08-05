import React from 'react';
import { Target, Users, Award, MapPin, Calendar, Heart } from 'lucide-react';

const AboutUs = () => {
  const timeline = [
    {
      year: "2010",
      title: "Foundation",
      description: "Excellence Academy was founded with a vision to provide world-class education to young minds."
    },
    {
      year: "2015",
      title: "CBSE Affiliation",
      description: "Received official CBSE affiliation, expanding our reach to serve students from Nursery to Class 12."
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Pioneered online learning during the pandemic, ensuring uninterrupted education for all students."
    },
    {
      year: "2023",
      title: "AI & Coding Initiative",
      description: "Launched our groundbreaking AI and Coding masterclasses, becoming the first school in the region to do so."
    },
    {
      year: "2025",
      title: "Excellence Today",
      description: "Continuing to innovate and inspire, preparing students for the challenges of tomorrow."
    }
  ];

  const leadership = [
    {
      name: "Dr. Meera Agarwal",
      role: "Principal",
      bio: "With 25 years of experience in education, Dr. Agarwal brings a passion for innovative teaching methods and student-centered learning.",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
    },
    {
      name: "Prof. Rajesh Singh",
      role: "Vice Principal",
      bio: "A technology enthusiast and educator, Prof. Singh leads our digital transformation and AI curriculum development.",
      image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
    },
    {
      name: "Ms. Priya Sharma",
      role: "Head of Primary",
      bio: "Specializing in early childhood education, Ms. Sharma ensures our youngest learners get the best foundation for their educational journey.",
      image: "https://images.pexels.com/photos/3807738/pexels-photo-3807738.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
    }
  ];

  const facilities = [
    {
      title: "Modern Classrooms",
      description: "Bright, spacious classrooms equipped with smart boards and interactive learning tools.",
      image: "https://images.pexels.com/photos/8471888/pexels-photo-8471888.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      title: "AI & Coding Labs",
      description: "State-of-the-art computer labs with the latest technology for our coding masterclasses.",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      title: "Library & Resource Center",
      description: "A vast collection of books, digital resources, and quiet study spaces for deep learning.",
      image: "https://images.pexels.com/photos/2041540/pexels-photo-2041540.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      title: "Sports Complex",
      description: "Multi-purpose sports facilities including basketball courts, football field, and indoor games.",
      image: "https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    }
  ];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              The Heart of Our Story
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Excellence Academy isn't just a school—it's a community where dreams take flight, 
              curiosity is celebrated, and every child discovers their unique potential.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-600 p-3 rounded-2xl">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 ml-4">Our Vision</h2>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  To be the leading educational institution that nurtures innovative thinking, 
                  character development, and academic excellence, preparing students to thrive 
                  in a rapidly evolving global landscape.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-orange-600 p-3 rounded-2xl">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 ml-4">Our Mission</h2>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  To provide a holistic education that combines academic rigor with emotional intelligence, 
                  creativity, and technological literacy, ensuring every student becomes a confident, 
                  compassionate, and capable global citizen.
                </p>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8471979/pexels-photo-8471979.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                alt="Students collaborating"
                className="w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Milestones that shaped Excellence Academy into what it is today
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 to-orange-400 rounded-full"></div>
            
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center mb-3">
                        <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                        <span className="text-blue-600 font-bold text-lg">{item.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-600 to-orange-600 rounded-full z-10 shadow-lg">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Guiding Lights
            </h2>
            <p className="text-xl text-gray-600">
              Meet the passionate leaders who guide our educational vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-6 shadow-lg"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{leader.role}</p>
                <p className="text-gray-600 leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Facilities */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Wonderful Home
            </h2>
            <p className="text-xl text-gray-600">
              Discover the spaces where learning comes alive
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{facility.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Excellence", description: "Striving for the highest standards in everything we do" },
              { title: "Innovation", description: "Embracing new ideas and creative solutions" },
              { title: "Integrity", description: "Acting with honesty and strong moral principles" },
              { title: "Compassion", description: "Showing empathy and kindness to all members of our community" }
            ].map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;