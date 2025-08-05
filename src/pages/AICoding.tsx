import React from 'react';
import { Brain, Code, Cpu, Zap, Users, Trophy, ChevronRight, Play, Star, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

const AICoding = () => {
  const whyAICoding = [
    {
      icon: Brain,
      title: "Future-Ready Skills",
      description: "AI and coding are the new superpowers. Like learning to read and write, these skills will be essential for every career in the future."
    },
    {
      icon: Lightbulb,
      title: "Creative Problem Solving",
      description: "Coding teaches kids to break down complex problems into smaller, manageable pieces - a skill useful in every aspect of life."
    },
    {
      icon: Zap,
      title: "Innovation Mindset",
      description: "Understanding AI helps children become creators of technology, not just consumers, fostering innovation and entrepreneurship."
    },
    {
      icon: Users,
      title: "Global Communication",
      description: "Code is a universal language. Children who learn it can collaborate with peers worldwide and contribute to global solutions."
    }
  ];

  const curriculum = [
    {
      level: "Beginner",
      ages: "Ages 6-8",
      color: "from-green-400 to-green-600",
      title: "Play & Code",
      description: "Introduction to computational thinking through games and visual programming",
      topics: [
        "Block-based programming with Scratch Jr.",
        "Basic logic and sequencing",
        "Creating simple animations and stories",
        "Introduction to robots and sensors",
        "Pattern recognition games"
      ],
      image: "https://images.pexels.com/photos/8471979/pexels-photo-8471979.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      level: "Intermediate",
      ages: "Ages 9-12",
      color: "from-blue-400 to-blue-600",
      title: "Code & Create",
      description: "Building real projects while learning fundamental programming concepts",
      topics: [
        "Scratch programming and game development",
        "Introduction to Python basics",
        "Web development with HTML/CSS",
        "Basic AI concepts and machine learning",
        "Arduino projects and IoT basics"
      ],
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      level: "Advanced",
      ages: "Ages 13-17",
      color: "from-purple-400 to-purple-600",
      title: "Innovate & Lead",
      description: "Advanced programming and AI projects with real-world applications",
      topics: [
        "Python for AI and Data Science",
        "Machine Learning and Neural Networks",
        "Mobile app development",
        "Advanced web development frameworks",
        "Final capstone projects and internships"
      ],
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    }
  ];

  const mentors = [
    {
      name: "Dr. Arjun Patel",
      role: "AI & Machine Learning Specialist",
      bio: "Former Google engineer with 10+ years in AI research, now passionate about teaching the next generation.",
      image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      expertise: ["Machine Learning", "Python", "TensorFlow"]
    },
    {
      name: "Ms. Kavya Sharma",
      role: "Full-Stack Developer & Educator",
      bio: "Software architect turned educator, specializing in making complex programming concepts fun and accessible.",
      image: "https://images.pexels.com/photos/3807738/pexels-photo-3807738.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      expertise: ["Web Development", "JavaScript", "React"]
    },
    {
      name: "Prof. Rahul Singh",
      role: "Robotics & IoT Expert",
      bio: "IIT graduate with expertise in robotics and IoT, bringing hands-on engineering experience to the classroom.",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      expertise: ["Robotics", "Arduino", "IoT"]
    }
  ];

  const studentProjects = [
    {
      title: "Weather Prediction App",
      student: "Ananya, Class 10",
      description: "A machine learning model that predicts local weather patterns using historical data.",
      category: "AI Project",
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      title: "Educational Game Platform",
      student: "Rohan, Class 8",
      description: "An interactive learning game built with Scratch that helps younger students learn math.",
      category: "Game Development",
      image: "https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      title: "Smart Home Automation",
      student: "Priya, Class 12",
      description: "IoT-based home automation system using Arduino and mobile app control.",
      category: "IoT Project",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      title: "Emotion Recognition Bot",
      student: "Aryan, Class 11",
      description: "AI chatbot that can recognize emotions from text and provide appropriate responses.",
      category: "AI Project",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    }
  ];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-medium">
                  <Cpu className="h-4 w-4 mr-2" />
                  The Future is Here
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  AI & Coding
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                    Masterclasses
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Where your child learns the superpowers of tomorrow. Our innovative program makes 
                  AI and coding accessible, fun, and relevant for every student.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/admissions"
                  className="group bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                >
                  Enroll Now
                  <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="group border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-purple-600 hover:text-white transition-all duration-300 flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="Students learning AI and coding"
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6">
                    <p className="text-gray-900 font-medium text-lg">
                      "My students are not just learning to code - they're learning to think like innovators."
                    </p>
                    <p className="text-gray-600 mt-2">- Dr. Arjun Patel, AI Instructor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why AI & Coding */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why AI & Coding for Your Child?
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              In simple terms, think of AI and coding as the new literacy. Just as reading and writing 
              opened doors in the past, these skills will unlock endless possibilities for your child's future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyAICoding.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-purple-100 to-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Levels */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Future-Ready Curriculum
            </h2>
            <p className="text-xl text-gray-600">
              Designed for every age and skill level, progressing from play to professional
            </p>
          </div>

          <div className="space-y-12">
            {curriculum.map((level, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className={`p-8 lg:p-12 bg-gradient-to-br ${level.color.replace('400', '50').replace('600', '100')}`}>
                    <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${level.color} text-white text-sm font-medium mb-6`}>
                      <Code className="h-4 w-4 mr-2" />
                      {level.ages}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{level.title}</h3>
                    <p className="text-lg text-gray-700 font-medium mb-4">{level.level} Level</p>
                    <p className="text-gray-600 leading-relaxed mb-8">{level.description}</p>
                    
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-gray-900">What Students Learn:</h4>
                      <div className="space-y-2">
                        {level.topics.map((topic, topicIndex) => (
                          <div key={topicIndex} className="flex items-start">
                            <Star className="h-5 w-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <img
                      src={level.image}
                      alt={level.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Lab */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              The Innovation Lab
            </h2>
            <p className="text-xl text-gray-600">
              State-of-the-art facilities where imagination meets technology
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">Where Magic Happens</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Our Innovation Lab is more than just a computer room - it's a creativity hub where 
                students transform ideas into reality. Equipped with the latest technology and 
                guided by expert mentors, students work on real projects that make a difference.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "High-performance computers with latest software",
                  "AI development tools and platforms",
                  "Robotics kits and Arduino boards",
                  "3D printers for rapid prototyping",
                  "Collaborative workspace design",
                  "Industry-standard development environment"
                ].map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <Trophy className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Innovation Lab 1"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Innovation Lab 2"
                className="w-full h-48 object-cover rounded-2xl shadow-lg mt-8"
              />
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Innovation Lab 3"
                className="w-full h-48 object-cover rounded-2xl shadow-lg -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                alt="Innovation Lab 4"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Mentors */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet the Mentors
            </h2>
            <p className="text-xl text-gray-600">
              Industry experts who are passionate about nurturing young innovators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mentors.map((mentor, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-6 shadow-lg"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{mentor.name}</h3>
                <p className="text-purple-600 font-medium mb-4 text-center">{mentor.role}</p>
                <p className="text-gray-600 leading-relaxed text-center mb-6">{mentor.bio}</p>
                
                <div className="flex flex-wrap justify-center gap-2">
                  {mentor.expertise.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Look What We Built!
            </h2>
            <p className="text-xl text-gray-600">
              Amazing projects created by our students - proof that learning can be incredibly rewarding
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {studentProjects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-blue-600 font-medium mb-3">By {project.student}</p>
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Give Your Child the Superpower of Tomorrow
          </h2>
          <p className="text-xl text-purple-100 mb-8 leading-relaxed">
            Don't just prepare your child for the future - let them create it. 
            Join our AI & Coding masterclasses and watch your child become an innovator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/admissions"
              className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Enroll Today
            </Link>
            <Link
              to="/campus-life"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-purple-600 transition-all duration-300"
            >
              See More Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AICoding;