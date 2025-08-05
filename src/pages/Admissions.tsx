import React, { useState } from 'react';
import { Calendar, FileText, Users, CreditCard, Phone, Mail, MapPin, CheckCircle, Clock, BookOpen, Heart } from 'lucide-react';

const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    grade: '',
    parentName: '',
    email: '',
    phone: '',
    previousSchool: '',
    interests: []
  });

  const [currentStep, setCurrentStep] = useState(1);

  const admissionSteps = [
    {
      step: 1,
      title: "Get to Know Us",
      description: "Schedule a campus visit or attend our open house to experience our warm community firsthand.",
      icon: Heart,
      action: "Schedule Visit"
    },
    {
      step: 2,
      title: "Submit Application",
      description: "Fill out our simple online application form with your child's details and academic history.",
      icon: FileText,
      action: "Apply Online"
    },
    {
      step: 3,
      title: "Welcome Interview",
      description: "A friendly conversation with our admissions team to understand your child's needs and aspirations.",
      icon: Users,
      action: "Book Interview"
    },
    {
      step: 4,
      title: "Join Our Family",
      description: "Complete the enrollment process and prepare for an exciting educational journey ahead.",
      icon: CheckCircle,
      action: "Enroll Now"
    }
  ];

  const gradeStructure = [
    {
      level: "Early Years",
      grades: "Nursery - KG",
      ages: "3-5 years",
      color: "from-pink-400 to-rose-500",
      features: ["Play-based learning", "Social skill development", "Creative exploration", "Emotional nurturing"],
      admissionFee: "₹25,000",
      monthlyFee: "₹8,500"
    },
    {
      level: "Primary School",
      grades: "Classes 1-5",
      ages: "6-10 years",
      color: "from-blue-400 to-blue-600",
      features: ["CBSE curriculum", "Interactive learning", "Basic coding concepts", "Sports & arts"],
      admissionFee: "₹35,000",
      monthlyFee: "₹12,000"
    },
    {
      level: "Middle School",
      grades: "Classes 6-8",
      ages: "11-13 years",
      color: "from-green-400 to-green-600",
      features: ["Advanced subjects", "AI & Coding classes", "Leadership programs", "Project-based learning"],
      admissionFee: "₹45,000",
      monthlyFee: "₹15,000"
    },
    {
      level: "Senior School",
      grades: "Classes 9-12",
      ages: "14-17 years",
      color: "from-purple-400 to-purple-600",
      features: ["Stream specialization", "Board exam prep", "Advanced AI projects", "College counseling"],
      admissionFee: "₹55,000",
      monthlyFee: "₹18,000"
    }
  ];

  const faqs = [
    {
      question: "What makes Excellence Academy special?",
      answer: "We combine CBSE academic excellence with innovative AI & Coding masterclasses, creating future-ready learners in a warm, nurturing environment."
    },
    {
      question: "What documents are required for admission?",
      answer: "Birth certificate, previous school records, passport-size photographs, parent ID proof, and medical records. We'll guide you through the complete list during application."
    },
    {
      question: "Do you offer scholarships?",
      answer: "Yes! We offer merit-based scholarships and financial assistance for deserving students. Our goal is to make quality education accessible to every child."
    },
    {
      question: "What is the teacher-student ratio?",
      answer: "We maintain a low teacher-student ratio of 1:15 to ensure personalized attention and meaningful relationships between teachers and students."
    },
    {
      question: "How do you integrate AI & Coding into the curriculum?",
      answer: "Our AI & Coding masterclasses are age-appropriate and integrated seamlessly. From visual programming for younger students to Python and machine learning for seniors."
    },
    {
      question: "What are the school timings?",
      answer: "School hours are 8:00 AM to 3:00 PM for all grades, with extended care available until 6:00 PM for working parents."
    },
    {
      question: "Do you provide transportation?",
      answer: "Yes, we offer safe and reliable school bus services covering major areas of the city with GPS tracking and trained drivers."
    },
    {
      question: "What extracurricular activities do you offer?",
      answer: "We offer 30+ clubs including music, dance, drama, sports, robotics, environmental club, and student council - something for every interest!"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your application! We will contact you within 24 hours.');
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Welcome to Our Family
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Starting your child's educational journey with us is the beginning of something beautiful. 
              Join a community where every child is cherished, challenged, and celebrated.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Academic Excellence</h3>
                <p className="text-gray-600">CBSE curriculum with 100% pass rate and outstanding board results</p>
              </div>
              <div>
                <div className="bg-gradient-to-br from-green-100 to-green-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Personal Attention</h3>
                <p className="text-gray-600">1:15 teacher-student ratio ensuring every child gets the care they deserve</p>
              </div>
              <div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Holistic Growth</h3>
                <p className="text-gray-600">AI & Coding plus 30+ clubs for complete personality development</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Journey Starts Here
            </h2>
            <p className="text-xl text-gray-600">
              Four simple steps to join our loving school community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionSteps.map((step, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-blue-100 to-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <step.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">Step {step.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{step.description}</p>
                <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  {step.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Transparent & Fair Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Quality education with clear, honest pricing - no hidden costs, just value
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gradeStructure.map((grade, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${grade.color} p-6 text-white`}>
                  <h3 className="text-2xl font-bold mb-2">{grade.level}</h3>
                  <p className="text-xl font-medium opacity-90">{grade.grades}</p>
                  <p className="opacity-75">{grade.ages}</p>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <p className="text-gray-600 text-sm">Admission Fee</p>
                      <p className="text-2xl font-bold text-gray-900">{grade.admissionFee}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Monthly Fee</p>
                      <p className="text-2xl font-bold text-gray-900">{grade.monthlyFee}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                    {grade.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Additional Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
                <div>
                  <strong>Transportation:</strong> ₹2,500/month (optional)
                </div>
                <div>
                  <strong>Meal Plan:</strong> ₹3,000/month (optional)
                </div>
                <div>
                  <strong>Extended Care:</strong> ₹1,500/month (until 6 PM)
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-6">
                *Fees are subject to annual review. Scholarships and payment plans available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Start Your Application
            </h2>
            <p className="text-xl text-gray-600">
              Take the first step towards your child's bright future
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student's Full Name *
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter student's name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Grade Applying For *
                  </label>
                  <select
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select Grade</option>
                    <option value="nursery">Nursery</option>
                    <option value="kg">KG</option>
                    <option value="1">Class 1</option>
                    <option value="2">Class 2</option>
                    <option value="3">Class 3</option>
                    <option value="4">Class 4</option>
                    <option value="5">Class 5</option>
                    <option value="6">Class 6</option>
                    <option value="7">Class 7</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Name *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter parent's name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Previous School (if applicable)
                </label>
                <input
                  type="text"
                  name="previousSchool"
                  value={formData.previousSchool}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter previous school name"
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-12 py-4 rounded-full text-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Submit Application
                </button>
                <p className="text-sm text-gray-500 mt-4">
                  We'll contact you within 24 hours to schedule your campus visit
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Questions? We Have Answers!
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about joining our school family
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Let's Talk!
            </h2>
            <p className="text-xl text-gray-600">
              We're here to answer any questions and help you take the next step
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our admissions team</p>
              <p className="text-blue-600 font-semibold text-lg">+91 98765 43210</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 text-center">
              <div className="bg-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email Us</h3>
              <p className="text-gray-600 mb-4">Send us your questions anytime</p>
              <p className="text-green-600 font-semibold">admissions@excellenceacademy.edu</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Visit Us</h3>
              <p className="text-gray-600 mb-4">Come see our beautiful campus</p>
              <p className="text-purple-600 font-semibold">123 Education Lane<br />Learning District</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Begin This Beautiful Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Your child's bright future starts with a single step. Join our loving school 
            family and watch your little one bloom into their best self.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Schedule Campus Visit
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-blue-600 transition-all duration-300">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;