import React from 'react';

// Updated education data
const educationData = [
  {
    id: 1,
    institution: ' Dada Patil College, Karjat, AhilyaNagar',
    duration: '2022 – 2025',
    degree: 'BCA',
    details: '71.20% | Ahilyanagar, Maharashtra',
  },
  {
    id: 2,
    institution: ' Aswaling College, Pimpalwandi, Beed, Maharashtra',
    duration: '2020 – 2021',
    degree: 'HSC',
    details: '83.50% | Beed, Maharashtra',
  },
  {
    id: 3,
    institution: ' Aswaling College, Pimpalwandi, Beed, Maharashtra',
    duration: '2018 – 2019',
    degree: 'SSC',
    details: '72.20% | Beed, Maharashtra',
  },
];

// Education Card Component
const EducationCard = ({ education }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-blue-600 hover:shadow-2xl hover:scale-90 transition-transform duration-300 flex flex-col flex-grow">
        <div className="mb-2">
          <h4 className="text-lg font-semibold text-gray-800">{education.institution}</h4>
          <div className="text-blue-600 font-medium text-sm mt-1">{education.duration}</div>
        </div>
        <p className="text-gray-700 text-sm flex-grow">
          <strong>{education.degree}</strong>, {education.details}
        </p>
      </div>
    </div>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-800">Education</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 mb-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationData.map((education) => (
            <EducationCard key={education.id} education={education} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
