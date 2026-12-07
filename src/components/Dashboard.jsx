// import React, { useState } from 'react';
// import {
//   Sparkles,
//   LayoutDashboard,
//   Users,
//   IndianRupee,
//   TrendingUp,
//   Plus,
//   Search,
//   MessageCircle,
//   Trash2,
//   LogOut,
//   X,
//   CheckCircle2,
//   List,
//   Columns,
//   Download,
//   Calendar,
//   StickyNote,
//   Bell,
//   Award
// } from 'lucide-react';
// import './dashboard.css';
// import DatePickerPopup from './DatePickerPopup';

// const INITIAL_LEADS = [
//   {
//     id: 1,
//     name: 'Aarav Patel',
//     company: 'Patel Textiles',
//     phone: '919876543210',
//     dealValue: 45000,
//     status: 'Qualified',
//     priority: 'Hot',
//     followUpDate: '2026-12-04',
//     lastContact: 'Aaj, 11:30 AM',
//     notes: [{ text: 'Quotation bhej diya hai, aaj final call karenge.', time: 'Aaj, 11:30 AM' }]
//   },
//   {
//     id: 2,
//     name: 'Priya Verma',
//     company: 'Verma Interiors',
//     phone: '919811223344',
//     dealValue: 120000,
//     status: 'Won',
//     priority: 'Hot',
//     followUpDate: '',
//     lastContact: 'Kal',
//     notes: [{ text: '50% advance payment UPI se mil gayi.', time: 'Kal' }]
//   },
//   {
//     id: 3,
//     name: 'Rohan Deshmukh',
//     company: 'Skyline Realty',
//     phone: '919900112233',
//     dealValue: 85000,
//     status: 'New',
//     priority: 'Warm',
//     followUpDate: '2026-12-04',
//     lastContact: '2 ghante pehle',
//     notes: []
//   },
//   {
//     id: 4,
//     name: 'Sneha Nair',
//     company: 'Glow Studio',
//     phone: '919123456789',
//     dealValue: 30000,
//     status: 'Contacted',
//     priority: 'Cold',
//     followUpDate: '2026-12-07',
//     lastContact: '3 din pehle',
//     notes: []
//   }
// ];

// const STAGES = ['New', 'Contacted', 'Qualified', 'Won'];
// const PRIORITIES = ['Hot', 'Warm', 'Cold'];

// export default function Dashboard({ user, onLogout }) {
//   const [leads, setLeads] = useState(INITIAL_LEADS);
//   const [search, setSearch] = useState('');
//   const [statusFilter, setStatusFilter] = useState('All');
//   const [viewMode, setViewMode] = useState('table');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedLead, setSelectedLead] = useState(null);
//   const [noteText, setNoteText] = useState('');
//   const [newLead, setNewLead] = useState({
//     name: '',
//     company: '',
//     phone: '',
//     dealValue: '',
//     priority: 'Warm',
//     followUpDate: ''
//   });

//   // KPIs + Win Rate %
//   const totalLeads = leads.length;
//   const wonLeads = leads.filter((l) => l.status === 'Won').length;
//   const winRate = totalLeads > 0 ? Math.round((wonLeads / totalLeads) * 100) : 0;
//   const pipelineValue = leads.reduce((sum, l) => sum + Number(l.dealValue), 0);
//   const wonRevenue = leads
//     .filter((l) => l.status === 'Won')
//     .reduce((sum, l) => sum + Number(l.dealValue), 0);

//   // Today / Overdue Follow-ups Check
//   const todayISO = new Date().toISOString().split('T')[0];
//   const dueTodayLeads = leads.filter(
//     (l) => l.followUpDate && l.followUpDate <= todayISO && l.status !== 'Won'
//   );

//   const filteredLeads = leads.filter((lead) => {
//     const matchesSearch =
//       lead.name.toLowerCase().includes(search.toLowerCase()) ||
//       lead.company.toLowerCase().includes(search.toLowerCase());
//     const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
//     return matchesSearch && matchesStatus;
//   });

//   // Status Change
//   const handleStatusChange = (id, newStatus) => {
//     setLeads(
//       leads.map((lead) =>
//         lead.id === id ? { ...lead, status: newStatus, lastContact: 'Abhi' } : lead
//       )
//     );
//   };

//   // Delete Lead
//   const handleDeleteLead = (id) => {
//     setLeads(leads.filter((lead) => lead.id !== id));
//     if (selectedLead?.id === id) setSelectedLead(null);
//   };

//   // Add New Lead
//   const handleAddLead = (e) => {
//     e.preventDefault();
//     const leadEntry = {
//       id: Date.now(),
//       name: newLead.name,
//       company: newLead.company || 'Individual',
//       phone: newLead.phone.replace(/\D/g, ''),
//       dealValue: Number(newLead.dealValue) || 0,
//       status: 'New',
//       priority: newLead.priority,
//       followUpDate: newLead.followUpDate,
//       lastContact: 'Abhi',
//       notes: []
//     };
//     setLeads([leadEntry, ...leads]);
//     setNewLead({ name: '', company: '', phone: '', dealValue: '', priority: 'Warm', followUpDate: '' });
//     setIsModalOpen(false);
//   };

//   // Add Note in Drawer
//   const handleAddNote = (e) => {
//     e.preventDefault();
//     if (!noteText.trim() || !selectedLead) return;

//     const newNoteObj = { text: noteText, time: 'Abhi' };
//     const updatedLeads = leads.map((lead) =>
//       lead.id === selectedLead.id
//         ? { ...lead, notes: [newNoteObj, ...lead.notes], lastContact: 'Note added (Abhi)' }
//         : lead
//     );
//     setLeads(updatedLeads);
//     setSelectedLead({ ...selectedLead, notes: [newNoteObj, ...selectedLead.notes] });
//     setNoteText('');
//   };

//   // Update Follow-up Date in Drawer
//   const handleDateChange = (newDate) => {
//     const updatedLeads = leads.map((lead) =>
//       lead.id === selectedLead.id ? { ...lead, followUpDate: newDate } : lead
//     );
//     setLeads(updatedLeads);
//     setSelectedLead({ ...selectedLead, followUpDate: newDate });
//   };

//   // Update Priority in Drawer
//   const handlePriorityChange = (newPriority) => {
//     const updatedLeads = leads.map((lead) =>
//       lead.id === selectedLead.id ? { ...lead, priority: newPriority } : lead
//     );
//     setLeads(updatedLeads);
//     setSelectedLead({ ...selectedLead, priority: newPriority });
//   };

//   // Export CSV
//   const handleExportCSV = () => {
//     const headers = ['Name,Company,Phone,Deal Value,Status,Priority,Follow Up Date'];
//     const rows = leads.map(
//       (l) =>
//         `"${l.name}","${l.company}","${l.phone}",${l.dealValue},"${l.status}","${l.priority}","${l.followUpDate || ''}"`
//     );
//     const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
//     const link = document.createElement('a');
//     link.setAttribute('href', encodeURI(csvContent));
//     link.setAttribute('download', 'NexusCRM_Leads.csv');
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <div className="crm-layout">
//       {/* Left Sidebar */}
//       <aside className="crm-sidebar">
//         <div>
//           <div className="sidebar-brand">
//             <div className="logo-icon" style={{ background: '#4f46e5' }}>
//               <Sparkles size={18} color="#fff" />
//             </div>
//             <span>NexusCRM</span>
//           </div>

//           <nav className="sidebar-nav">
//             <button
//               className={`nav-item ${statusFilter === 'All' ? 'active' : ''}`}
//               onClick={() => setStatusFilter('All')}
//             >
//               <LayoutDashboard size={18} /> Dashboard
//             </button>
//             <button className="nav-item" onClick={() => setStatusFilter('All')}>
//               <Users size={18} /> All Leads ({totalLeads})
//             </button>
//             <button
//               className={`nav-item ${statusFilter === 'Won' ? 'active' : ''}`}
//               onClick={() => setStatusFilter('Won')}
//             >
//               <CheckCircle2 size={18} /> Closed Won ({wonLeads})
//             </button>
//           </nav>
//         </div>

//         <div className="sidebar-user">
//           <div className="user-card">
//             <h4>{user.name}</h4>
//             <p>{user.email}</p>
//           </div>
//           <button onClick={onLogout} className="logout-btn">
//             <LogOut size={16} /> Sign Out
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="crm-main">
//         {/* Top Header */}
//         <div className="crm-topbar">
//           <div>
//             <h1>Namaste, {user.name}</h1>
//             <p>Aapke sales pipeline aur customer leads ka live overview</p>
//           </div>

//           <div className="topbar-actions">
//             <div className="view-toggle">
//               <button
//                 className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
//                 onClick={() => setViewMode('table')}
//               >
//                 <List size={15} /> List
//               </button>
//               <button
//                 className={`view-btn ${viewMode === 'kanban' ? 'active' : ''}`}
//                 onClick={() => setViewMode('kanban')}
//               >
//                 <Columns size={15} /> Board
//               </button>
//             </div>

//             <button onClick={handleExportCSV} className="export-btn" title="Download Excel/CSV">
//               <Download size={16} /> Export
//             </button>

//             <button onClick={() => setIsModalOpen(true)} className="add-lead-btn">
//               <Plus size={18} /> Add Lead
//             </button>
//           </div>
//         </div>

//         {/* 4 KPI Cards (Including Win Rate %) */}
//         <div className="kpi-grid">
//           <div className="kpi-card">
//             <div className="kpi-info">
//               <span>Total Leads</span>
//               <h3>{totalLeads}</h3>
//             </div>
//             <div className="kpi-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
//               <Users size={20} />
//             </div>
//           </div>

//           <div className="kpi-card">
//             <div className="kpi-info">
//               <span>Pipeline Value</span>
//               <h3>₹{pipelineValue.toLocaleString('en-IN')}</h3>
//             </div>
//             <div className="kpi-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
//               <TrendingUp size={20} />
//             </div>
//           </div>

//           <div className="kpi-card">
//             <div className="kpi-info">
//               <span>Revenue Won</span>
//               <h3>₹{wonRevenue.toLocaleString('en-IN')}</h3>
//             </div>
//             <div className="kpi-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
//               <IndianRupee size={20} />
//             </div>
//           </div>

//           <div className="kpi-card">
//             <div className="kpi-info">
//               <span>Win Rate</span>
//               <h3>{winRate}%</h3>
//             </div>
//             <div className="kpi-icon" style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
//               <Award size={20} />
//             </div>
//           </div>
//         </div>

//         {/* NEW: Today's Follow-up Alert Strip */}
//         {dueTodayLeads.length > 0 && (
//           <div className="followup-alert-bar">
//             <div className="alert-left">
//               <Bell size={16} color="#fbbf24" />
//               <span>Aaj ke pending follow-ups ({dueTodayLeads.length}):</span>
//             </div>
//             <div className="alert-chips">
//               {dueTodayLeads.map((lead) => (
//                 <button
//                   key={lead.id}
//                   type="button"
//                   onClick={() => setSelectedLead(lead)}
//                   className="alert-lead-chip"
//                 >
//                   {lead.name} →
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Search & Filter Toolbar */}
//         <div className="toolbar-card">
//           <div className="search-box">
//             <Search size={16} style={{ position: 'absolute', left: '12px', top: '11px', color: '#6b7280' }} />
//             <input
//               type="text"
//               placeholder="Client ka naam ya company search karein..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>

//           {viewMode === 'table' && (
//             <div className="filter-pills">
//               {['All', ...STAGES].map((status) => (
//                 <button
//                   key={status}
//                   onClick={() => setStatusFilter(status)}
//                   className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
//                 >
//                   {status}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* VIEW 1: TABLE VIEW */}
//         {viewMode === 'table' ? (
//           <div className="table-container">
//             <table className="crm-table">
//               <thead>
//                 <tr>
//                   <th>Client / Company</th>
//                   <th>Deal Value</th>
//                   <th>Stage</th>
//                   <th>Follow-up</th>
//                   <th>Quick Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredLeads.map((lead) => (
//                   <tr key={lead.id}>
//                     <td style={{ cursor: 'pointer' }} onClick={() => setSelectedLead(lead)}>
//                       <div className="lead-name" style={{ color: '#818cf8' }}>
//                         {lead.name}
//                         <span className={`priority-badge priority-${lead.priority || 'Warm'}`}>
//                           {lead.priority || 'Warm'}
//                         </span>
//                       </div>
//                       <div className="lead-sub">{lead.company}</div>
//                     </td>
//                     <td style={{ fontWeight: 600 }}>₹{lead.dealValue.toLocaleString('en-IN')}</td>
//                     <td>
//                       <select
//                         value={lead.status}
//                         onChange={(e) => handleStatusChange(lead.id, e.target.value)}
//                         className={`status-select status-${lead.status}`}
//                       >
//                         {STAGES.map((st) => (
//                           <option key={st} value={st}>
//                             {st}
//                           </option>
//                         ))}
//                       </select>
//                     </td>
//                     <td style={{ color: '#9ca3af', fontSize: '0.8rem' }}>
//                       {lead.followUpDate || 'Not set'}
//                     </td>
//                     <td>
//                       <div className="action-group">
//                         <button
//                           onClick={() => setSelectedLead(lead)}
//                           className="icon-action-btn"
//                           title="Notes & Follow-up"
//                         >
//                           <StickyNote size={14} /> Notes ({lead.notes.length})
//                         </button>
//                         <a
//                           href={`https://wa.me/${lead.phone}?text=${encodeURIComponent(
//                             `Namaste ${lead.name}, NexusCRM se follow-up kar rahe hain.`
//                           )}`}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="icon-action-btn whatsapp"
//                         >
//                           <MessageCircle size={14} />
//                         </a>
//                         <button
//                           onClick={() => handleDeleteLead(lead.id)}
//                           className="icon-action-btn delete"
//                           title="Delete Lead"
//                         >
//                           <Trash2 size={14} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : (
//           /* VIEW 2: KANBAN BOARD VIEW */
//           <div className="kanban-grid">
//             {STAGES.map((stage) => {
//               const stageLeads = filteredLeads.filter((l) => l.status === stage);
//               return (
//                 <div key={stage} className="kanban-col">
//                   <div className="kanban-col-header">
//                     <span>{stage}</span>
//                     <span className="kanban-count">{stageLeads.length}</span>
//                   </div>
//                   {stageLeads.map((lead) => (
//                     <div key={lead.id} className="kanban-card" onClick={() => setSelectedLead(lead)}>
//                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
//                         <div>
//                           <div className="lead-name">
//                             {lead.name}
//                             <span className={`priority-badge priority-${lead.priority || 'Warm'}`}>
//                               {lead.priority || 'Warm'}
//                             </span>
//                           </div>
//                           <div className="lead-sub">{lead.company}</div>
//                         </div>

//                         <select
//                           value={lead.status}
//                           onClick={(e) => e.stopPropagation()}
//                           onChange={(e) => handleStatusChange(lead.id, e.target.value)}
//                           className={`status-select status-${lead.status}`}
//                           style={{ padding: '0.25rem 0.45rem', fontSize: '0.72rem' }}
//                         >
//                           {STAGES.map((st) => (
//                             <option key={st} value={st}>
//                               {st}
//                             </option>
//                           ))}
//                         </select>
//                       </div>

//                       <div
//                         style={{
//                           display: 'flex',
//                           justifyContent: 'space-between',
//                           alignItems: 'center',
//                           marginTop: '0.85rem',
//                           paddingTop: '0.65rem',
//                           borderTop: '1px solid #1f2937'
//                         }}
//                       >
//                         <span style={{ color: '#34d399', fontWeight: 600, fontSize: '0.85rem' }}>
//                           ₹{lead.dealValue.toLocaleString('en-IN')}
//                         </span>

//                         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                           <span style={{ color: '#9ca3af', fontSize: '0.72rem' }}>
//                             {lead.notes.length} notes
//                           </span>

//                           <a
//                             href={`https://wa.me/${lead.phone}?text=${encodeURIComponent(
//                               `Namaste ${lead.name}, NexusCRM se follow-up kar rahe hain.`
//                             )}`}
//                             target="_blank"
//                             rel="noreferrer"
//                             onClick={(e) => e.stopPropagation()}
//                             className="icon-action-btn whatsapp"
//                             title="Connect on WhatsApp"
//                             style={{ padding: '0.35rem 0.5rem' }}
//                           >
//                             <MessageCircle size={14} />
//                           </a>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </main>

//       {/* RIGHT SIDE DRAWER: Client Notes, Priority & Follow-up Date */}
//       {selectedLead && (
//         <div className="drawer-overlay" onClick={() => setSelectedLead(null)}>
//           <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
//             <div>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
//                 <div>
//                   <h2 style={{ fontSize: '1.2rem' }}>{selectedLead.name}</h2>
//                   <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{selectedLead.company}</p>
//                 </div>
//                 <button onClick={() => setSelectedLead(null)} className="modal-close" style={{ position: 'static' }}>
//                   <X size={20} />
//                 </button>
//               </div>

//               {/* Priority Selector */}
//               <div className="form-group">
//                 <label className="form-label">Lead Priority</label>
//                 <div style={{ display: 'flex', gap: '8px' }}>
//                   {PRIORITIES.map((p) => (
//                     <button
//                       key={p}
//                       type="button"
//                       onClick={() => handlePriorityChange(p)}
//                       className={`filter-pill ${selectedLead.priority === p ? 'active' : ''}`}
//                       style={{ flex: 1, textAlign: 'center' }}
//                     >
//                       {p}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Follow-up Date Picker */}
//               <div className="form-group">
//                 <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
//                   <Calendar size={14} /> Next Follow-up Date
//                 </label>
//                 <DatePickerPopup
//                   value={selectedLead.followUpDate || ''}
//                   onChange={(newDate) => handleDateChange(newDate)}
//                   direction="down"
//                 />
//               </div>

//               {/* Add Note Form */}
//               <form onSubmit={handleAddNote} style={{ marginTop: '1.25rem', marginBottom: '1.25rem' }}>
//                 <label className="form-label">Add Call / Meeting Note</label>
//                 <textarea
//                   rows="3"
//                   placeholder="Client se kya baat hui yahan likhein..."
//                   className="form-input"
//                   style={{ paddingLeft: '0.85rem', resize: 'none' }}
//                   value={noteText}
//                   onChange={(e) => setNoteText(e.target.value)}
//                 />
//                 <button type="submit" className="submit-btn" style={{ marginTop: '0.5rem' }}>
//                   Save Note
//                 </button>
//               </form>

//               {/* Notes History */}
//               <div>
//                 <h4 style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '0.65rem' }}>
//                   Activity History ({selectedLead.notes.length})
//                 </h4>
//                 {selectedLead.notes.length === 0 ? (
//                   <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>Abhi tak koi note nahi hai.</p>
//                 ) : (
//                   selectedLead.notes.map((n, idx) => (
//                     <div key={idx} className="note-item">
//                       <div>{n.text}</div>
//                       <div className="note-time">{n.time}</div>
//                     </div>
//                   ))
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Add Lead Modal */}
//       {isModalOpen && (
//         <div className="modal-overlay">
//           <div className="modal-box">
//             <button onClick={() => setIsModalOpen(false)} className="modal-close">
//               <X size={20} />
//             </button>
//             <div className="form-header">
//               <h1 style={{ fontSize: '1.25rem' }}>Add New Lead</h1>
//               <p>Naye customer ki details bharein</p>
//             </div>

//             <form onSubmit={handleAddLead}>
//               <div className="form-group">
//                 <label className="form-label">Client Name *</label>
//                 <input
//                   type="text"
//                   required
//                   placeholder="e.g. Vikram Singh"
//                   className="form-input"
//                   style={{ paddingLeft: '1rem' }}
//                   value={newLead.name}
//                   onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label">Company Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Singh Enterprises"
//                   className="form-input"
//                   style={{ paddingLeft: '1rem' }}
//                   value={newLead.company}
//                   onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label">WhatsApp Number *</label>
//                 <input
//                   type="tel"
//                   required
//                   placeholder="919876543210"
//                   className="form-input"
//                   style={{ paddingLeft: '1rem' }}
//                   value={newLead.phone}
//                   onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label">Deal Value (₹) *</label>
//                 <input
//                   type="number"
//                   required
//                   placeholder="50000"
//                   className="form-input"
//                   style={{ paddingLeft: '1rem' }}
//                   value={newLead.dealValue}
//                   onChange={(e) => setNewLead({ ...newLead, dealValue: e.target.value })}
//                 />
//               </div>

//               <div className="form-group">
//                 <label className="form-label">Priority</label>
//                 <select
//                   className="form-input"
//                   style={{ paddingLeft: '1rem' }}
//                   value={newLead.priority}
//                   onChange={(e) => setNewLead({ ...newLead, priority: e.target.value })}
//                 >
//                   {PRIORITIES.map((p) => (
//                     <option key={p} value={p}>
//                       {p}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label className="form-label">Follow-up Date</label>
//                 <DatePickerPopup
//                   value={newLead.followUpDate}
//                   onChange={(newDate) => setNewLead({ ...newLead, followUpDate: newDate })}
//                   direction="up"
//                 />
//               </div>

//               <button type="submit" className="submit-btn">
//                 Save Lead
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useState } from 'react';
import {
  Sparkles,
  LayoutDashboard,
  Users,
  IndianRupee,
  TrendingUp,
  Plus,
  Search,
  MessageCircle,
  Trash2,
  LogOut,
  X,
  CheckCircle2,
  List,
  Columns,
  Download,
  Calendar,
  StickyNote,
  Bell,
  Award
} from 'lucide-react';
import './dashboard.css';
import DatePickerPopup from './DatePickerPopup';

const INITIAL_LEADS = [
  {
    id: 1,
    name: 'Aarav Patel',
    company: 'Patel Textiles',
    phone: '919876543210',
    dealValue: 45000,
    status: 'Qualified',
    priority: 'Hot',
    followUpDate: '2026-12-04',
    lastContact: 'Aaj, 11:30 AM',
    notes: [{ text: 'Quotation bhej diya hai, aaj final call karenge.', time: 'Aaj, 11:30 AM' }]
  },
  {
    id: 2,
    name: 'Priya Verma',
    company: 'Verma Interiors',
    phone: '919811223344',
    dealValue: 120000,
    status: 'Won',
    priority: 'Hot',
    followUpDate: '',
    lastContact: 'Kal',
    notes: [{ text: '50% advance payment UPI se mil gayi.', time: 'Kal' }]
  },
  {
    id: 3,
    name: 'Rohan Deshmukh',
    company: 'Skyline Realty',
    phone: '919900112233',
    dealValue: 85000,
    status: 'New',
    priority: 'Warm',
    followUpDate: '2026-12-04',
    lastContact: '2 ghante pehle',
    notes: []
  },
  {
    id: 4,
    name: 'Sneha Nair',
    company: 'Glow Studio',
    phone: '919123456789',
    dealValue: 30000,
    status: 'Contacted',
    priority: 'Cold',
    followUpDate: '2026-12-07',
    lastContact: '3 din pehle',
    notes: []
  }
];

const STAGES = ['New', 'Contacted', 'Qualified', 'Won'];
const PRIORITIES = ['Hot', 'Warm', 'Cold'];

export default function Dashboard({ user, onLogout }) {
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [newLead, setNewLead] = useState({
    name: '',
    company: '',
    phone: '',
    dealValue: '',
    priority: 'Warm',
    followUpDate: ''
  });

  const totalLeads = leads.length;
  const wonLeads = leads.filter((l) => l.status === 'Won').length;
  const winRate = totalLeads > 0 ? Math.round((wonLeads / totalLeads) * 100) : 0;
  const pipelineValue = leads.reduce((sum, l) => sum + Number(l.dealValue), 0);
  const wonRevenue = leads
    .filter((l) => l.status === 'Won')
    .reduce((sum, l) => sum + Number(l.dealValue), 0);

  const todayISO = new Date().toISOString().split('T')[0];
  const dueTodayLeads = leads.filter(
    (l) => l.followUpDate && l.followUpDate <= todayISO && l.status !== 'Won'
  );

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id, newStatus) => {
    setLeads(
      leads.map((lead) =>
        lead.id === id ? { ...lead, status: newStatus, lastContact: 'Abhi' } : lead
      )
    );
  };

  const handleLeadPriorityChange = (id, newPriority) => {
    setLeads(
      leads.map((lead) =>
        lead.id === id ? { ...lead, priority: newPriority } : lead
      )
    );
  };

  const handleDeleteLead = (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));
    if (selectedLead?.id === id) setSelectedLead(null);
  };

  const handleAddLead = (e) => {
    e.preventDefault();
    const leadEntry = {
      id: Date.now(),
      name: newLead.name,
      company: newLead.company || 'Individual',
      phone: newLead.phone.replace(/\D/g, ''),
      dealValue: Number(newLead.dealValue) || 0,
      status: 'New',
      priority: newLead.priority,
      followUpDate: newLead.followUpDate,
      lastContact: 'Abhi',
      notes: []
    };
    setLeads([leadEntry, ...leads]);
    setNewLead({ name: '', company: '', phone: '', dealValue: '', priority: 'Warm', followUpDate: '' });
    setIsModalOpen(false);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteText.trim() || !selectedLead) return;

    const newNoteObj = { text: noteText, time: 'Abhi' };
    const updatedLeads = leads.map((lead) =>
      lead.id === selectedLead.id
        ? { ...lead, notes: [newNoteObj, ...lead.notes], lastContact: 'Note added (Abhi)' }
        : lead
    );
    setLeads(updatedLeads);
    setSelectedLead({ ...selectedLead, notes: [newNoteObj, ...selectedLead.notes] });
    setNoteText('');
  };

  const handleDateChange = (newDate) => {
    const updatedLeads = leads.map((lead) =>
      lead.id === selectedLead.id ? { ...lead, followUpDate: newDate } : lead
    );
    setLeads(updatedLeads);
    setSelectedLead({ ...selectedLead, followUpDate: newDate });
  };

  const handlePriorityChange = (newPriority) => {
    const updatedLeads = leads.map((lead) =>
      lead.id === selectedLead.id ? { ...lead, priority: newPriority } : lead
    );
    setLeads(updatedLeads);
    setSelectedLead({ ...selectedLead, priority: newPriority });
  };

  const handleExportCSV = () => {
    const headers = ['Name,Company,Phone,Deal Value,Status,Priority,Follow Up Date'];
    const rows = leads.map(
      (l) =>
        `"${l.name}","${l.company}","${l.phone}",${l.dealValue},"${l.status}","${l.priority}","${l.followUpDate || ''}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', 'NexusCRM_Leads.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="crm-layout">
      {/* Left Sidebar */}
      <aside className="crm-sidebar">
        <div>
          <div className="sidebar-brand">
            <div className="logo-icon" style={{ background: '#4f46e5' }}>
              <Sparkles size={18} color="#fff" />
            </div>
            <span>NexusCRM</span>
          </div>

          <nav className="sidebar-nav">
            <button
              className={`nav-item ${statusFilter === 'All' ? 'active' : ''}`}
              onClick={() => setStatusFilter('All')}
            >
              <LayoutDashboard size={18} /> Dashboard
            </button>
            <button className="nav-item" onClick={() => setStatusFilter('All')}>
              <Users size={18} /> All Leads ({totalLeads})
            </button>
            <button
              className={`nav-item ${statusFilter === 'Won' ? 'active' : ''}`}
              onClick={() => setStatusFilter('Won')}
            >
              <CheckCircle2 size={18} /> Closed Won ({wonLeads})
            </button>
          </nav>
        </div>

        <div className="sidebar-user">
          <div className="user-card">
            <h4>{user.name}</h4>
            <p>{user.email}</p>
          </div>
          <button onClick={onLogout} className="logout-btn">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="crm-main">
        {/* Top Header */}
        <div className="crm-topbar">
          <div>
            <h1>Namaste, {user.name}</h1>
            <p>Aapke sales pipeline aur customer leads ka live overview</p>
          </div>

          <div className="topbar-actions">
            <div className="view-toggle">
              <button
                className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => setViewMode('table')}
              >
                <List size={15} /> List
              </button>
              <button
                className={`view-btn ${viewMode === 'kanban' ? 'active' : ''}`}
                onClick={() => setViewMode('kanban')}
              >
                <Columns size={15} /> Board
              </button>
            </div>

            <button onClick={handleExportCSV} className="export-btn" title="Download Excel/CSV">
              <Download size={16} /> Export
            </button>

            <button onClick={() => setIsModalOpen(true)} className="add-lead-btn">
              <Plus size={18} /> Add Lead
            </button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-info">
              <span>Total Leads</span>
              <h3>{totalLeads}</h3>
            </div>
            <div className="kpi-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
              <Users size={20} />
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-info">
              <span>Pipeline Value</span>
              <h3>₹{pipelineValue.toLocaleString('en-IN')}</h3>
            </div>
            <div className="kpi-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-info">
              <span>Revenue Won</span>
              <h3>₹{wonRevenue.toLocaleString('en-IN')}</h3>
            </div>
            <div className="kpi-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
              <IndianRupee size={20} />
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-info">
              <span>Win Rate</span>
              <h3>{winRate}%</h3>
            </div>
            <div className="kpi-icon" style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
              <Award size={20} />
            </div>
          </div>
        </div>

        {/* Today's Follow-up Alert Strip */}
        {dueTodayLeads.length > 0 && (
          <div className="followup-alert-bar">
            <div className="alert-left">
              <Bell size={16} color="#fbbf24" />
              <span>Aaj ke pending follow-ups ({dueTodayLeads.length}):</span>
            </div>
            <div className="alert-chips">
              {dueTodayLeads.map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setSelectedLead(lead)}
                  className="alert-lead-chip"
                >
                  {lead.name} →
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="toolbar-card">
          <div className="search-box">
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '11px', color: '#6b7280' }} />
            <input
              type="text"
              placeholder="Client ka naam ya company search karein..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {viewMode === 'table' && (
            <div className="filter-pills">
              {['All', ...STAGES].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* VIEW 1: TABLE VIEW */}
        {viewMode === 'table' ? (
          <div className="table-container">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Client / Company</th>
                  <th>Deal Value</th>
                  <th>Stage</th>
                  <th>Follow-up</th>
                  <th>Quick Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td style={{ cursor: 'pointer' }} onClick={() => setSelectedLead(lead)}>
                      <div className="lead-name" style={{ color: '#818cf8' }}>
                        {lead.name}
                        <span className={`priority-badge priority-${lead.priority || 'Warm'}`}>
                          {lead.priority || 'Warm'}
                        </span>
                      </div>
                      <div className="lead-sub">{lead.company}</div>
                    </td>
                    <td style={{ fontWeight: 600 }}>₹{lead.dealValue.toLocaleString('en-IN')}</td>
                    <td>
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className={`status-select status-${lead.status}`}
                      >
                        {STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={{ color: '#9ca3af', fontSize: '0.8rem' }}>
                      {lead.followUpDate || 'Not set'}
                    </td>
                    <td>
                      <div className="action-group">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="icon-action-btn"
                          title="Notes & Follow-up"
                        >
                          <StickyNote size={14} /> Notes ({lead.notes.length})
                        </button>
                        <a
                          href={`https://wa.me/${lead.phone}?text=${encodeURIComponent(
                            `Namaste ${lead.name}, NexusCRM se follow-up kar rahe hain.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-action-btn whatsapp"
                        >
                          <MessageCircle size={14} />
                        </a>
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="icon-action-btn delete"
                          title="Delete Lead"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* VIEW 2: KANBAN BOARD VIEW */
          <div className="kanban-grid">
            {STAGES.map((stage) => {
              const stageLeads = filteredLeads.filter((l) => l.status === stage);
              return (
                <div key={stage} className="kanban-col">
                  <div className="kanban-col-header">
                    <span>{stage}</span>
                    <span className="kanban-count">{stageLeads.length}</span>
                  </div>
                  {stageLeads.map((lead) => (
                    <div key={lead.id} className="kanban-card" onClick={() => setSelectedLead(lead)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div>
                          <div className="lead-name">{lead.name}</div>
                          <div className="lead-sub">{lead.company}</div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
                          <select
                            value={lead.status}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            className={`status-select status-${lead.status}`}
                            style={{ padding: '0.25rem 0.45rem', fontSize: '0.72rem', width: '95px' }}
                          >
                            {STAGES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>

                          <select
                            value={lead.priority || 'Warm'}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleLeadPriorityChange(lead.id, e.target.value)}
                            className={`priority-select priority-${lead.priority || 'Warm'}`}
                            style={{ padding: '0.22rem 0.45rem', fontSize: '0.7rem', width: '95px' }}
                          >
                            {PRIORITIES.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: '0.85rem',
                          paddingTop: '0.65rem',
                          borderTop: '1px solid #1f2937'
                        }}
                      >
                        <span style={{ color: '#34d399', fontWeight: 600, fontSize: '0.85rem' }}>
                          ₹{lead.dealValue.toLocaleString('en-IN')}
                        </span>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ color: '#9ca3af', fontSize: '0.72rem' }}>
                            {lead.notes.length} notes
                          </span>

                          <a
                            href={`https://wa.me/${lead.phone}?text=${encodeURIComponent(
                              `Namaste ${lead.name}, NexusCRM se follow-up kar rahe hain.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="icon-action-btn whatsapp"
                            title="Connect on WhatsApp"
                            style={{ padding: '0.35rem 0.5rem' }}
                          >
                            <MessageCircle size={14} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* RIGHT SIDE DRAWER: Calendar neeche khulega (direction="down") */}
      {selectedLead && (
        <div className="drawer-overlay" onClick={() => setSelectedLead(null)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.2rem' }}>{selectedLead.name}</h2>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>{selectedLead.company}</p>
                </div>
                <button onClick={() => setSelectedLead(null)} className="modal-close" style={{ position: 'static' }}>
                  <X size={20} />
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Lead Priority</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {PRIORITIES.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => handlePriorityChange(p)}
                      className={`filter-pill ${selectedLead.priority === p ? 'active' : ''}`}
                      style={{ flex: 1, textAlign: 'center' }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} /> Next Follow-up Date
                </label>
                <DatePickerPopup
                  value={selectedLead.followUpDate || ''}
                  onChange={(newDate) => handleDateChange(newDate)}
                  direction="down"
                />
              </div>

              <form onSubmit={handleAddNote} style={{ marginTop: '1.25rem', marginBottom: '1.25rem' }}>
                <label className="form-label">Add Call / Meeting Note</label>
                <textarea
                  rows="3"
                  placeholder="Client se kya baat hui yahan likhein..."
                  className="form-input"
                  style={{ paddingLeft: '0.85rem', resize: 'none' }}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
                <button type="submit" className="submit-btn" style={{ marginTop: '0.5rem' }}>
                  Save Note
                </button>
              </form>

              <div>
                <h4 style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '0.65rem' }}>
                  Activity History ({selectedLead.notes.length})
                </h4>
                {selectedLead.notes.length === 0 ? (
                  <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>Abhi tak koi note nahi hai.</p>
                ) : (
                  selectedLead.notes.map((n, idx) => (
                    <div key={idx} className="note-item">
                      <div>{n.text}</div>
                      <div className="note-time">{n.time}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Lead Modal: Calendar upar khulega (direction="up") */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button onClick={() => setIsModalOpen(false)} className="modal-close">
              <X size={20} />
            </button>
            <div className="form-header">
              <h1 style={{ fontSize: '1.25rem' }}>Add New Lead</h1>
              <p>Naye customer ki details bharein</p>
            </div>

            <form onSubmit={handleAddLead}>
              <div className="form-group">
                <label className="form-label">Client Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Singh"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input
                  type="text"
                  placeholder="e.g. Singh Enterprises"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={newLead.company}
                  onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">WhatsApp Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="919876543210"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Deal Value (₹) *</label>
                <input
                  type="number"
                  required
                  placeholder="50000"
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={newLead.dealValue}
                  onChange={(e) => setNewLead({ ...newLead, dealValue: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={newLead.priority}
                  onChange={(e) => setNewLead({ ...newLead, priority: e.target.value })}
                >
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Follow-up Date</label>
                <DatePickerPopup
                  value={newLead.followUpDate}
                  onChange={(newDate) => setNewLead({ ...newLead, followUpDate: newDate })}
                  direction="up"
                />
              </div>

              <button type="submit" className="submit-btn">
                Save Lead
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}