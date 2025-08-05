import React from 'react';
import { BookOpen, Users, Brain, Trophy, ChevronRight, GraduationCap, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Academics = () => {
  const learningAreas = [
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Strong foundation in CBSE curriculum with focus on conceptual understanding"
    },
    {
      icon: Brain,
      title: "Critical Thinking",
      description: "Developing analytical and problem-solving skills for lifelong learning"
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Peer-to-peer learning and group projects that build teamwork skills"
    },
    {
      icon: Heart,
      title: "Emotional Intelligence",
      description: "Nurturing empathy, self-awareness, and social skills alongside academics"
    }
  ];

  const sections = [
    {
      title: "Early Years",
      subtitle: "Nursery - KG",
      ages: "Ages 3-5",
      color: "from-pink-400 to-rose-500",
      bgColor: "from-pink-50 to-rose-50",
      description: "Where learning begins with wonder and joy. Our early years program focuses on play-based learning, social skills, and building a strong foundation for future academic success.",
      features: [
        "Play-based learning methodology",
        "Development of motor skills and coordination",
        "Introduction to letters, numbers, and basic concepts",
        "Social and emotional skill building",
        "Creative arts and music exploration",
        "Safe and nurturing environment"
      ],
      image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      title: "Primary School",
      subtitle: "Classes 1-5",
      ages: "Ages 6-10",
      color: "from-blue-400 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      description: "Building strong foundations in core subjects while fostering curiosity and creativity. Students develop essential reading, writing, and mathematical skills through engaging, hands-on activities.",
      features: [
        "CBSE curriculum with interactive teaching methods",
        "Strong emphasis on English and Mathematics",
        "Introduction to Science through experiments",
        "Art, Music, and Physical Education",
        "Computer literacy and basic coding concepts",
        "Regular assessments and parent feedback"
      ],
      image: "https://images.pexels.com/photos/8471888/pexels-photo-8471888.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      title: "Middle School",
      subtitle: "Classes 6-8",
      ages: "Ages 11-13",
      color: "from-green-400 to-green-600",
      bgColor: "from-green-50 to-green-100",
      description: "The transition years where students explore deeper concepts and discover their interests. We focus on developing independent thinking and research skills while maintaining academic rigor.",
      features: [
        "Subject specialization with dedicated teachers",
        "Advanced Science and Mathematics concepts",
        "Social Studies and Languages",
        "Introduction to AI and Coding masterclasses",
        "Project-based learning and presentations",
        "Leadership opportunities and clubs"
      ],
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    },
    {
      title: "Senior School",
      subtitle: "Classes 9-12",
      ages: "Ages 14-17",
      color: "from-purple-400 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      description: "Preparing for the future with comprehensive CBSE board preparation and advanced learning opportunities. Students choose their streams and prepare for competitive exams and college admissions.",
      features: [
        "Stream selection: Science, Commerce, Humanities",
        "CBSE board examination preparation",
        "Advanced AI and Coding certification programs",
        "College counseling and career guidance",
        "Competitive exam preparation",
        "Research projects and internship opportunities"
      ],
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
    }
  ];

  const achievements = [
    { number: "100%", label: "CBSE Pass Rate", sublabel: "Last 5 Years" },
    { number: "95%", label: "Grade A+ Students", sublabel: "Class 12 Results" },
    { number: "500+", label: "University Admissions", sublabel: "Top Colleges" },
    { number: "50+", label: "Coding Certificates", sublabel: "Industry Recognition" }
  ];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              The Pathway to Knowledge
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our comprehensive academic program follows the CBSE curriculum while fostering creativity, 
              critical thinking, and future-ready skills from Nursery to Class 12.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Our Learning Philosophy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {learningAreas.map((area, index) => (
                <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white">
                  <div className="bg-gradient-to-br from-blue-100 to-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <area.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{area.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{area.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {sections.map((section, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${section.bgColor}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div>
                      <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${section.color} text-white text-sm font-medium mb-4`}>
                        <GraduationCap className="h-4 w-4 mr-2" />
                        {section.ages}
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                        {section.title}
                      </h2>
                      <p className="text-xl text-gray-700 font-medium mb-4">{section.subtitle}</p>
                      <p className="text-gray-600 leading-relaxed text-lg">{section.description}</p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-gray-900">Key Features:</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {section.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start">
                            <Star className="h-5 w-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/admissions"
                      className={`inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r ${section.color} text-white font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                    >
                      Learn More
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>

                  <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-96 lg:h-full object-cover rounded-2xl shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Achievements */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Academic Excellence by Numbers
            </h2>
            <p className="text-xl text-gray-600">
              Our commitment to quality education reflected in our results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-2">
                  {achievement.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{achievement.label}</h3>
                <p className="text-gray-600 text-sm">{achievement.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI & Coding CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready for the Future?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Discover how our AI & Coding masterclasses prepare students for tomorrow's challenges. 
            Be part of the educational revolution that's shaping young innovators.
          </p>
          <Link
            to="/ai-coding"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Explore AI & Coding Programs
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Academics;