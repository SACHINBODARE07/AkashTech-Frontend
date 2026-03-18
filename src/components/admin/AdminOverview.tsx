import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Video,
  Briefcase,
  Mail,
  TrendingUp,
  Eye,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api, BlogPost, Contact, Job, Video as VideoType } from '@/lib/api';

interface Stats {
  posts: number;
  videos: number;
  jobs: number;
  messages: number;
  newMessages: number;
  recentPosts: BlogPost[];
  recentContacts: Contact[];
}

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats>({
    posts: 0,
    videos: 0,
    jobs: 0,
    messages: 0,
    newMessages: 0,
    recentPosts: [],
    recentContacts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [postsRes, videosRes, jobsRes, contactsRes] = await Promise.all([
          api.getBlogPosts(),
          api.getVideos(),
          api.getJobs(),
          api.getContacts(),
        ]);

        setStats({
          posts: postsRes.posts.length,
          videos: videosRes.videos.length,
          jobs: jobsRes.jobs.filter((j: Job) => j.status === 'open').length,
          messages: contactsRes.contacts.length,
          newMessages: contactsRes.counts?.new || 0,
          recentPosts: postsRes.posts.slice(0, 5),
          recentContacts: contactsRes.contacts.slice(0, 5),
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Blog Posts',
      value: stats.posts,
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Videos',
      value: stats.videos,
      icon: Video,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Open Jobs',
      value: stats.jobs,
      icon: Briefcase,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
    },
    {
      title: 'Messages',
      value: stats.messages,
      icon: Mail,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
      badge: stats.newMessages > 0 ? stats.newMessages : undefined,
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} style={{ color: stat.color.includes('blue') ? '#3b82f6' : stat.color.includes('purple') ? '#a855f7' : stat.color.includes('green') ? '#22c55e' : '#f97316' }} />
                  </div>
                </div>
                {stat.badge && (
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-destructive text-destructive-foreground text-xs font-medium rounded-full">
                    {stat.badge} new
                  </span>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Posts</CardTitle>
            <a
              href="/akashtech-admin-panel/blog"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-4 h-4" />
            </a>
          </CardHeader>
          <CardContent>
            {stats.recentPosts.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No posts yet</p>
            ) : (
              <div className="space-y-4">
                {stats.recentPosts.map((post) => (
                  <div
                    key={post._id}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{post.title}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {post.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        post.status === 'published'
                          ? 'bg-green-500/10 text-green-600'
                          : 'bg-yellow-500/10 text-yellow-600'
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Messages */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Messages</CardTitle>
            <a
              href="/akashtech-admin-panel/contacts"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-4 h-4" />
            </a>
          </CardHeader>
          <CardContent>
            {stats.recentContacts.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No messages yet</p>
            ) : (
              <div className="space-y-4">
                {stats.recentContacts.map((contact) => (
                  <div
                    key={contact._id}
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-medium">
                        {contact.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{contact.name}</p>
                        {contact.status === 'new' && (
                          <span className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{contact.subject}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="/akashtech-admin-panel/blog"
              className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-center"
            >
              <FileText className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-medium text-foreground">New Post</p>
            </a>
            <a
              href="/akashtech-admin-panel/videos"
              className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-center"
            >
              <Video className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-medium text-foreground">Add Video</p>
            </a>
            <a
              href="/akashtech-admin-panel/jobs"
              className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-center"
            >
              <Briefcase className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-medium text-foreground">Post Job</p>
            </a>
            <a
              href="/akashtech-admin-panel/settings"
              className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-center"
            >
              <TrendingUp className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-medium text-foreground">Site Settings</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
