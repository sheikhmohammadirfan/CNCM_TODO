import React, { useState } from 'react';

const SimpleSections = () => {
  const sections = [
    { id: 1, title: 'Work' },
    { id: 2, title: 'Personal' },
    { id: 3, title: 'Activities' },
  ];

  const [selectedSection, setSelectedSection] = useState('');
  const [sectionData, setSectionData] = useState({
    1: [],
    2: [],
    3: [],
  });

  const handleAdd = () => {
    const selected = sections.find((sec) => sec.id.toString() === selectedSection);
    if (selected) {
      setSectionData((prev) => ({
        ...prev,
        [selectedSection]: [...prev[selectedSection], selected.title],
      }));
      setSelectedSection('');
    }
  };

  const handleDelete = (sectionId, index) => {
    setSectionData((prev) => ({
      ...prev,
      [sectionId]: prev[sectionId].filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Three Sections</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {sections.map((section) => (
          <div key={section.id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-center">{section.title}</h2>
            <ul className="space-y-2">
              {sectionData[section.id].map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center bg-gray-200 p-2 rounded"
                >
                  <span>{item}</span>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => handleDelete(section.id, index)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="dropdown text-center">
        <select
          className="border rounded p-2"
          value={selectedSection}
          onChange={(e) => setSelectedSection(e.target.value)}
        >
          <option value="">Select a section</option>
          {sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.title}
            </option>
          ))}
        </select>
        <button
          className="bg-blue-500 text-white rounded-lg px-4 py-2 ml-2"
          onClick={handleAdd}
          disabled={!selectedSection}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default SimpleSections;
