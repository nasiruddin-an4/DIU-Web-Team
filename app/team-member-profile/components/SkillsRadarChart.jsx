import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

const SkillsRadarChart = ({ skills }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Skills Overview
      </h3>
      <div className="w-full h-64" aria-label="Skills Radar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={skills}>
            <PolarGrid stroke="rgb(var(--color-border))" />
            <PolarAngleAxis
              dataKey="skill"
              tick={{
                fontSize: 12,
                fill: "rgb(var(--color-muted-foreground))",
              }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{
                fontSize: 10,
                fill: "rgb(var(--color-muted-foreground))",
              }}
            />
            <Radar
              name="Proficiency"
              dataKey="level"
              stroke="rgb(var(--color-primary))"
              fill="rgb(var(--color-primary))"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SkillsRadarChart;
