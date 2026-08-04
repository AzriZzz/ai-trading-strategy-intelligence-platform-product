import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  LayoutDashboard, 
  FileText, 
  Zap, 
  Search, 
  Plus, 
  Youtube, 
  FileUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ExternalLink,
  Target,
  Shield,
  Activity,
  Code,
  Layers,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Info,
  MapPin,
  MoreVertical,
  Settings,
  Bell,
  Menu,
  Download
} from 'lucide-react';

// --- Components ---

const Button = ({ variant = 'secondary', children, className = '', ...props }) => (
  <button className={`btn btn-${variant} ${className}`} {...props}>
    {children}
  </button>
);

const Badge = ({ variant = 'neutral', children }) => (
  <span className={`badge badge-${variant}`}>{children}</span>
);

const Card = ({ children, className = '' }) => (
  <div className={`card ${className}`}>{children}</div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <div className={`sidebar-item ${active ? 'active' : ''}`} onClick={onClick}>
    <Icon size={18} />
    <span>{label}</span>
  </div>
);

// --- Layouts ---

const Sidebar = ({ activeTab, setActiveTab }) => (
  <aside className="w-64 border-r bg-canvas h-full flex flex-col">
    <div className="p-6">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
        <span className="text-lg font-bold tracking-tight">Stratagem AI</span>
      </div>
      
      <nav className="flex flex-col gap-1">
        <SidebarItem 
          icon={LayoutDashboard} 
          label="Dashboard" 
          active={activeTab === 'dashboard'} 
          onClick={() => setActiveTab('dashboard')} 
        />
        <SidebarItem 
          icon={FileText} 
          label="Strategies" 
          active={activeTab === 'strategies'} 
          onClick={() => setActiveTab('strategies')} 
        />
        <SidebarItem 
          icon={Zap} 
          label="Knowledge Base" 
          active={activeTab === 'kb'} 
          onClick={() => setActiveTab('kb')} 
        />
      </nav>
    </div>
    
    <div className="mt-auto p-4 border-t">
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-100 cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-neutral-200" />
        <div className="flex flex-col">
          <span className="text-sm font-medium">Alex Trader</span>
          <span className="text-xs text-muted">Pro Plan</span>
        </div>
      </div>
    </div>
  </aside>
);

const Topbar = ({ title, actions }) => (
  <header className="h-14 border-b bg-surface flex items-center justify-between px-6 shrink-0">
    <h1 className="text-sm font-semibold">{title}</h1>
    <div className="flex items-center gap-3">
      {actions}
      <div className="w-px h-4 bg-neutral-200 mx-1" />
      <Button variant="ghost" className="p-0 h-8 w-8">
        <Bell size={18} />
      </Button>
      <Button variant="ghost" className="p-0 h-8 w-8">
        <Settings size={18} />
      </Button>
    </div>
  </header>
);

// --- Pages ---

const Dashboard = ({ projects, onCreateProject, onSelectProject }) => (
  <div className="p-8 animate-in">
    <div className="flex justify-between items-start mb-8">
      <div>
        <h2 className="text-2xl font-bold mb-1">Welcome back, Alex</h2>
        <p className="text-muted">Transforming content into trading intelligence.</p>
      </div>
      <Button variant="primary" onClick={onCreateProject}>
        <Plus size={18} />
        New Project
      </Button>
    </div>

    <div className="grid grid-cols-3 gap-6 mb-10">
      <Card className="flex flex-col gap-2">
        <div className="text-muted text-xs font-semibold uppercase tracking-wider">Total Strategies</div>
        <div className="text-3xl font-bold">{projects.length}</div>
        <div className="text-xs text-green-600 flex items-center gap-1 font-medium">
          <TrendingUp size={12} /> +2 this week
        </div>
      </Card>
      <Card className="flex flex-col gap-2">
        <div className="text-muted text-xs font-semibold uppercase tracking-wider">Blueprints Ready</div>
        <div className="text-3xl font-bold">{projects.filter(p => p.status === 'completed').length}</div>
        <div className="text-xs text-neutral-500 font-medium">Synced with Knowledge Base</div>
      </Card>
      <Card className="flex flex-col gap-2">
        <div className="text-muted text-xs font-semibold uppercase tracking-wider">Implementation Assets</div>
        <div className="text-3xl font-bold">12</div>
        <div className="text-xs text-neutral-500 font-medium">MT5, PineScript, EA</div>
      </Card>
    </div>

    <h3 className="text-sm font-semibold mb-4">Recent Projects</h3>
    <div className="bg-surface border rounded-lg overflow-hidden">
      <table className="table">
        <thead>
          <tr>
            <th>Strategy Name</th>
            <th>Source</th>
            <th>Status</th>
            <th>Created</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {projects.map(project => (
            <tr key={project.id} className="cursor-pointer" onClick={() => onSelectProject(project)}>
              <td>
                <div className="font-medium">{project.name}</div>
              </td>
              <td>
                <div className="flex items-center gap-2 text-muted">
                  {project.source_url?.includes('youtube') ? <Youtube size={14} /> : <FileText size={14} />}
                  <span className="text-xs truncate max-w-[200px]">{project.source_url || 'File Upload'}</span>
                </div>
              </td>
              <td>
                <Badge variant={project.status === 'completed' ? 'success' : 'warning'}>
                  {project.status === 'completed' ? 'Analyzed' : 'Processing'}
                </Badge>
              </td>
              <td className="text-muted text-sm">
                {new Date(project.created_at).toLocaleDateString()}
              </td>
              <td className="text-right">
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreVertical size={16} />
                </Button>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr>
              <td colSpan="5" className="py-20 text-center">
                <div className="flex flex-col items-center gap-2 text-muted">
                  <Search size={32} strokeWidth={1} />
                  <p>No projects yet. Start by importing a strategy.</p>
                  <Button variant="secondary" className="mt-4" onClick={onCreateProject}>Create First Project</Button>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

const ProjectDetail = ({ project, onBack }) => {
  const [activeTab, setActiveTab] = useState('intelligence');
  const blueprint = project.blueprint ? JSON.parse(project.blueprint) : null;
  const transcript = project.transcript ? JSON.parse(project.transcript) : [];

  if (project.status === 'processing') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-20 text-center">
        <div className="w-16 h-16 border-4 border-brand-100 border-t-brand-600 rounded-full animate-spin mb-6" />
        <h2 className="text-xl font-bold mb-2">Analyzing Strategy</h2>
        <p className="text-muted max-w-sm">
          Our AI agents are cleaning the transcript, extracting rules, and mapping evidence. This usually takes a minute.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <header className="px-8 pt-8 pb-4 border-b bg-surface flex justify-between items-end shrink-0">
        <div>
          <div className="flex items-center gap-2 text-muted text-xs font-medium mb-2 cursor-pointer hover:text-brand-600 transition-colors" onClick={onBack}>
            <ChevronRight size={14} className="rotate-180" />
            Back to Projects
          </div>
          <h2 className="text-2xl font-bold mb-1">{project.name}</h2>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-muted">
              <Youtube size={14} />
              <span>YouTube Source</span>
            </div>
            <div className="flex items-center gap-1.5 text-green-600 font-medium">
              <CheckCircle2 size={14} />
              <span>Evidence Verified</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mb-1">
          <Button variant="secondary">
            <Download size={16} />
            Export
          </Button>
          <Button variant="primary">
            <Code size={16} />
            Generate Code
          </Button>
        </div>
      </header>
      
      <div className="flex border-b bg-surface px-8 shrink-0">
        {['Intelligence', 'Blueprint', 'Transcript', 'Ambiguities'].map(tab => (
          <div 
            key={tab} 
            className={`py-3 px-4 text-sm font-medium cursor-pointer transition-colors border-b-2 ${activeTab === tab.toLowerCase() ? 'border-brand-600 text-brand-600' : 'border-transparent text-muted hover:text-neutral-900'}`}
            onClick={() => setActiveTab(tab.toLowerCase())}
          >
            {tab}
          </div>
        ))}
      </div>

      <main className="flex-1 overflow-y-auto bg-canvas p-8">
        {activeTab === 'intelligence' && blueprint && (
          <div className="max-w-5xl mx-auto grid grid-cols-3 gap-8 animate-in">
            <div className="col-span-2 flex flex-col gap-6">
              <Card>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <Activity size={18} className="text-brand-600" />
                  Strategy Intelligence Report
                </h3>
                <div className="p-6 bg-neutral-50 rounded-lg border border-dashed mb-6">
                  <p className="text-sm leading-relaxed italic text-neutral-700">
                    "{blueprint.overview.summary}"
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-bold text-muted uppercase mb-3">Key Strengths</h4>
                    <ul className="flex flex-col gap-2">
                      {blueprint.intelligence.strengths.map((s, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-neutral-800">
                          <CheckCircle2 size={14} className="text-green-500" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted uppercase mb-3">Weaknesses</h4>
                    <ul className="flex flex-col gap-2">
                      {blueprint.intelligence.weaknesses.map((w, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-neutral-800">
                          <AlertCircle size={14} className="text-amber-500" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <Target size={18} className="text-brand-600" />
                  Implementation Readiness
                </h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-4xl font-bold text-brand-600">{blueprint.intelligence.score}%</div>
                  <div>
                    <div className="text-sm font-semibold">{blueprint.intelligence.readiness}</div>
                    <div className="text-xs text-muted">Objectivity Score: {blueprint.overview.objectivity * 100}%</div>
                  </div>
                </div>
                <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-600 rounded-full" style={{ width: `${blueprint.intelligence.score}%` }} />
                </div>
              </Card>
            </div>

            <div className="flex flex-col gap-6">
              <Card>
                <h3 className="text-xs font-bold text-muted uppercase mb-4">Metadata</h3>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="text-xs text-muted mb-1">Strategy Type</div>
                    <div className="text-sm font-semibold">{blueprint.overview.type}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Market Context</div>
                    <div className="text-sm font-semibold">Trending Markets</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted mb-1">Complexity</div>
                    <Badge variant="neutral">{blueprint.overview.complexity}</Badge>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-xs font-bold text-muted uppercase mb-4">Indicators Used</h3>
                <div className="flex flex-col gap-3">
                  {blueprint.indicators.map((ind, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 border rounded-md">
                      <div className="w-2 h-8 rounded-full" style={{ backgroundColor: ind.color.toLowerCase() }} />
                      <div>
                        <div className="text-sm font-bold">{ind.name} {ind.period}</div>
                        <div className="text-xs text-muted">{ind.purpose}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'blueprint' && blueprint && (
          <div className="max-w-4xl mx-auto animate-in">
             <Card className="p-0 overflow-hidden">
                <div className="p-8 border-b bg-neutral-50">
                  <h3 className="text-lg font-bold">Standardized Strategy Blueprint v1.0</h3>
                  <p className="text-sm text-muted">Generated exclusively from source evidence. No assumptions made.</p>
                </div>
                <div className="p-8">
                  <div className="blueprint-section">
                    <div className="blueprint-title"><ArrowRight size={14} className="text-brand-600" /> 01 Entry Rules</div>
                    <div className="flex flex-col gap-3 ml-6">
                      {blueprint.rules.entry.map((rule, i) => (
                        <div key={i} className="p-4 border rounded-lg bg-surface flex justify-between items-start">
                          <div>
                            <div className="text-sm font-medium">{rule.rule}</div>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="neutral">{rule.confidence} Confidence</Badge>
                              <div className="text-xs text-muted flex items-center gap-1">
                                <MapPin size={10} />
                                {rule.evidence}
                              </div>
                            </div>
                          </div>
                          <Button variant="ghost" className="h-6 w-6 p-0"><ExternalLink size={14} /></Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="blueprint-section">
                    <div className="blueprint-title"><ArrowRight size={14} className="text-brand-600" /> 02 Exit & Risk Management</div>
                    <div className="flex flex-col gap-3 ml-6">
                      <div className="p-4 border rounded-lg bg-surface">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs text-muted uppercase font-bold mb-1">Stop Loss</div>
                            <div className="text-sm font-medium">{blueprint.rules.risk.stop_loss}</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted uppercase font-bold mb-1">Take Profit</div>
                            <div className="text-sm font-medium">{blueprint.rules.risk.take_profit}</div>
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t flex items-center gap-2 text-xs text-muted">
                           <Info size={12} />
                           Reference: {blueprint.rules.risk.evidence}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
             </Card>
          </div>
        )}

        {activeTab === 'transcript' && (
          <div className="max-w-3xl mx-auto animate-in">
            <Card>
              <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
                <FileText size={18} className="text-brand-600" />
                Cleaned Transcript
              </h3>
              <div className="flex flex-col">
                {transcript.map((line, i) => (
                  <div key={i} className="transcript-line hover:bg-neutral-50 transition-colors">
                    <span className="timestamp">{line.time}</span>
                    <p className="text-sm text-neutral-800 leading-relaxed">{line.text}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'ambiguities' && blueprint && (
          <div className="max-w-4xl mx-auto animate-in">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800">
                <AlertTriangle size={20} />
                <div>
                  <div className="text-sm font-bold">Incomplete Strategy Warning</div>
                  <div className="text-xs">The platform detected critical missing parameters required for automation.</div>
                </div>
              </div>

              {blueprint.ambiguities.map((a, i) => (
                <Card key={i} className="border-l-4 border-l-amber-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="warning">{a.type}</Badge>
                        <span className="text-xs text-muted">Impact: {a.impact}</span>
                      </div>
                      <h4 className="text-sm font-bold mb-1">{a.description}</h4>
                      <p className="text-xs text-muted">This rule was mentioned but lacks quantitative parameters in the source content.</p>
                    </div>
                    <Button variant="secondary" size="sm">
                      Clarify Rule
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const CreateProjectModal = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">New Project</h3>
          <Button variant="ghost" className="p-0 h-8 w-8" onClick={onClose}>
            <MoreVertical size={18} className="rotate-45" />
          </Button>
        </div>
        
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Project Name</label>
            <input 
              className="input" 
              placeholder="e.g., SMC Gold Strategy" 
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Source URL (YouTube / URL)</label>
            <div className="relative">
              <Youtube size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                className="input pl-10" 
                placeholder="https://youtube.com/..." 
                value={url}
                onChange={e => setUrl(e.target.value)}
              />
            </div>
          </div>
          
          <div className="p-4 bg-neutral-50 rounded-lg border border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-neutral-100 transition-colors">
            <FileUp size={24} className="text-muted" />
            <span className="text-xs font-medium text-muted">Upload PDF, Image or Text</span>
          </div>
          
          <div className="flex gap-3 mt-4">
            <Button variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button variant="primary" className="flex-1" onClick={() => onSubmit(name, url)} disabled={!name}>Create Project</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

// --- Main App ---

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProjects();
    // Poll for status updates
    const interval = setInterval(fetchProjects, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('./api/projects');
      const data = await res.json();
      setProjects(data);
      
      // Update selected project if it's currently viewed
      if (selectedProject) {
        const updated = data.find(p => p.id === selectedProject.id);
        if (updated && updated.status !== selectedProject.status) {
          setSelectedProject(updated);
        }
      }
    } catch (err) {
      console.error("Failed to fetch projects", err);
    }
  };

  const createProject = async (name, url) => {
    try {
      const res = await fetch('./api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, source_url: url })
      });
      const data = await res.json();
      setProjects(prev => [data, ...prev]);
      setIsModalOpen(false);
      setSelectedProject(data);
    } catch (err) {
      console.error("Failed to create project", err);
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setSelectedProject(null); }} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-canvas">
        {selectedProject ? (
          <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />
        ) : (
          <>
            <Topbar 
              title={activeTab === 'dashboard' ? 'Overview' : activeTab === 'strategies' ? 'All Strategies' : 'Knowledge Base'} 
              actions={
                <div className="relative">
                  <Search size={16} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input className="input pl-8 w-64 bg-neutral-100 border-none" placeholder="Search strategy blueprints..." />
                </div>
              }
            />
            <div className="flex-1 overflow-y-auto">
              {activeTab === 'dashboard' && (
                <Dashboard 
                  projects={projects} 
                  onCreateProject={() => setIsModalOpen(true)} 
                  onSelectProject={setSelectedProject}
                />
              )}
              {activeTab === 'strategies' && (
                <div className="p-8">
                  <h2 className="text-xl font-bold mb-6">Trading Strategy Library</h2>
                  <div className="bg-surface border rounded-lg">
                    {/* Reuse table logic from Dashboard */}
                     <table className="table">
                      <thead>
                        <tr>
                          <th>Strategy Name</th>
                          <th>Status</th>
                          <th>Performance Score</th>
                          <th>Readiness</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map(p => {
                           const blueprint = p.blueprint ? JSON.parse(p.blueprint) : null;
                           return (
                            <tr key={p.id} className="cursor-pointer" onClick={() => setSelectedProject(p)}>
                              <td className="font-medium">{p.name}</td>
                              <td><Badge variant={p.status === 'completed' ? 'success' : 'warning'}>{p.status}</Badge></td>
                              <td>{blueprint ? <span className="font-mono">{blueprint.intelligence.score}%</span> : '-'}</td>
                              <td className="text-sm text-muted">{blueprint?.intelligence.readiness || 'N/A'}</td>
                            </tr>
                           )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      <CreateProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={createProject}
      />
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);
