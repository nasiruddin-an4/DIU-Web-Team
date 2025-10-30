import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
    timeline: "",
    urgency: "",
    preferredContact: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const projectTypes = [
    { value: "web-app", label: "Web Application" },
    { value: "mobile-app", label: "Mobile Application" },
    { value: "ecommerce", label: "E-Commerce Platform" },
    { value: "dashboard", label: "Analytics Dashboard" },
    { value: "api", label: "API Development" },
    { value: "consulting", label: "Technical Consulting" },
    { value: "redesign", label: "Website Redesign" },
    { value: "maintenance", label: "Website Maintenance" },
    { value: "other", label: "Other" },
  ];

  const budgetRanges = [
    { value: "5k-15k", label: "$5,000 - $15,000" },
    { value: "15k-30k", label: "$15,000 - $30,000" },
    { value: "30k-60k", label: "$30,000 - $60,000" },
    { value: "60k-100k", label: "$60,000 - $100,000" },
    { value: "100k+", label: "$100,000+" },
    { value: "discuss", label: "Let's Discuss" },
  ];

  const timelineOptions = [
    { value: "asap", label: "ASAP (Rush Project)" },
    { value: "2-4weeks", label: "2-4 Weeks" },
    { value: "1-2months", label: "1-2 Months" },
    { value: "3-6months", label: "3-6 Months" },
    { value: "6months+", label: "6+ Months" },
    { value: "flexible", label: "Flexible Timeline" },
  ];

  const urgencyLevels = [
    { value: "low", label: "Low - Planning Phase" },
    { value: "medium", label: "Medium - Ready Soon" },
    { value: "high", label: "High - Need to Start ASAP" },
    { value: "critical", label: "Critical - Urgent Project" },
  ];

  const contactPreferences = [
    { value: "email", label: "Email" },
    { value: "phone", label: "Phone Call" },
    { value: "video", label: "Video Call" },
    { value: "chat", label: "Live Chat" },
    { value: "any", label: "Any Method" },
  ];

  const validateForm = () => {
    const errors = {};

    // Required field validation
    if (!formData?.name?.trim()) {
      errors.name = "Full name is required";
    }

    if (!formData?.email?.trim()) {
      errors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData?.projectType) {
      errors.projectType = "Please select a project type";
    }

    if (!formData?.message?.trim()) {
      errors.message = "Project details are required";
    } else if (formData?.message?.trim()?.length < 20) {
      errors.message = "Please provide more details (minimum 20 characters)";
    }

    // Phone validation if provided
    if (
      formData?.phone?.trim() &&
      !/^[\d\s\-\+\(\)]+$/?.test(formData?.phone)
    ) {
      errors.phone = "Please enter a valid phone number";
    }

    setFormErrors(errors);
    return Object.keys(errors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (formErrors?.[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user makes selection
    if (formErrors?.[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2500));

      // Reset form on success
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        message: "",
        timeline: "",
        urgency: "",
        preferredContact: "",
      });

      setSubmitStatus("success");
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      title: "Start a New Project",
      description:
        "Ready to bring your vision to life? Let's discuss your requirements and create a comprehensive roadmap for success.",
      icon: "Rocket",
      action: "Get Started",
      color: "from-forest-green to-spring-green",
      stats: "24+ Projects Completed",
    },
    {
      title: "Schedule Consultation",
      description:
        "Need expert advice or have questions? Book a free 30-minute consultation to explore possibilities and get insights.",
      icon: "Calendar",
      action: "Book Free Call",
      color: "from-daffodil to-spring-green",
      stats: "Free 30min Session",
    },
    {
      title: "Join Our Network",
      description:
        "Passionate developer or designer? Explore opportunities to collaborate with our growing network of professionals.",
      icon: "Users",
      action: "View Opportunities",
      color: "from-coral-accent to-daffodil",
      stats: "Remote-Friendly",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Icon name="MessageCircle" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Let's Talk</span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Ready to Build Something
            <span className="block bg-gradient-to-r from-forest-green to-spring-green bg-clip-text text-transparent">
              Amazing Together?
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Whether you have a detailed vision or just a spark of an idea, we're
            here to help you navigate the journey from concept to successful
            digital solution. Let's start the conversation.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactMethods?.map((method, index) => (
            <div key={index} className="group">
              <div className="bg-card border border-border rounded-xl p-8 h-full hover:shadow-lg transition-all duration-300 animate-grow">
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${method?.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon name={method?.icon} size={28} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">
                  {method?.title}
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {method?.description}
                </p>

                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium text-primary bg-primary/10 rounded-full px-3 py-1">
                    {method?.stats}
                  </span>
                </div>

                <Button
                  variant="outline"
                  fullWidth
                  className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
                >
                  {method?.action}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Main Contact Form */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-soft">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Tell Us About Your Project
              </h2>
              <p className="text-muted-foreground">
                The more details you share, the better we can understand your
                needs and provide you with accurate guidance and a detailed
                proposal.
              </p>
            </div>

            {/* Success Message */}
            {submitStatus === "success" && (
              <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-green-600"
                  />
                  <div>
                    <h4 className="font-semibold text-green-800">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-sm text-green-700">
                      Thank you for your inquiry. We'll review your project
                      details and get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {submitStatus === "error" && (
              <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="AlertCircle" size={20} className="text-red-600" />
                  <div>
                    <h4 className="font-semibold text-red-800">
                      Please Check Your Information
                    </h4>
                    <p className="text-sm text-red-700">
                      There are some errors in your form. Please review and
                      correct them before submitting.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  error={formErrors?.name}
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData?.email}
                  onChange={handleInputChange}
                  placeholder="john@company.com"
                  error={formErrors?.email}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Phone Number"
                  type="tel"
                  name="phone"
                  value={formData?.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 123-4567"
                  error={formErrors?.phone}
                  description="Optional - for urgent matters"
                />

                <Input
                  label="Company Name"
                  type="text"
                  name="company"
                  value={formData?.company}
                  onChange={handleInputChange}
                  placeholder="Your Company"
                  description="Optional"
                />
              </div>

              {/* Project Details */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Project Information
                </h3>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <Select
                    label="Project Type"
                    options={projectTypes}
                    value={formData?.projectType}
                    onChange={(value) =>
                      handleSelectChange("projectType", value)
                    }
                    placeholder="Select project type"
                    error={formErrors?.projectType}
                    required
                  />

                  <Select
                    label="Timeline"
                    options={timelineOptions}
                    value={formData?.timeline}
                    onChange={(value) => handleSelectChange("timeline", value)}
                    placeholder="Select timeline"
                    description="When do you need it completed?"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <Select
                    label="Budget Range"
                    options={budgetRanges}
                    value={formData?.budget}
                    onChange={(value) => handleSelectChange("budget", value)}
                    placeholder="Select budget range"
                    description="Helps us recommend the best approach"
                  />

                  <Select
                    label="Project Urgency"
                    options={urgencyLevels}
                    value={formData?.urgency}
                    onChange={(value) => handleSelectChange("urgency", value)}
                    placeholder="Select urgency level"
                    description="How soon do you need to start?"
                  />
                </div>

                <Select
                  label="Preferred Contact Method"
                  options={contactPreferences}
                  value={formData?.preferredContact}
                  onChange={(value) =>
                    handleSelectChange("preferredContact", value)
                  }
                  placeholder="How should we reach you?"
                  description="We'll use your preferred method for initial contact"
                />
              </div>

              {/* Project Description */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Project Details & Requirements
                  <span className="text-destructive ml-1">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData?.message}
                  onChange={handleInputChange}
                  rows={5}
                  className={`w-full px-3 py-3 border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none ${
                    formErrors?.message
                      ? "border-destructive focus:ring-destructive"
                      : "border-border"
                  }`}
                  placeholder="Please describe your project in detail. Include:
• What you want to build or achieve
• Key features and functionality needed
• Target audience or users
• Any specific requirements or constraints
• Existing systems that need integration
• Success metrics or goals"
                  required
                />
                {formErrors?.message && (
                  <p className="text-sm text-destructive mt-1">
                    {formErrors?.message}
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Minimum 20 characters. The more detail you provide, the better
                  we can help you.
                </p>
              </div>

              <Button
                type="submit"
                variant="default"
                size="lg"
                fullWidth
                loading={isSubmitting}
                className="bg-forest-green hover:bg-forest-green/90"
                iconName="Send"
                iconPosition="left"
              >
                {isSubmitting
                  ? "Sending Your Inquiry..."
                  : "Send Project Inquiry"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                🔒 Your information is kept confidential and secure. We
                typically respond within 24 hours with a detailed proposal.
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Why Choose Us */}
            <div className="bg-gradient-to-br from-forest-green to-spring-green rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">
                Why Choose Daffodil Web Team?
              </h3>

              <div className="space-y-5">
                <div className="flex items-start space-x-4">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-1 flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold mb-2">
                      Transparent Development Process
                    </h4>
                    <p className="text-white/90 text-sm">
                      Every step documented and shared with you through our
                      living workshop approach
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-1 flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold mb-2">
                      Collaborative Partnership
                    </h4>
                    <p className="text-white/90 text-sm">
                      Your input shapes every decision - we build together, not
                      for you
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-1 flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold mb-2">Proven Track Record</h4>
                    <p className="text-white/90 text-sm">
                      24+ successful projects with 98% client satisfaction rate
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-1 flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold mb-2">Long-term Support</h4>
                    <p className="text-white/90 text-sm">
                      Ongoing maintenance, updates, and growth support beyond
                      launch
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/20 mt-6 pt-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-daffodil">24+</div>
                    <div className="text-xs text-white/80">
                      Projects Completed
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-daffodil">98%</div>
                    <div className="text-xs text-white/80">
                      Client Satisfaction
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Options */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground text-lg">
                Prefer Direct Contact?
              </h4>

              <div className="space-y-3">
                <div className="flex items-start space-x-4 p-4 bg-card border border-border rounded-lg hover:shadow-medium transition-natural">
                  <Icon name="Mail" size={20} className="text-primary mt-1" />
                  <div>
                    <div className="font-medium text-foreground">Email Us</div>
                    <div className="text-sm text-muted-foreground mb-1">
                      hello@daffodilwebteam.com
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Best for detailed project discussions
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-card border border-border rounded-lg hover:shadow-medium transition-natural">
                  <Icon name="Phone" size={20} className="text-primary mt-1" />
                  <div>
                    <div className="font-medium text-foreground">Call Us</div>
                    <div className="text-sm text-muted-foreground mb-1">
                      +1 (555) 123-4567
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Mon-Fri, 9AM-6PM EST
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-card border border-border rounded-lg hover:shadow-medium transition-natural">
                  <Icon
                    name="MessageCircle"
                    size={20}
                    className="text-primary mt-1"
                  />
                  <div>
                    <div className="font-medium text-foreground">Live Chat</div>
                    <div className="text-sm text-muted-foreground mb-1">
                      Instant response during business hours
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Perfect for quick questions
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-card border border-border rounded-lg hover:shadow-medium transition-natural">
                  <Icon
                    name="Calendar"
                    size={20}
                    className="text-primary mt-1"
                  />
                  <div>
                    <div className="font-medium text-foreground">
                      Schedule Meeting
                    </div>
                    <div className="text-sm text-muted-foreground mb-1">
                      Book a free 30-minute consultation
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Available via video or phone
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <Icon name="Clock" size={20} className="text-primary mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Quick Response Guarantee
                  </h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Form inquiries: Within 24 hours</li>
                    <li>• Phone calls: Same business day</li>
                    <li>• Urgent projects: Within 4 hours</li>
                    <li>• Free consultation: Within 48 hours</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Follow Our Journey
              </h4>
              <div className="flex space-x-3">
                <button className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted hover:scale-110 transition-all duration-300">
                  <Icon
                    name="Github"
                    size={20}
                    className="text-muted-foreground"
                  />
                </button>
                <button className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted hover:scale-110 transition-all duration-300">
                  <Icon
                    name="Linkedin"
                    size={20}
                    className="text-muted-foreground"
                  />
                </button>
                <button className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted hover:scale-110 transition-all duration-300">
                  <Icon
                    name="Twitter"
                    size={20}
                    className="text-muted-foreground"
                  />
                </button>
                <button className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted hover:scale-110 transition-all duration-300">
                  <Icon
                    name="Youtube"
                    size={20}
                    className="text-muted-foreground"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
