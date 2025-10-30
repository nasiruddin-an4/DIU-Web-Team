import React from "react";
import Icon from "../../../components/AppIcon";

const ProjectResults = ({ project }) => {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-soft p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="Target" size={20} className="text-success" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">
          Project Results & Impact
        </h2>
      </div>
      <div className="space-y-8">
        {/* Key Metrics */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Key Performance Indicators
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {project?.results?.metrics?.map((metric, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/10"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon
                    name={metric?.icon}
                    size={24}
                    className="text-primary"
                  />
                </div>
                <div className="text-3xl font-bold text-primary mb-1">
                  {metric?.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {metric?.label}
                </div>
                <div className="text-xs text-success mt-1 flex items-center justify-center space-x-1">
                  <Icon name="TrendingUp" size={12} />
                  <span>{metric?.improvement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Impact */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Business Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project?.results?.businessImpact?.map((impact, index) => (
              <div key={index} className="p-6 bg-muted/30 rounded-xl">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon
                      name={impact?.icon}
                      size={20}
                      className="text-accent"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {impact?.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                      {impact?.description}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-success">
                        {impact?.value}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {impact?.metric}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Testimonial */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 border border-primary/10">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Quote" size={24} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              Client Testimonial
            </h3>
          </div>
          <blockquote className="text-lg text-foreground leading-relaxed mb-4 italic">
            "{project?.results?.testimonial?.quote}"
          </blockquote>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img
                src={project?.results?.testimonial?.avatar}
                alt={project?.results?.testimonial?.avatarAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-foreground">
                {project?.results?.testimonial?.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {project?.results?.testimonial?.position}
              </p>
            </div>
          </div>
        </div>

        {/* Technical Achievements */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Technical Achievements
          </h3>
          <div className="space-y-3">
            {project?.results?.technicalAchievements?.map(
              (achievement, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg"
                >
                  <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon name="Check" size={14} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {achievement?.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {achievement?.description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Lessons & Future Improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-warning/5 border border-warning/20 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="BookOpen" size={20} className="text-warning" />
              <h4 className="font-semibold text-warning">Key Learnings</h4>
            </div>
            <ul className="space-y-2">
              {project?.results?.keyLearnings?.map((learning, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Icon
                    name="ArrowRight"
                    size={14}
                    className="text-warning mt-0.5 flex-shrink-0"
                  />
                  <span className="text-muted-foreground">{learning}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Rocket" size={20} className="text-primary" />
              <h4 className="font-semibold text-primary">
                Future Enhancements
              </h4>
            </div>
            <ul className="space-y-2">
              {project?.results?.futureEnhancements?.map(
                (enhancement, index) => (
                  <li
                    key={index}
                    className="flex items-start space-x-2 text-sm"
                  >
                    <Icon
                      name="ArrowRight"
                      size={14}
                      className="text-primary mt-0.5 flex-shrink-0"
                    />
                    <span className="text-muted-foreground">{enhancement}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectResults;
