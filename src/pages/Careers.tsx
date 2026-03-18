import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Briefcase, DollarSign, ArrowRight, Search, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SiteSettingsProvider, useSiteSettings } from '@/hooks/useSiteSettings';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContactButtons from '@/components/FloatingContactButtons';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface Job {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  salaryRange?: { min: number; max: number; currency: string };
  status: string;
  applicationEmail?: string;
  applicationUrl?: string;
  createdAt: string;
}

function CareersContent() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const { settings } = useSiteSettings();

 useEffect(() => {
  const fetchJobs = async () => {
    try {
      setLoading(true);
      
      // Build URL with optional filters
      let url = `${API_URL}/jobs/public`;
      const params = new URLSearchParams();
      
      if (selectedDept && selectedDept !== 'all') {
        params.append('department', selectedDept);
      }
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      console.log('Fetching from:', url);
      
      const res = await fetch(url);
      console.log('Response status:', res.status);
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      console.log('Jobs received:', data.jobs?.length || 0);
      
      setJobs(data.jobs || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };
  
  fetchJobs();
}, [selectedDept]); // Re-fetch when department changes

  const departments = ['all', ...new Set(jobs.map(j => j.department))];

  const filtered = jobs.filter(j => {
    const matchesSearch = j.title.toLowerCase().includes(search.toLowerCase());
    const matchesDept = selectedDept === 'all' || j.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4 border border-primary/20"
              whileHover={{ scale: 1.05 }}
            >
              🚀 Join Our Team
            </motion.span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">Build Your </span>
              <span className="gradient-text-animated">Career</span>
              <span className="ml-2">💼</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Join {settings.company_name} and work on cutting-edge projects with a team of {settings.stats.team_members} passionate professionals 🌍
            </p>

            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search positions..."
                className="pl-12 py-6 rounded-xl bg-muted/50 border-border"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Department Filter */}
      <section className="pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {departments.map(dept => (
              <motion.button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedDept === dept
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                }`}
              >
                {dept === 'all' ? '🏢 All Departments' : dept}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs List */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <span className="text-6xl block mb-4">🔍</span>
              <h3 className="text-xl font-semibold text-foreground mb-2">No open positions</h3>
              <p className="text-muted-foreground">
                {jobs.length === 0
                  ? 'Job postings will appear here once added from the admin panel.'
                  : 'Try adjusting your search or filter.'}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filtered.map((job, index) => (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="glass-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden card-shine"
                >
                  <div
                    className="p-6 cursor-pointer"
                    onClick={() => setExpandedJob(expandedJob === job._id ? null : job._id)}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><Building2 className="w-4 h-4" /> {job.department}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.type}</span>
                          {job.salaryRange && (
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {job.salaryRange.currency} {job.salaryRange.min.toLocaleString()} - {job.salaryRange.max.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedJob === job._id ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 text-primary" />
                      </motion.div>
                    </div>
                  </div>

                  {expandedJob === job._id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 border-t border-border/50"
                    >
                      <div className="pt-4 space-y-4">
                        <p className="text-muted-foreground">{job.description}</p>

                        {job.requirements.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">📋 Requirements</h4>
                            <ul className="space-y-1">
                              {job.requirements.map((req, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <span className="text-primary mt-1">✓</span> {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.responsibilities.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">🎯 Responsibilities</h4>
                            <ul className="space-y-1">
                              {job.responsibilities.map((resp, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <span className="text-primary mt-1">•</span> {resp}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="pt-4">
                          {job.applicationUrl ? (
                            <a href={job.applicationUrl} target="_blank" rel="noopener noreferrer">
                              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl">
                                🚀 Apply Now <ArrowRight className="ml-2 w-4 h-4" />
                              </Button>
                            </a>
                          ) : job.applicationEmail ? (
                            <a href={`mailto:${job.applicationEmail}?subject=Application for ${job.title}`}>
                              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl">
                                ✉️ Apply via Email <ArrowRight className="ml-2 w-4 h-4" />
                              </Button>
                            </a>
                          ) : (
                            <a href={`mailto:${settings.contact_email}?subject=Application for ${job.title}`}>
                              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl">
                                ✉️ Apply Now <ArrowRight className="ml-2 w-4 h-4" />
                              </Button>
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <FloatingContactButtons />
    </main>
  );
}

export default function Careers() {
  return (
    <ThemeProvider>
      <SiteSettingsProvider>
        <CareersContent />
      </SiteSettingsProvider>
    </ThemeProvider>
  );
}
