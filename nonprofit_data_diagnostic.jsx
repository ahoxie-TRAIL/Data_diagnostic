import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

export default function NonprofitDataDiagnostic() {
  const [responses, setResponses] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      step: "01. IDENTIFY YOUR DATA GOALS",
      question: "Does your team have a common data goal?",
      answers: [
        { value: 'A', text: "Yes, our team is aligned on our data goal(s).", score: 3 },
        { value: 'B', text: "Sort of—many members of the team share the same goal but a few folks do not.", score: 2 },
        { value: 'C', text: "No, our team members are not clear or aligned on our data goal(s).", score: 1 }
      ]
    },
    {
      id: 2,
      step: "02. TAKE A DATA INVENTORY",
      question: "Do you have a comprehensive list of all your data sources?",
      answers: [
        { value: 'A', text: "Yes, it is complete and regularly updated.", score: 3 },
        { value: 'B', text: "Partially—we have some key sources listed.", score: 2 },
        { value: 'C', text: "No, our data sources are scattered and undocumented.", score: 1 }
      ]
    },
    {
      id: 3,
      step: "03. DOCUMENT THE TYPE OF DATA IN EACH SOURCE",
      question: "Do you have documented details about your data (quantitative vs. qualitative, key variables, update frequency)?",
      answers: [
        { value: 'A', text: "Yes, for all sources.", score: 3 },
        { value: 'B', text: "Partially, for our most-used sources.", score: 2 },
        { value: 'C', text: "No, our documentation is incomplete or nonexistent.", score: 1 }
      ]
    },
    {
      id: 4,
      step: "04. HIGHLIGHT THE MOST IMPORTANT DATA",
      question: "Do you regularly prioritize and use your most impactful data?",
      answers: [
        { value: 'A', text: "Yes, consistently in all reporting and decision-making.", score: 3 },
        { value: 'B', text: "Sometimes—we use it for major reports.", score: 2 },
        { value: 'C', text: "Rarely—we're unsure what data points are most impactful.", score: 1 }
      ]
    },
    {
      id: 5,
      step: "05. INCORPORATE COMMUNITY VOICE",
      question: "Is your data approach shaped by community feedback?",
      answers: [
        { value: 'A', text: "Yes, consistently and transparently.", score: 3 },
        { value: 'B', text: "Occasionally—we include community feedback sporadically.", score: 2 },
        { value: 'C', text: "Rarely or never—we've yet to integrate this perspective.", score: 1 }
      ]
    },
    {
      id: 6,
      step: "06. ESTABLISH CLEAR DATA GOVERNANCE",
      question: "Do you have clear guidelines and training for data management?",
      answers: [
        { value: 'A', text: "Yes, we have thoroughly documented guidelines and processes for training our staff.", score: 3 },
        { value: 'B', text: "Some guidelines exist, but training is minimal.", score: 2 },
        { value: 'C', text: "No, we lack structured guidelines or training.", score: 1 }
      ]
    }
  ];

  const handleResponse = (questionId, answer) => {
    setResponses({
      ...responses,
      [questionId]: answer
    });
  };

  const calculateResults = () => {
    const scores = Object.values(responses);
    const aCount = Object.values(responses).filter(r => r.value === 'A').length;
    const bCount = Object.values(responses).filter(r => r.value === 'B').length;
    const cCount = Object.values(responses).filter(r => r.value === 'C').length;
    const totalScore = scores.reduce((sum, answer) => sum + answer.score, 0);
    const averageScore = totalScore / scores.length;

    let level = '';
    let interpretation = '';
    let nextSteps = [];
    let color = '';

    if (aCount >= 4) {
      level = 'A';
      color = '#10b981';
      interpretation = "You're on the right track! Keep refining your data practices and ensure you have sustainable strategies to maintain your efforts.";
      nextSteps = [
        "Continue documenting and updating your data practices",
        "Build team capacity for advanced data analysis",
        "Develop sustainability measures for long-term data culture",
        "Consider publishing or sharing your impact stories",
        "Establish regular review cycles to maintain momentum"
      ];
    } else if (bCount >= 4 || averageScore >= 1.8) {
      level = 'B';
      color = '#f59e0b';
      interpretation = "Good start! You may benefit from reflecting on areas where you can strengthen your data clarity.";
      nextSteps = [
        "Align your team on shared data goals through facilitated conversations",
        "Create a complete inventory of all data sources across your organization",
        "Develop documentation templates for data descriptions",
        "Identify 3-5 priority metrics to focus on first",
        "Schedule team training on data governance basics"
      ];
    } else {
      level = 'C';
      color = '#ef4444';
      interpretation = "It's time to build a robust foundation. Prioritize building a framework to effectively organize and leverage your data.";
      nextSteps = [
        "Start with a data discovery session with key stakeholders",
        "Create a simple one-page inventory of current data sources",
        "Identify one person as a data champion to lead initial efforts",
        "Select 2-3 priority data sources to document first",
        "Schedule a 90-day sprint to establish basic data governance",
        "Consider bringing in external support (like TRAIL) to guide the process"
      ];
    }

    return {
      aCount,
      bCount,
      cCount,
      totalScore,
      averageScore,
      level,
      interpretation,
      nextSteps,
      color,
      completed: Object.keys(responses).length === questions.length
    };
  };

  const results = calculateResults();
  const allAnswered = Object.keys(responses).length === questions.length;
  const chartData = [
    { name: 'Strong (A)', value: results.aCount, fill: '#10b981' },
    { name: 'Developing (B)', value: results.bCount, fill: '#f59e0b' },
    { name: 'Building (C)', value: results.cCount, fill: '#ef4444' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Nonprofit Data Diagnostic Tool
          </h1>
          <p className="text-xl text-gray-600">
            6 Steps to Prove Your Nonprofit's Impact
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Turn Data Chaos Into Confident Reporting
          </p>
        </div>

        {!showResults ? (
          /* Questions Section */
          <div className="space-y-6">
            {questions.map((question, idx) => (
              <div
                key={question.id}
                className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500"
              >
                <div className="mb-4">
                  <p className="text-sm font-semibold text-blue-700 mb-1">
                    {question.step}
                  </p>
                  <h3 className="text-lg font-bold text-gray-800">
                    Question {idx + 1} of {questions.length}: {question.question}
                  </h3>
                </div>

                <div className="space-y-3">
                  {question.answers.map((answer) => (
                    <label
                      key={answer.value}
                      className="flex items-start p-3 border-2 rounded-lg cursor-pointer hover:bg-blue-50 transition"
                      style={{
                        borderColor:
                          responses[question.id]?.value === answer.value
                            ? '#3b82f6'
                            : '#e5e7eb',
                        backgroundColor:
                          responses[question.id]?.value === answer.value
                            ? '#eff6ff'
                            : 'transparent'
                      }}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={answer.value}
                        checked={responses[question.id]?.value === answer.value}
                        onChange={() =>
                          handleResponse(question.id, {
                            value: answer.value,
                            score: answer.score
                          })
                        }
                        className="mt-1 w-4 h-4 text-blue-600 cursor-pointer"
                      />
                      <span className="ml-3 text-gray-700">{answer.text}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  {Object.keys(responses).length > 0 &&
                    `${Object.keys(responses).length} of ${questions.length} questions answered`}
                </div>
              </div>
            ))}

            {/* Submit Button */}
            <button
              onClick={() => setShowResults(true)}
              disabled={!allAnswered}
              className="w-full py-4 px-6 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition text-lg"
            >
              {allAnswered ? 'Get Your Results' : `Complete All Questions (${Object.keys(responses).length}/${questions.length})`}
            </button>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-8">
            {/* Score Card */}
            <div
              className="bg-white rounded-lg shadow-lg p-8 border-t-4"
              style={{ borderColor: results.color }}
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Your Data Maturity Level
                </h2>
                <div
                  className="inline-block px-8 py-3 rounded-full text-white text-4xl font-bold"
                  style={{ backgroundColor: results.color }}
                >
                  {results.level}
                </div>
              </div>

              {/* Chart */}
              <div className="mb-8">
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#8884d8">
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                {results.interpretation}
              </p>
            </div>

            {/* Next Steps */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <TrendingUp className="mr-3" style={{ color: results.color }} />
                Your Next Steps
              </h3>
              <div className="space-y-3">
                {results.nextSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start p-3 bg-gray-50 rounded-lg">
                    <CheckCircle
                      className="mr-3 flex-shrink-0 mt-1"
                      style={{ color: results.color }}
                      size={20}
                    />
                    <p className="text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-50 rounded-lg p-4 text-center border-l-4 border-green-500">
                <p className="text-2xl font-bold text-green-700">{results.aCount}</p>
                <p className="text-sm text-green-600">Strong Responses</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4 text-center border-l-4 border-yellow-500">
                <p className="text-2xl font-bold text-yellow-700">{results.bCount}</p>
                <p className="text-sm text-yellow-600">Developing Responses</p>
              </div>
              <div className="bg-red-50 rounded-lg p-4 text-center border-l-4 border-red-500">
                <p className="text-2xl font-bold text-red-700">{results.cCount}</p>
                <p className="text-sm text-red-600">Building Responses</p>
              </div>
            </div>

            {/* Key Insight */}
            <div className="bg-indigo-50 border-l-4 border-indigo-500 rounded-lg p-6">
              <h4 className="font-bold text-indigo-900 mb-2 flex items-center">
                <AlertCircle className="mr-2" size={20} />
                Key Insight
              </h4>
              <p className="text-indigo-800">
                {results.level === 'A' &&
                  "Your organization has strong data practices in place. The focus now should be on sustainability and scaling impact storytelling to funders and stakeholders."}
                {results.level === 'B' &&
                  "You're building momentum! Prioritize completing the gaps, especially in team alignment and documentation, to unlock the full value of your data."}
                {results.level === 'C' &&
                  "Now is the time to invest in foundational data infrastructure. Starting with clear goals and an inventory will make everything else easier and more sustainable."}
              </p>
            </div>

            {/* Reset Button */}
            <button
              onClick={() => {
                setResponses({});
                setShowResults(false);
              }}
              className="w-full py-3 px-6 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition"
            >
              Start Over
            </button>

            {/* Footer Note */}
            <div className="text-center text-sm text-gray-600 bg-white rounded-lg p-4">
              <p className="font-semibold mb-2">Ready to take action?</p>
              <p>
                Learn more from{' '}
                <span className="font-bold">The Research and Insights Lab (TRAIL)</span> at{' '}
                <a
                  href="https://www.researchinsightslab.com"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.researchinsightslab.com
                </a>
              </p>
              <p className="mt-2">Contact: ahoxie@researchinsightslab.com</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
