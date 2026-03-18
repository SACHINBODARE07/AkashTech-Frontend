import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Save,
  Upload,
  Globe,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Github,
  Instagram,
  Plus,
  Trash2,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { api, Setting } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface ClientItem {
  name: string;
  logo: string;
}

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [branding, setBranding] = useState({
    company_name: '',
    tagline: '',
    logo: '',
    favicon: '',
  });
  const [contact, setContact] = useState({
    contact_email: '',
    contact_phone: '',
    address: '',
    whatsapp_number: '',
  });
  const [social, setSocial] = useState({
    twitter: '',
    linkedin: '',
    github: '',
    instagram: '',
  });
  const [clients, setClients] = useState<ClientItem[]>([]);
  const { toast } = useToast();

  const fetchSettings = async () => {
    try {
      const { settings } = await api.getSettings();
      
      settings.forEach((setting: Setting) => {
        switch (setting.key) {
          case 'company_name':
            setBranding(prev => ({ ...prev, company_name: setting.value as string }));
            break;
          case 'tagline':
            setBranding(prev => ({ ...prev, tagline: setting.value as string }));
            break;
          case 'logo':
            setBranding(prev => ({ ...prev, logo: setting.value as string }));
            break;
          case 'favicon':
            setBranding(prev => ({ ...prev, favicon: setting.value as string }));
            break;
          case 'contact_email':
            setContact(prev => ({ ...prev, contact_email: setting.value as string }));
            break;
          case 'contact_phone':
            setContact(prev => ({ ...prev, contact_phone: setting.value as string }));
            break;
          case 'address':
            setContact(prev => ({ ...prev, address: setting.value as string }));
            break;
          case 'whatsapp_number':
            setContact(prev => ({ ...prev, whatsapp_number: setting.value as string }));
            break;
          case 'social_links':
            const links = setting.value as Record<string, string>;
            setSocial({
              twitter: links.twitter || '',
              linkedin: links.linkedin || '',
              github: links.github || '',
              instagram: links.instagram || '',
            });
            break;
          case 'clients_list':
            if (Array.isArray(setting.value)) {
              setClients(setting.value as ClientItem[]);
            }
            break;
        }
      });
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSaveBranding = async () => {
    setSaving(true);
    try {
      await Promise.all([
        api.updateSetting('company_name', branding.company_name, 'branding'),
        api.updateSetting('tagline', branding.tagline, 'branding'),
      ]);
      toast({ title: 'Success', description: 'Branding settings saved' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save settings', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveContact = async () => {
    setSaving(true);
    try {
      await Promise.all([
        api.updateSetting('contact_email', contact.contact_email, 'contact'),
        api.updateSetting('contact_phone', contact.contact_phone, 'contact'),
        api.updateSetting('address', contact.address, 'contact'),
        api.updateSetting('whatsapp_number', contact.whatsapp_number, 'contact'),
      ]);
      toast({ title: 'Success', description: 'Contact settings saved' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save settings', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSocial = async () => {
    setSaving(true);
    try {
      await api.updateSetting('social_links', social, 'social');
      toast({ title: 'Success', description: 'Social links saved' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save settings', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveClients = async () => {
    setSaving(true);
    try {
      await api.updateSetting('clients_list', clients, 'general');
      toast({ title: 'Success', description: 'Clients list saved' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save clients', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (type: 'logo' | 'favicon', file: File) => {
    try {
      const { url } = await api.uploadFile(file, type);
      if (type === 'logo') {
        setBranding(prev => ({ ...prev, logo: url }));
      } else {
        setBranding(prev => ({ ...prev, favicon: url }));
      }
      toast({ title: 'Success', description: `${type} uploaded successfully` });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to upload file', variant: 'destructive' });
    }
  };

  const handleClientLogoUpload = async (index: number, file: File) => {
    try {
      const { url } = await api.uploadFile(file, 'clients');
      setClients(prev => prev.map((c, i) => i === index ? { ...c, logo: url } : c));
      toast({ title: 'Success', description: 'Client logo uploaded' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to upload logo', variant: 'destructive' });
    }
  };

  const addClient = () => {
    setClients(prev => [...prev, { name: '', logo: '' }]);
  };

  const removeClient = (index: number) => {
    setClients(prev => prev.filter((_, i) => i !== index));
  };

  const updateClient = (index: number, field: keyof ClientItem, value: string) => {
    setClients(prev => prev.map((c, i) => i === index ? { ...c, [field]: value } : c));
  };

  const handleInitSettings = async () => {
    try {
      await api.initSettings();
      toast({ title: 'Success', description: 'Default settings initialized' });
      fetchSettings();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to initialize settings', variant: 'destructive' });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your website configuration</p>
        </div>
        <Button variant="outline" onClick={handleInitSettings}>
          Initialize Defaults
        </Button>
      </div>

      <Tabs defaultValue="branding">
        <TabsList>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="contact">Contact Info</TabsTrigger>
          <TabsTrigger value="social">Social Links</TabsTrigger>
          <TabsTrigger value="clients">Clients</TabsTrigger>
        </TabsList>

        <TabsContent value="branding" className="mt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader><CardTitle>Branding Settings</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="company_name">Company Name</Label>
                    <Input id="company_name" value={branding.company_name} onChange={(e) => setBranding({ ...branding, company_name: e.target.value })} placeholder="AkashTech" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input id="tagline" value={branding.tagline} onChange={(e) => setBranding({ ...branding, tagline: e.target.value })} placeholder="Building Tomorrow's Technology Today" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Logo</Label>
                    <div className="flex items-center gap-4">
                      {branding.logo && <img src={branding.logo} alt="Logo" className="w-16 h-16 object-contain rounded-lg border" />}
                      <label className="flex items-center gap-2 px-4 py-2 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                        <Upload className="w-4 h-4" /><span className="text-sm">Upload Logo</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) handleFileUpload('logo', file); }} />
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Favicon</Label>
                    <div className="flex items-center gap-4">
                      {branding.favicon && <img src={branding.favicon} alt="Favicon" className="w-8 h-8 object-contain rounded border" />}
                      <label className="flex items-center gap-2 px-4 py-2 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                        <Upload className="w-4 h-4" /><span className="text-sm">Upload Favicon</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) handleFileUpload('favicon', file); }} />
                      </label>
                    </div>
                  </div>
                </div>
                <Button onClick={handleSaveBranding} disabled={saving} className="gap-2">
                  <Save className="w-4 h-4" />{saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="contact" className="mt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader><CardTitle>Contact Information</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="contact_email" className="flex items-center gap-2"><Mail className="w-4 h-4" /> Email</Label>
                  <Input id="contact_email" type="email" value={contact.contact_email} onChange={(e) => setContact({ ...contact, contact_email: e.target.value })} placeholder="hello@akashtech.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact_phone" className="flex items-center gap-2"><Phone className="w-4 h-4" /> Phone</Label>
                  <Input id="contact_phone" value={contact.contact_phone} onChange={(e) => setContact({ ...contact, contact_phone: e.target.value })} placeholder="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="whatsapp_number" className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp Number</Label>
                  <Input id="whatsapp_number" value={contact.whatsapp_number} onChange={(e) => setContact({ ...contact, whatsapp_number: e.target.value })} placeholder="+91 98765 43210" />
                  <p className="text-xs text-muted-foreground">Include country code. This powers the floating WhatsApp button.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address" className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Address</Label>
                  <Input id="address" value={contact.address} onChange={(e) => setContact({ ...contact, address: e.target.value })} placeholder="Bangalore, India" />
                </div>
                <Button onClick={handleSaveContact} disabled={saving} className="gap-2">
                  <Save className="w-4 h-4" />{saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="social" className="mt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader><CardTitle>Social Media Links</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="twitter" className="flex items-center gap-2"><Twitter className="w-4 h-4" /> Twitter</Label>
                    <Input id="twitter" value={social.twitter} onChange={(e) => setSocial({ ...social, twitter: e.target.value })} placeholder="https://twitter.com/akashtech" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedin" className="flex items-center gap-2"><Linkedin className="w-4 h-4" /> LinkedIn</Label>
                    <Input id="linkedin" value={social.linkedin} onChange={(e) => setSocial({ ...social, linkedin: e.target.value })} placeholder="https://linkedin.com/company/akashtech" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="github" className="flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</Label>
                    <Input id="github" value={social.github} onChange={(e) => setSocial({ ...social, github: e.target.value })} placeholder="https://github.com/akashtech" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagram" className="flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</Label>
                    <Input id="instagram" value={social.instagram} onChange={(e) => setSocial({ ...social, instagram: e.target.value })} placeholder="https://instagram.com/akashtech" />
                  </div>
                </div>
                <Button onClick={handleSaveSocial} disabled={saving} className="gap-2">
                  <Save className="w-4 h-4" />{saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="clients" className="mt-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>🤝 Clients / Partners</CardTitle>
                  <Button onClick={addClient} size="sm" className="gap-2">
                    <Plus className="w-4 h-4" /> Add Client
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">Manage logos shown in the "Trusted by Companies" section</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {clients.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No clients added yet. Click "Add Client" to start.</p>
                )}
                {clients.map((client, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-xl bg-muted/20">
                    <div className="flex-shrink-0">
                      {client.logo && (client.logo.startsWith('http') || client.logo.startsWith('/')) ? (
                        <img src={client.logo} alt={client.name} className="w-14 h-14 object-contain rounded-lg border" />
                      ) : (
                        <div className="w-14 h-14 rounded-lg border border-dashed flex items-center justify-center text-muted-foreground text-xs">No logo</div>
                      )}
                    </div>
                    <div className="flex-1 grid sm:grid-cols-2 gap-3">
                      <Input value={client.name} onChange={(e) => updateClient(index, 'name', e.target.value)} placeholder="Company Name" />
                      <Input value={client.logo} onChange={(e) => updateClient(index, 'logo', e.target.value)} placeholder="Logo URL (or upload)" />
                    </div>
                    <label className="flex-shrink-0 flex items-center gap-1 px-3 py-2 border border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors text-sm">
                      <Upload className="w-4 h-4" /> Upload
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) handleClientLogoUpload(index, file); }} />
                    </label>
                    <Button variant="ghost" size="icon" onClick={() => removeClient(index)} className="text-destructive hover:text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button onClick={handleSaveClients} disabled={saving} className="gap-2 mt-4">
                  <Save className="w-4 h-4" />{saving ? 'Saving...' : 'Save Clients'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
