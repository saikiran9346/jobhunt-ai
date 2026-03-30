import React from 'react';
import { TrendingUp } from 'lucide-react';
import '../styles/SalaryInsight.css';

const SalaryInsight = ({ salary, role }) => {
  if (!salary && !role) return null;

  const getRangeWidth = (salary) => {
    if (!salary) return 50;
    const num = parseInt(salary.replace(/[^0-9]/g, ''));
    if (num > 100000) return 90;
    if (num > 50000)  return 70;
    if (num > 20000)  return 50;
    return 30;
  };

  return (
    <div className="salary-insight">
      <div className="salary-header">
        <TrendingUp size={14} />
        <span>Salary Insight</span>
      </div>

      <div className="salary-body">
        {salary && (
          <div className="salary-amount">
            <span className="salary-value">{salary}</span>
            <span className="salary-period">/ year</span>
          </div>
        )}

        <div className="salary-bar-wrap">
          <span className="salary-range-label">Low</span>
          <div className="salary-bar-track">
            <div
              className="salary-bar-fill"
              style={{ width: `${getRangeWidth(salary)}%` }}
            />
            <div
              className="salary-bar-thumb"
              style={{ left: `${getRangeWidth(salary)}%` }}
            />
          </div>
          <span className="salary-range-label">High</span>
        </div>

        {role && (
          <p className="salary-role">
            Avg for <strong>{role}</strong> roles
          </p>
        )}
      </div>
    </div>
  );
};

export default SalaryInsight;