import React, { useState } from "react";

import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
    timeline: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypes = [
    { value: "web-app", label: "Web Application" },
    { value: "mobile-app", label: "Mobile Application" },
    { value: "ecommerce", label: "E-Commerce Platform" },
    { value: "dashboard", label: "Analytics Dashboard" },
    { value: "api", label: "API Development" },
    { value: "consulting", label: "Technical Consulting" },
    { value: "other", label: "Other" },
  ];

  const budgetRanges = [
    { value: "10k-25k", label: "$10,000 - $25,000" },
    { value: "25k-50k", label: "$25,000 - $50,000" },
    { value: "50k-100k", label: "$50,000 - $100,000" },
    { value: "100k+", label: "$100,000+" },
    { value: "discuss", label: "Let's Discuss" },
  ];

  const timelineOptions = [
    { value: "asap", label: "ASAP" },
    { value: "1-3months", label: "1-3 Months" },
    { value: "3-6months", label: "3-6 Months" },
    { value: "6months+", label: "6+ Months" },
    { value: "flexible", label: "Flexible" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Reset form
    setFormData({
      name: "",
      email: "",
      company: "",
      projectType: "",
      budget: "",
      message: "",
      timeline: "",
    });

    setIsSubmitting(false);
    alert("Thank you for your inquiry! We'll get back to you within 24 hours.");
  };

  const contactMethods = [
    {
      title: "Start a Project",
      description:
        "Ready to bring your vision to life? Let's discuss your requirements and create a roadmap for success.",
      icon: "Rocket",
      action: "Get Started",
      color: "from-forest-green to-spring-green",
    },
    {
      title: "Schedule Consultation",
      description:
        "Need expert advice? Book a free consultation to explore possibilities and get technical insights.",
      icon: "Calendar",
      action: "Book Call",
      color: "from-daffodil to-spring-green",
    },
    {
      title: "Join Our Team",
      description:
        "Passionate developer looking to grow? Explore opportunities to join our collaborative team.",
      icon: "Users",
      action: "View Openings",
      color: "from-coral-accent to-daffodil",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you have a clear vision or just an idea, we're here to help
            you navigate the journey from concept to successful digital
            solution.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactMethods?.map((method, index) => (
            <div key={index} className="group">
              <div className="bg-card border border-border rounded-xl p-6 h-full hover:shadow-medium transition-natural animate-grow">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${method?.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-natural`}
                >
                  <Icon name={method?.icon} size={24} className="text-white" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {method?.title}
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {method?.description}
                </p>

                <Button
                  variant="outline"
                  fullWidth
                  className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
                >
                  {method?.action}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-soft">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Tell Us About Your Project
              </h3>
              <p className="text-muted-foreground">
                The more details you share, the better we can understand your
                needs and provide accurate guidance.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData?.email}
                  onChange={handleInputChange}
                  placeholder="john@company.com"
                  required
                />
              </div>

              <Input
                label="Company Name"
                type="text"
                name="company"
                value={formData?.company}
                onChange={handleInputChange}
                placeholder="Your Company"
              />

              <div className="grid md:grid-cols-2 gap-4">
                <Select
                  label="Project Type"
                  options={projectTypes}
                  value={formData?.projectType}
                  onChange={(value) => handleSelectChange("projectType", value)}
                  placeholder="Select project type"
                  required
                />

                <Select
                  label="Timeline"
                  options={timelineOptions}
                  value={formData?.timeline}
                  onChange={(value) => handleSelectChange("timeline", value)}
                  placeholder="Select timeline"
                />
              </div>

              <Select
                label="Budget Range"
                options={budgetRanges}
                value={formData?.budget}
                onChange={(value) => handleSelectChange("budget", value)}
                placeholder="Select budget range"
                description="This helps us recommend the best approach for your project"
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Project Details
                </label>
                <textarea
                  name="message"
                  value={formData?.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  placeholder="Tell us about your project goals, requirements, and any specific challenges you're facing..."
                  required
                />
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
                {isSubmitting ? "Sending..." : "Send Project Inquiry"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We typically respond within 24 hours. Your information is kept
                confidential.
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-forest-green to-spring-green rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">
                Why Choose Daffodil Web Team?
              </h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-0.5"
                  />
                  <div>
                    <h4 className="font-semibold mb-1">Transparent Process</h4>
                    <p className="text-white/90 text-sm">
                      Every step documented and shared with you
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-0.5"
                  />
                  <div>
                    <h4 className="font-semibold mb-1">
                      Collaborative Approach
                    </h4>
                    <p className="text-white/90 text-sm">
                      Your input shapes every decision we make
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-0.5"
                  />
                  <div>
                    <h4 className="font-semibold mb-1">Proven Expertise</h4>
                    <p className="text-white/90 text-sm">
                      24+ successful projects across various industries
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-daffodil mt-0.5"
                  />
                  <div>
                    <h4 className="font-semibold mb-1">Ongoing Support</h4>
                    <p className="text-white/90 text-sm">
                      We're with you beyond launch and deployment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Options */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">
                Prefer Direct Contact?
              </h4>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg">
                  <Icon name="Mail" size={20} className="text-primary" />
                  <div>
                    <div className="font-medium text-foreground">Email Us</div>
                    <div className="text-sm text-muted-foreground">
                      hello@daffodilwebteam.com
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg">
                  <Icon name="Phone" size={20} className="text-primary" />
                  <div>
                    <div className="font-medium text-foreground">Call Us</div>
                    <div className="text-sm text-muted-foreground">
                      +1 (555) 123-4567
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg">
                  <Icon
                    name="MessageCircle"
                    size={20}
                    className="text-primary"
                  />
                  <div>
                    <div className="font-medium text-foreground">Live Chat</div>
                    <div className="text-sm text-muted-foreground">
                      Available Mon-Fri, 9AM-6PM EST
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Follow Our Journey
              </h4>
              <div className="flex space-x-3">
                <button className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-natural">
                  <Icon
                    name="Github"
                    size={18}
                    className="text-muted-foreground"
                  />
                </button>
                <button className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-natural">
                  <Icon
                    name="Linkedin"
                    size={18}
                    className="text-muted-foreground"
                  />
                </button>
                <button className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-natural">
                  <Icon
                    name="Twitter"
                    size={18}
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
