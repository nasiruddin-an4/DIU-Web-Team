import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const ChallengesSolutions = ({ project }) => {
  const [expandedChallenge, setExpandedChallenge] = useState(null);

  const toggleChallenge = (index) => {
    setExpandedChallenge(expandedChallenge === index ? null : index);
  };

  return (
    <div className="bg-card rounded-2xl border border-border shadow-soft p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="Lightbulb" size={20} className="text-warning" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">
          Challenges & Solutions
        </h2>
      </div>
      <div className="space-y-4">
        {project?.challenges?.map((challenge, index) => (
          <div
            key={index}
            className="border border-border rounded-xl overflow-hidden"
          >
            <button
              onClick={() => toggleChallenge(index)}
              className="w-full p-4 text-left hover:bg-muted/30 transition-natural"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      challenge?.severity === "high"
                        ? "bg-destructive/10 text-destructive"
                        : challenge?.severity === "medium"
                        ? "bg-warning/10 text-warning"
                        : "bg-success/10 text-success"
                    }`}
                  >
                    <Icon name="AlertTriangle" size={16} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {challenge?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {challenge?.category} • {challenge?.severity} priority
                    </p>
                  </div>
                </div>
                <Icon
                  name={
                    expandedChallenge === index ? "ChevronUp" : "ChevronDown"
                  }
                  size={20}
                  className="text-muted-foreground"
                />
              </div>
            </button>

            {expandedChallenge === index && (
              <div className="px-4 pb-4 border-t border-border bg-muted/20">
                <div className="pt-4 space-y-4">
                  {/* Problem Description */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                      <Icon
                        name="AlertCircle"
                        size={16}
                        className="text-destructive"
                      />
                      <span>Problem</span>
                    </h4>
                    <p className="text-muted-foreground leading-relaxed pl-6">
                      {challenge?.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                      <Icon
                        name="CheckCircle"
                        size={16}
                        className="text-success"
                      />
                      <span>Solution</span>
                    </h4>
                    <p className="text-muted-foreground leading-relaxed pl-6">
                      {challenge?.solution}
                    </p>
                  </div>

                  {/* Implementation */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                      <Icon name="Code" size={16} className="text-primary" />
                      <span>Implementation</span>
                    </h4>
                    <div className="pl-6">
                      <div className="bg-muted rounded-lg p-4 font-mono text-sm">
                        <pre className="text-foreground whitespace-pre-wrap">
                          {challenge?.implementation}
                        </pre>
                      </div>
                    </div>
                  </div>

                  {/* Results */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center space-x-2">
                      <Icon
                        name="TrendingUp"
                        size={16}
                        className="text-accent"
                      />
                      <span>Results</span>
                    </h4>
                    <div className="pl-6 space-y-2">
                      {challenge?.results?.map((result, resultIndex) => (
                        <div
                          key={resultIndex}
                          className="flex items-center space-x-2"
                        >
                          <Icon
                            name="ArrowRight"
                            size={14}
                            className="text-accent"
                          />
                          <span className="text-muted-foreground">
                            {result}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lessons Learned */}
                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                    <h4 className="font-semibold text-accent mb-2 flex items-center space-x-2">
                      <Icon name="BookOpen" size={16} />
                      <span>Lessons Learned</span>
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {challenge?.lessonsLearned}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-muted/30 rounded-xl">
          <div className="text-2xl font-bold text-destructive mb-1">
            {project?.challenges?.filter((c) => c?.severity === "high")?.length}
          </div>
          <div className="text-sm text-muted-foreground">High Priority</div>
        </div>
        <div className="text-center p-4 bg-muted/30 rounded-xl">
          <div className="text-2xl font-bold text-warning mb-1">
            {
              project?.challenges?.filter((c) => c?.severity === "medium")
                ?.length
            }
          </div>
          <div className="text-sm text-muted-foreground">Medium Priority</div>
        </div>
        <div className="text-center p-4 bg-muted/30 rounded-xl">
          <div className="text-2xl font-bold text-success mb-1">
            {project?.challenges?.length}
          </div>
          <div className="text-sm text-muted-foreground">Total Resolved</div>
        </div>
      </div>
    </div>
  );
};

export default ChallengesSolutions;
