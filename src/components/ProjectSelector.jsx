// import { useEffect, useState } from "react";
// import { getProjects, createProject } from "../api/projectApi";

// export default function ProjectSelector({ onSelect }) {
//   const [projects, setProjects] = useState([]);
//   const [name, setName] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const load = async () => {
//     const data = await getProjects();
//     setProjects(data);
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const submit = async (e) => {
//     e.preventDefault();

//     if (!name || !startDate || !endDate) {
//       alert("All fields required");
//       return;
//     }

//     await createProject({
//       name,
//       startDate,
//       endDate,
//     });

//     setName("");
//     setStartDate("");
//     setEndDate("");
//     load();
//   };

//   return (
//     <div>
//       <h3>Projects</h3>

//       <ul>
//         {projects.map((p) => (
//           <li key={p.id}>
//             <button onClick={() => onSelect(p)}>{p.name}</button>
//           </li>
//         ))}
//       </ul>

//       <form onSubmit={submit}>
//         <input
//           placeholder="New project"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           type="date"
//           value={startDate}
//           onChange={(e) => setStartDate(e.target.value)}
//         />

//         <input
//           type="date"
//           value={endDate}
//           onChange={(e) => setEndDate(e.target.value)}
//         />

//         <button>Add</button>
//       </form>
//     </div>
//   );
// }
