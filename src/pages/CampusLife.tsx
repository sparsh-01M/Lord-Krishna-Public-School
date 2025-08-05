import React from 'react';
import { Music, Palette, Trophy, Theater, Camera, Globe, Heart, Users, Calendar, Award } from 'lucide-react';

const CampusLife = () => {
  const clubs = [
    {
      icon: Music,
      title: "Music & Dance",
      description: "Express yourself through melody and movement",
      activities: ["School Choir", "Classical Dance", "Western Music", "Traditional Folk"],
      image: "https://images.pexels.com/photos/3755511/pexels-photo-3755511.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      icon: Palette,
      title: "Arts & Crafts",
      description: "Unleash creativity through visual arts",
      activities: ["Painting", "Sculpture", "Digital Art", "Handicrafts"],
      image: "https://images.pexels.com/photos/1153213/pexels-photo-1153213.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      icon: Theater,
      title: "Drama Club",
      description: "Develop confidence through performance",
      activities: ["School Plays", "Storytelling", "Mime", "Public Speaking"],
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      icon: Camera,
      title: "Photography",
      description: "Capture moments and tell stories",
      activities: ["Nature Photography", "Portrait Sessions", "Event Coverage", "Photo Journalism"],
      image: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      icon: Globe,
      title: "Environmental Club",
      description: "Nurture love for our planet",
      activities: ["Garden Maintenance", "Recycling Projects", "Awareness Campaigns", "Clean-up Drives"],
      image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      icon: Users,
      title: "Student Council",
      description: "Develop leadership and civic responsibility",
      activities: ["School Governance", "Event Planning", "Peer Mentoring", "Community Service"],
      image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    }
  ];

  const sports = [
    {
      name: "Cricket",
      level: "State Champions",
      description: "Our cricket team has won the state championship for 3 consecutive years",
      image: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      name: "Basketball",
      level: "Regional Finalists",
      description: "Both boys and girls teams consistently perform at regional level competitions",
      image: "https://images.pexels.com/photos/1563507/pexels-photo-1563507.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      name: "Swimming",
      level: "National Participants",
      description: "Several students have qualified for national swimming championships",
      image: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    },
    {
      name: "Badminton",
      level: "District Winners",
      description: "Our badminton players have won multiple district tournaments",
      image: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    }
  ];

  const events = [
    {
      title: "Annual Day Celebration",
      description: "Our biggest event showcasing talents across all grades with cultural performances and academic achievements.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      month: "December"
    },
    {
      title: "Science Fair & Innovation Expo",
      description: "Students present their research projects and innovative solutions to real-world problems.",
      image: "https://images.pexels.com/photos/8471888/pexels-photo-8471888.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      month: "March"
    },
    {
      title: "Sports Week",
      description: "Inter-house competitions across various sports with enthusiastic participation from all students.",
      image: "https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      month: "November"
    },
    {
      title: "Cultural Festival",
      description: "Celebrating diversity through traditional dances, music, and food from different regions of India.",
      image: "https://images.pexels.com/photos/3755511/pexels-photo-3755511.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      month: "October"
    },
    {
      title: "Environment Day",
      description: "Tree plantation drives, sustainability workshops, and eco-friendly project presentations.",
      image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      month: "June"
    },
    {
      title: "Graduation Ceremony",
      description: "Celebrating our Class 12 graduates as they embark on their next educational journey.",
      image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      month: "May"
    }
  ];

  const achievements = [
    { number: "50+", label: "National Awards", description: "In academics and sports" },
    { number: "200+", label: "State Recognition", description: "Various competitions" },
    { number: "95%", label: "Participation Rate", description: "In co-curricular activities" },
    { number: "30+", label: "Active Clubs", description: "And student organizations" }
  ];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              The Joy of School Days
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              At Excellence Academy, learning extends far beyond textbooks. Discover a vibrant community 
              where every student finds their passion, builds lifelong friendships, and creates unforgettable memories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
              <div className="bg-gradient-to-br from-green-100 to-green-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Joyful Learning</h3>
              <p className="text-gray-600">Where education meets excitement and every day brings new discoveries.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Strong Community</h3>
              <p className="text-gray-600">Building friendships and connections that last a lifetime.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Trophy className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence Recognized</h3>
              <p className="text-gray-600">Celebrating achievements in academics, sports, and creative pursuits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond the Classroom - Clubs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Beyond the Classroom
            </h2>
            <p className="text-xl text-gray-600">
              Explore your passions and discover new talents through our diverse range of clubs and activities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clubs.map((club, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={club.image}
                  alt={club.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                      <club.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{club.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{club.description}</p>
                  <div className="space-y-2">
                    {club.activities.map((activity, activityIndex) => (
                      <div key={activityIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                        <span className="text-gray-700">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Programs */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Go, Team, Go!
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating athletic excellence and the spirit of healthy competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sports.map((sport, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{sport.name}</h3>
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {sport.level}
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{sport.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Sports Facilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  "Olympic-size Swimming Pool",
                  "Multi-purpose Sports Complex",
                  "Cricket Ground with Practice Nets",
                  "Indoor Badminton Courts",
                  "Basketball Courts",
                  "Table Tennis Arena",
                  "Yoga and Fitness Center",
                  "Athletic Track"
                ].map((facility, index) => (
                  <div key={index} className="flex items-center">
                    <Award className="h-5 w-5 text-green-600 mr-2 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Proud Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Recognition and success that reflects our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-4">
                  {achievement.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{achievement.label}</h3>
                <p className="text-gray-600 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memory Book - Events */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Memory Book
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating the moments that make school life extraordinary
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <div className="flex items-center text-sm font-medium text-gray-900">
                      <Calendar className="h-4 w-4 mr-1" />
                      {event.month}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Capturing Happy Moments
            </h2>
            <p className="text-xl text-gray-600">
              A glimpse into the joy and excitement that fills our school every day
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.pexels.com/photos/8471979/pexels-photo-8471979.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/3755511/pexels-photo-3755511.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/1153213/pexels-photo-1153213.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
              "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
            ].map((image, index) => (
              <div
                key={index}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <img
                  src={image}
                  alt={`School life ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Join Our Vibrant Community?
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Experience the joy of learning, the thrill of achievement, and the warmth of belonging. 
            Your child's most memorable school days await at Excellence Academy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Schedule a Campus Visit
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-green-600 transition-all duration-300">
              View More Photos
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CampusLife;