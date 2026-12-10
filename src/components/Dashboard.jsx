import React, { useState, useEffect } from 'react';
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
  Award,
  AlertTriangle
} from 'lucide-react';
import './Dashboard.css';
import DatePickerPopup from './DatePickerPopup';
import { api } from '../api';

const STAGES = ['New', 'Contacted', 'Qualified', 'Won'];
const PRIORITIES = ['Hot', 'Warm', 'Cold'];

export default function Dashboard({ user, onLogout }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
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

  // Page load hote hi MongoDB se user ki leads fetch karein
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const data = await api.getLeads();
        setLeads(data);
      } catch (err) {
        console.error('Leads load error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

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

  // Duplicate Lead Detector (Last 10 digits comparison)
  const cleanInputDigits = newLead.phone.replace(/\D/g, '').slice(-10);
  const duplicateLead =
    cleanInputDigits.length === 10
      ? leads.find((l) => l.phone.replace(/\D/g, '').slice(-10) === cleanInputDigits)
      : null;

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (id, newStatus) => {
    setLeads(
      leads.map((lead) =>
        lead.id === id ? { ...lead, status: newStatus, lastContact: 'Abhi' } : lead
      )
    );
    try {
      await api.updateLead(id, { status: newStatus });
    } catch (err) {
      console.error(err);
    }
  };

  const handleLeadPriorityChange = async (id, newPriority) => {
    setLeads(
      leads.map((lead) =>
        lead.id === id ? { ...lead, priority: newPriority } : lead
      )
    );
    try {
      await api.updateLead(id, { priority: newPriority });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLead = async (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));
    if (selectedLead?.id === id) setSelectedLead(null);
    try {
      await api.deleteLead(id);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddLead = async (e) => {
    e.preventDefault();
    const payload = {
      name: newLead.name,
      company: newLead.company || 'Individual',
      phone: newLead.phone.replace(/\D/g, ''),
      dealValue: Number(newLead.dealValue) || 0,
      priority: newLead.priority,
      followUpDate: newLead.followUpDate
    };

    try {
      const savedLead = await api.createLead(payload);
      setLeads([savedLead, ...leads]);
      setNewLead({ name: '', company: '', phone: '', dealValue: '', priority: 'Warm', followUpDate: '' });
      setIsModalOpen(false);
    } catch (err) {
      alert('Lead save karne mein error aaya. Check karein ki backend chal raha hai.');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim() || !selectedLead) return;

    try {
      const savedNote = await api.addNote(selectedLead.id, noteText);
      const updatedLeads = leads.map((lead) =>
        lead.id === selectedLead.id
          ? { ...lead, notes: [savedNote, ...lead.notes], lastContact: `Note (${savedNote.time})` }
          : lead
      );
      setLeads(updatedLeads);
      setSelectedLead({ ...selectedLead, notes: [savedNote, ...selectedLead.notes] });
      setNoteText('');
    } catch (err) {
      alert('Note save nahi ho paya.');
    }
  };

  const handleDateChange = async (newDate) => {
    const updatedLeads = leads.map((lead) =>
      lead.id === selectedLead.id ? { ...lead, followUpDate: newDate } : lead
    );
    setLeads(updatedLeads);
    setSelectedLead({ ...selectedLead, followUpDate: newDate });
    try {
      await api.updateLead(selectedLead.id, { followUpDate: newDate });
    } catch (err) {
      console.error(err);
    }
  };

  const handlePriorityChange = async (newPriority) => {
    const updatedLeads = leads.map((lead) =>
      lead.id === selectedLead.id ? { ...lead, priority: newPriority } : lead
    );
    setLeads(updatedLeads);
    setSelectedLead({ ...selectedLead, priority: newPriority });
    try {
      await api.updateLead(selectedLead.id, { priority: newPriority });
    } catch (err) {
      console.error(err);
    }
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
            <div className="logo-icon" style={{ background: '#ea580c' }}>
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
            <div className="kpi-icon" style={{ background: 'rgba(249, 115, 22, 0.15)', color: '#fb923c' }}>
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
                {loading ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>
                      Database se leads load ho rahi hain...
                    </td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>
                      Abhi koi lead nahi hai. Upar "Add Lead" par click karke pehli lead jodein!
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td style={{ cursor: 'pointer' }} onClick={() => setSelectedLead(lead)}>
                        <div className="lead-name" style={{ color: '#fb923c' }}>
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
                  ))
                )}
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

      {/* RIGHT SIDE DRAWER */}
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

      {/* Add Lead Modal */}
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
                  style={{
                    paddingLeft: '1rem',
                    borderColor: duplicateLead ? '#f59e0b' : undefined
                  }}
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                />

                {duplicateLead && (
                  <div className="duplicate-warning-box">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <AlertTriangle size={15} color="#fbbf24" style={{ flexShrink: 0 }} />
                      <span>
                        Yeh number pehle se <strong>{duplicateLead.name}</strong> ({duplicateLead.status}) ke naam se saved hai.
                      </span>
                    </div>
                    <button
                      type="button"
                      className="duplicate-view-btn"
                      onClick={() => {
                        setIsModalOpen(false);
                        setNewLead({ name: '', company: '', phone: '', dealValue: '', priority: 'Warm', followUpDate: '' });
                        setSelectedLead(duplicateLead);
                      }}
                    >
                      Open Lead
                    </button>
                  </div>
                )}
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