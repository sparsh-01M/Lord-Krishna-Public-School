import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Users, Brain, Heart, Trophy, Calendar, Star, ArrowRight, Play } from 'lucide-react';

const HomePage = () => {
  const coreStrengths = [
    {
      icon: Trophy,
      title: "CBSE Excellence",
      description: "Proven track record of outstanding academic results and holistic student development."
    },
    {
      icon: Brain,
      title: "Future-Ready with AI & Coding",
      description: "Cutting-edge AI and coding masterclasses preparing students for tomorrow's digital world."
    },
    {
      icon: Heart,
      title: "Holistic Development",
      description: "Nurturing not just minds, but character, creativity, and confidence in every child."
    },
    {
      icon: Users,
      title: "Vibrant Campus Life",
      description: "A thriving community where learning extends beyond classrooms through sports, arts, and activities."
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Parent of Class 8 Student",
      content: "The AI coding program has transformed my daughter's confidence. She's creating her own apps now!",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Rajesh Kumar",
      role: "Parent of Class 5 Student",
      content: "The teachers here don't just teach; they inspire. My son loves coming to school every day.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      name: "Anisha Patel",
      role: "Class 12 Student",
      content: "The coding masterclasses gave me the skills I needed to get into my dream engineering college.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    }
  ];

  const newsEvents = [
    {
      date: "March 15, 2025",
      title: "AI Fair 2025: Students Showcase Innovation",
      description: "Our students present their AI projects to industry experts."
    },
    {
      date: "March 10, 2025",
      title: "Open House: Discover Our AI & Coding Labs",
      description: "Experience our state-of-the-art facilities firsthand."
    },
    {
      date: "March 5, 2025",
      title: "CBSE Board Results: 100% Pass Rate Achieved",
      description: "Celebrating our students' outstanding academic performance."
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-orange-600/10"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  The Future
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-600">
                    Blooms Here
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Where curiosity meets innovation. Nurturing young minds from Nursery to Class 12 
                  with CBSE excellence and cutting-edge AI & Coding education.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/about"
                  className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                >
                  Explore Our World
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/admissions"
                  className="group border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-orange-600 hover:text-white transition-all duration-300 flex items-center justify-center"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/8471888/pexels-photo-8471888.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="Students learning with technology"
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6">
                    <p className="text-gray-900 font-medium text-lg">
                      "Learning isn't just about books anymore. It's about preparing for a future where technology and humanity work together."
                    </p>
                    <p className="text-gray-600 mt-2">- Principal's Message</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Shining Stars
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four pillars that make Excellence Academy the perfect place for your child to grow, learn, and thrive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreStrengths.map((strength, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-blue-100 to-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <strength.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{strength.title}</h3>
                <p className="text-gray-600 leading-relaxed">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Buzzing - News & Events */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What's Buzzing?
            </h2>
            <p className="text-xl text-gray-600">
              Stay updated with the latest happenings at Excellence Academy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsEvents.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center text-blue-600 text-sm font-medium mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Voices from Our Family
            </h2>
            <p className="text-xl text-gray-600">
              Hear what our parents and students have to say about their journey with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center mb-6">
                  <div className="flex text-orange-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Begin Your Child's Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join our community of learners, innovators, and future leaders. 
            Schedule a visit to experience Excellence Academy firsthand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/admissions"
              className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Schedule a Visit
            </Link>
            <Link
              to="/ai-coding"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Explore AI & Coding
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;