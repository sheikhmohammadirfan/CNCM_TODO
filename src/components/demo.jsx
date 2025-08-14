// import React from 'react';

// const SimpleSections = () => {
//   const sections = [
//     { id: 1, title: 'Work' },
//     { id: 2, title: 'Personal' },
//     { id: 3, title: 'Activities' },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <h1 className="text-3xl font-bold text-center mb-8">Three Sections</h1>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {sections.map((section) => (
//           <div key={section.id} className="bg-white rounded-lg shadow-md p-6">
//             <h2 className="text-xl font-semibold mb-4 text-center">
//               {section.title}
//             </h2>
//             <p className="text-gray-600 text-center">
//               <input className="border rounded p-2" />
//               <button className="bg-blue-500 text-white rounded-lg px-4 py-2 ml-2">Delete</button>
//             </p>
//           </div>
//         ))}
//       </div>
//     <div className='dropdown text-center'>
//         <select className=  'border rounded p-2'>
//           <option value=''>Select a section</option>
//           {sections.map((section) => (
//             <option key={section.id} value={section.id}>
//               {section.title}
//             </option>
//           ))}
//         </select>
//         <button className='bg-blue-500 text-white rounded-lg px-4 py-2 ml-2'>
//           Add
//         </button>
//     </div>
//     </div>
//   );
// };

// export default SimpleSections;
