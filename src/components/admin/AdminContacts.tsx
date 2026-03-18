import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Mail,
  Phone,
  Building,
  Calendar,
  Trash2,
  Check,
  Archive,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { api, Contact } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

export default function AdminContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notes, setNotes] = useState('');
  const { toast } = useToast();

  const fetchContacts = async () => {
    try {
      const { contacts, counts } = await api.getContacts();
      setContacts(contacts);
      setCounts(counts);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch messages',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleView = async (contact: Contact) => {
    try {
      const { contact: updated } = await api.getContact(contact._id);
      setSelectedContact(updated);
      setNotes(updated.notes || '');
      setDialogOpen(true);
      fetchContacts();
    } catch (error) {
      console.error('Failed to fetch contact:', error);
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      await api.updateContactStatus(id, status, notes);
      toast({ title: 'Success', description: 'Status updated' });
      fetchContacts();
      if (selectedContact?._id === id) {
        setSelectedContact({ ...selectedContact, status: status as Contact['status'] });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update status',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      await api.deleteContact(id);
      toast({ title: 'Success', description: 'Message deleted' });
      setDialogOpen(false);
      fetchContacts();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete message',
        variant: 'destructive',
      });
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.email.toLowerCase().includes(search.toLowerCase()) ||
      contact.subject.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || contact.status === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Messages</h1>
        <p className="text-muted-foreground">Manage contact form submissions</p>
      </div>

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="all">
            All ({contacts.length})
          </TabsTrigger>
          <TabsTrigger value="new" className="gap-2">
            New
            {counts.new > 0 && (
              <Badge variant="destructive" className="h-5 px-1.5 text-xs">
                {counts.new}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="read">Read ({counts.read || 0})</TabsTrigger>
          <TabsTrigger value="replied">Replied ({counts.replied || 0})</TabsTrigger>
          <TabsTrigger value="archived">Archived ({counts.archived || 0})</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search messages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredContacts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No messages found</p>
              </CardContent>
            </Card>
          ) : (
            filteredContacts.map((contact, index) => (
              <motion.div
                key={contact._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.03 }}
              >
                <Card
                  className={`cursor-pointer hover:border-primary/50 transition-colors ${
                    contact.status === 'new' ? 'border-l-4 border-l-primary' : ''
                  }`}
                  onClick={() => handleView(contact)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-medium">
                          {contact.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{contact.name}</h3>
                          {contact.status === 'new' && (
                            <span className="w-2 h-2 bg-primary rounded-full" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{contact.email}</p>
                        <p className="text-sm font-medium text-foreground mt-1">{contact.subject}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                          {contact.message}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(contact.createdAt).toLocaleDateString()}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full ${
                              contact.status === 'new'
                                ? 'bg-blue-500/10 text-blue-600'
                                : contact.status === 'replied'
                                ? 'bg-green-500/10 text-green-600'
                                : contact.status === 'archived'
                                ? 'bg-gray-500/10 text-gray-600'
                                : 'bg-yellow-500/10 text-yellow-600'
                            }`}
                          >
                            {contact.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Message Details</DialogTitle>
          </DialogHeader>
          {selectedContact && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {selectedContact.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedContact.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${selectedContact.email}`} className="hover:text-primary">
                      {selectedContact.email}
                    </a>
                  </div>
                  {selectedContact.phone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      {selectedContact.phone}
                    </div>
                  )}
                  {selectedContact.company && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="w-4 h-4" />
                      {selectedContact.company}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-muted rounded-xl">
                <p className="font-medium text-foreground mb-2">{selectedContact.subject}</p>
                <p className="text-muted-foreground whitespace-pre-wrap">{selectedContact.message}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Internal Notes</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes about this contact..."
                  rows={3}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleUpdateStatus(selectedContact._id, 'replied')}
                  className="gap-1"
                >
                  <Check className="w-4 h-4" /> Mark Replied
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleUpdateStatus(selectedContact._id, 'archived')}
                  className="gap-1"
                >
                  <Archive className="w-4 h-4" /> Archive
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(selectedContact._id)}
                  className="gap-1 ml-auto"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Received on {new Date(selectedContact.createdAt).toLocaleString()}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
