import { useState, useEffect, useMemo } from 'react';
import {
  Briefcase,
  Star,
  Search,
  Plus,
  Edit3,
  Share2,
  Phone,
  Send,
  MessageCircle,
  Mail,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Trash2,
  X,
} from 'lucide-react';
import {
  subscribePublishedCareerProfiles,
  fetchMyCareerProfile,
  saveCareerProfile,
  rateCareerProfile,
  subscribeProfileRatings,
  sendCareerMessage,
  subscribeCareerMessages,
  markCareerMessageRead,
  deleteCareerMessage,
} from '@/src/lib/career';
import type { CareerProfile, CareerRatingRecord, CareerExperience, CareerMessage } from '@/src/types/call';
import { useCalls } from '@/src/store/CallsContext';
import { CustomSelect } from '@/src/components/CustomSelect';

const CAREER_CATEGORIES = [
  'All',
  'Design & Creative',
  'Software & Tech',
  'Business & Finance',
  'Marketing & Media',
  'Engineering & Trades',
  'Education & Consulting',
];

function CareerAvatar({
  photoURL,
  name,
  className = "w-10 h-10 rounded-xl",
  textClassName = "text-base",
}: {
  photoURL?: string;
  name: string;
  className?: string;
  textClassName?: string;
}) {
  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [photoURL]);

  const validUrl = photoURL && typeof photoURL === 'string' && (photoURL.startsWith('http://') || photoURL.startsWith('https://') || photoURL.startsWith('data:image/'));

  if (validUrl && !imgError) {
    return (
      <img
        src={photoURL}
        alt={name}
        onError={() => setImgError(true)}
        className={`${className} object-cover shrink-0 border border-[#DDE4EA] dark:border-[var(--dark-border)]`}
      />
    );
  }

  return (
    <div className={`${className} bg-[#08246B]/10 dark:bg-white/10 text-[#08246B] dark:text-white font-bold flex items-center justify-center shrink-0 ${textClassName}`}>
      {name ? name.charAt(0).toUpperCase() : 'U'}
    </div>
  );
}

export function CareerTab() {
  const { authUser, showNotice, openAuthPrompt } = useCalls();
  const [profiles, setProfiles] = useState<CareerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'newest'>('rating');

  const [myProfile, setMyProfile] = useState<CareerProfile | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [viewProfile, setViewProfile] = useState<CareerProfile | null>(null);
  const [messages, setMessages] = useState<CareerMessage[]>([]);
  const [messagesModalOpen, setMessagesModalOpen] = useState(false);
  const [sendMessageTo, setSendMessageTo] = useState<{ uid: string; name: string } | null>(null);

  useEffect(() => {
    const unsub = subscribePublishedCareerProfiles(
      (list) => {
        setProfiles(list);
        setLoading(false);
      },
      () => {
        setLoading(false);
      },
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authUser || !authUser.emailVerified) {
      setMyProfile(null);
      setMessages([]);
      return;
    }
    fetchMyCareerProfile(authUser.uid).then((p) => {
      setMyProfile(p);
    });
    const unsubMsg = subscribeCareerMessages((list) => {
      setMessages(list);
    });
    return () => unsubMsg();
  }, [authUser]);

  const unreadCount = useMemo(() => {
    if (!authUser) return 0;
    return messages.filter((m) => m.recipientUid === authUser.uid && !m.read).length;
  }, [messages, authUser]);

  const filteredProfiles = useMemo(() => {
    let result = [...profiles];
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.bio.toLowerCase().includes(q) ||
          (p.location && p.location.toLowerCase().includes(q)),
      );
    }
    if (sortBy === 'rating') {
      result.sort((a, b) => b.ratingAvg - a.ratingAvg || b.ratingCount - a.ratingCount);
    } else {
      result.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    }
    return result;
  }, [profiles, selectedCategory, searchQuery, sortBy]);

  const handleOpenCreateOrEdit = () => {
    if (!authUser || !authUser.emailVerified) {
      openAuthPrompt('signin');
      return;
    }
    setEditModalOpen(true);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header & Search Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#08246B] to-[#123896] text-white p-4 sm:p-5 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold backdrop-blur-sm">
            <Briefcase size={12} className="text-[#FF6A00]" />
            Ethiopian Career Directory
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">
            Ethiopian Talent Hub
          </h1>
          <p className="text-xs text-slate-200 max-w-lg">
            Browse and hire verified professionals across Ethiopia or publish your career profile.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto md:ml-0">
          {authUser && authUser.emailVerified && (
            <button
              type="button"
              onClick={() => setMessagesModalOpen(true)}
              className="min-h-[38px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm transition-colors relative"
            >
              <MessageCircle size={15} className="text-[#FF6A00]" />
              Messages
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#FF6A00] text-[10px] font-bold text-white shadow">
                  {unreadCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleOpenCreateOrEdit}
            className="min-h-[38px] px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors whitespace-nowrap"
          >
            <Plus size={14} />
            {myProfile ? 'Edit Profile' : 'Create Profile'}
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-[var(--dark-surface)] p-3.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-sm">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, title, skill, or city (e.g. Graphic Designer, Addis Ababa)..."
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <CustomSelect
            value={sortBy}
            options={[
              { value: 'rating', label: 'Top Rated' },
              { value: 'newest', label: 'Recently Updated' },
            ]}
            onChange={(v) => setSortBy(v as 'rating' | 'newest')}
            ariaLabel="Sort profiles"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 touch-pan-x scroll-smooth [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-[#DDE4EA] dark:[&::-webkit-scrollbar-thumb]:bg-[#25272C] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        {CAREER_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#08246B] text-white dark:bg-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Profiles Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs text-[#4B5563]">Loading career directory...</div>
      ) : filteredProfiles.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
            <Briefcase size={24} />
          </div>
          <h3 className="text-sm font-bold text-[#08246B] dark:text-white">No career profiles found</h3>
          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-sm mx-auto">
            No professionals match your search or filter criteria. Be the first to publish your profile in this category!
          </p>
          <button
            type="button"
            onClick={handleOpenCreateOrEdit}
            className="px-4 py-2 rounded-xl bg-[#FF6A00] text-white text-xs font-semibold"
          >
            Create Your Profile
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredProfiles.map((profile) => (
            <div
              key={profile.uid}
              onClick={() => setViewProfile(profile)}
              className="group rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-col justify-between hover:border-[#FF6A00]/60 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CareerAvatar photoURL={profile.photoURL} name={profile.name} className="w-10 h-10 rounded-xl" />
                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-[#08246B] dark:text-white truncate group-hover:text-[#FF6A00] transition-colors flex items-center gap-1.5">
                        {profile.name}
                        <span title="Verified Professional Account">
                          <CheckCircle2 size={14} className="text-blue-500 fill-blue-500/15 shrink-0" />
                        </span>
                      </h2>
                      <p className="text-xs font-semibold text-[#FF6A00] truncate">{profile.title}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 px-2 py-1 rounded-lg shrink-0">
                    <Star size={13} className="text-[#FF6A00] fill-[#FF6A00]" />
                    <span className="text-xs font-mono font-bold text-[#08246B] dark:text-white">
                      {profile.ratingAvg.toFixed(1)}
                    </span>
                    <span className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      ({profile.ratingCount})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  <span>{profile.category}</span>
                  {profile.location && (
                    <>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {profile.location}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] line-clamp-2 leading-relaxed">
                  {profile.bio}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between text-xs font-semibold text-[#08246B] dark:text-white">
                <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {profile.experience.length} experience entries
                </span>
                <span className="text-[#FF6A00] group-hover:underline">View Profile &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Create Modal */}
      {editModalOpen && (
        <CareerProfileEditModal
          initialProfile={myProfile}
          onClose={() => setEditModalOpen(false)}
          onSaved={(updated) => {
            setMyProfile(updated);
            setEditModalOpen(false);
            showNotice('Career profile saved & published successfully!', 'success');
          }}
        />
      )}

      {/* View Profile Modal */}
      {viewProfile && (
        <CareerProfileDetailModal
          profile={viewProfile}
          onClose={() => setViewProfile(null)}
          isOwner={authUser?.uid === viewProfile.uid}
          onEdit={() => {
            setViewProfile(null);
            setEditModalOpen(true);
          }}
          onSendMessage={(uid, name) => {
            setViewProfile(null);
            setSendMessageTo({ uid, name });
          }}
        />
      )}

      {/* Messages Center Modal */}
      {messagesModalOpen && (
        <CareerMessagesCenterModal
          messages={messages}
          onClose={() => setMessagesModalOpen(false)}
          onReply={(recipientUid, recipientName) => {
            setSendMessageTo({ uid: recipientUid, name: recipientName });
          }}
        />
      )}

      {/* Send Message Modal */}
      {sendMessageTo && (
        <CareerMessageModal
          recipientUid={sendMessageTo.uid}
          recipientName={sendMessageTo.name}
          onClose={() => setSendMessageTo(null)}
        />
      )}
    </div>
  );
}

function CareerProfileEditModal({
  initialProfile,
  onClose,
  onSaved,
}: {
  initialProfile: CareerProfile | null;
  onClose: () => void;
  onSaved: (p: CareerProfile) => void;
}) {
  const { authUser, showNotice } = useCalls();
  const [name, setName] = useState(initialProfile?.name || authUser?.displayName || '');
  const [title, setTitle] = useState(initialProfile?.title || '');
  const [category, setCategory] = useState(initialProfile?.category || 'Design & Creative');
  const [bio, setBio] = useState(initialProfile?.bio || '');
  const [location, setLocation] = useState(initialProfile?.location || 'Addis Ababa');
  const [photoURL, setPhotoURL] = useState(initialProfile?.photoURL || authUser?.photoURL || '');
  const [published, setPublished] = useState(initialProfile ? initialProfile.published : true);

  const [portfolioInput, setPortfolioInput] = useState(initialProfile?.portfolioLinks.join('\n') || '');
  const [phone, setPhone] = useState(initialProfile?.contacts?.phone || '');
  const [telegram, setTelegram] = useState(initialProfile?.contacts?.telegram || '');
  const [whatsapp, setWhatsapp] = useState(initialProfile?.contacts?.whatsapp || '');
  const [email, setEmail] = useState(initialProfile?.contacts?.email || authUser?.email || '');

  const [experienceList, setExperienceList] = useState<CareerExperience[]>(
    initialProfile?.experience || [],
  );
  const [saving, setSaving] = useState(false);

  const handleAddExperience = () => {
    setExperienceList([
      ...experienceList,
      {
        id: Math.random().toString(36).slice(2, 8),
        role: '',
        company: '',
        period: '',
        highlights: '',
      },
    ]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotice('Image file size must be under 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSize = 250;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxSize) {
            height *= maxSize / width;
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width *= maxSize / height;
            height = maxSize;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setPhotoURL(dataUrl);
        showNotice('Profile picture uploaded successfully!', 'success');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !title.trim() || !bio.trim()) {
      showNotice('Name, title, and bio are required.');
      return;
    }
    setSaving(true);
    try {
      const portfolioLinks = portfolioInput
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      await saveCareerProfile({
        name: name.trim(),
        title: title.trim(),
        category,
        bio: bio.trim(),
        location: location.trim(),
        photoURL: photoURL.trim(),
        portfolioLinks,
        experience: experienceList,
        contacts: { phone, telegram, whatsapp, email },
        published,
      });

      const updatedProfile: CareerProfile = {
        uid: authUser!.uid,
        name: name.trim(),
        title: title.trim(),
        category,
        bio: bio.trim(),
        location: location.trim(),
        photoURL: photoURL.trim(),
        portfolioLinks,
        experience: experienceList,
        contacts: { phone, telegram, whatsapp, email },
        published,
        ratingAvg: initialProfile?.ratingAvg || 0,
        ratingCount: initialProfile?.ratingCount || 0,
        updatedAtMs: Date.now(),
      };
      onSaved(updatedProfile);
      showNotice('Career profile saved successfully!', 'success');
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overscroll-contain">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden flex flex-col max-h-[90dvh]">
        <div className="px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between shrink-0">
          <h2 className="text-sm font-bold text-[#08246B] dark:text-white">
            {initialProfile ? 'Edit Career Profile' : 'Create Career Profile'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 overflow-y-auto space-y-4 flex-1">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              Profile Picture (Upload Image or URL)
            </label>
            <div className="flex items-center gap-3.5">
              <CareerAvatar photoURL={photoURL} name={name || 'User'} className="w-14 h-14 rounded-2xl" textClassName="text-lg" />
              <div className="flex-1 space-y-2">
                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  maxLength={500}
                  className="w-full min-h-[38px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                />
                <div className="flex items-center gap-2">
                  <label className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#061847] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors">
                    Upload from Device
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                  {photoURL && (
                    <button
                      type="button"
                      onClick={() => setPhotoURL('')}
                      className="px-3 py-1.5 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 text-xs font-semibold transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Abebe Kebede"
                maxLength={120}
                required
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Professional Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior Graphic Designer"
                maxLength={120}
                required
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Category
              </label>
              <CustomSelect
                value={category}
                options={CAREER_CATEGORIES.filter((c) => c !== 'All').map((c) => ({ value: c, label: c }))}
                onChange={(v) => setCategory(v)}
                ariaLabel="Category"
                fullWidth
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Addis Ababa / Remote"
                maxLength={100}
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="w-4 h-4 rounded text-[#FF6A00] focus:ring-[#FF6A00]"
                />
                <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                  Publish Profile
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              Bio / Services Summary *
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Describe your expertise, software skills, years of experience, and what kind of projects or clients you take on..."
              rows={3}
              maxLength={600}
              required
              className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Portfolio Links (one per line, https://)
              </label>
              <textarea
                value={portfolioInput}
                onChange={(e) => setPortfolioInput(e.target.value)}
                placeholder="https://behance.net/username&#10;https://github.com/username"
                rows={3}
                className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Public Contacts
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="min-h-[36px] px-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                />
                <input
                  type="text"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  placeholder="Telegram @handle"
                  className="min-h-[36px] px-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                />
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="WhatsApp number"
                  className="min-h-[36px] px-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className="min-h-[36px] px-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-[#08246B] dark:text-white">Professional Experience</h3>
              <button
                type="button"
                onClick={handleAddExperience}
                className="px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:bg-[#FF6A00] hover:text-white transition-colors"
              >
                + Add Experience
              </button>
            </div>

            {experienceList.map((ex, idx) => (
              <div
                key={ex.id}
                className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2 relative"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={ex.role}
                    onChange={(e) => {
                      const updated = [...experienceList];
                      updated[idx].role = e.target.value;
                      setExperienceList(updated);
                    }}
                    placeholder="Role (e.g. Lead Designer)"
                    className="min-h-[36px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                  />
                  <input
                    type="text"
                    value={ex.company}
                    onChange={(e) => {
                      const updated = [...experienceList];
                      updated[idx].company = e.target.value;
                      setExperienceList(updated);
                    }}
                    placeholder="Company / Client"
                    className="min-h-[36px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={ex.period}
                      onChange={(e) => {
                        const updated = [...experienceList];
                        updated[idx].period = e.target.value;
                        setExperienceList(updated);
                      }}
                      placeholder="2023 – Present"
                      className="min-h-[36px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => setExperienceList(experienceList.filter((_, i) => i !== idx))}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white disabled:opacity-50"
            >
              {saving ? 'Publishing...' : 'Save & Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CareerProfileDetailModal({
  profile,
  onClose,
  isOwner,
  onEdit,
  onSendMessage,
}: {
  profile: CareerProfile;
  onClose: () => void;
  isOwner: boolean;
  onEdit: () => void;
  onSendMessage: (uid: string, name: string) => void;
}) {
  const { authUser, showNotice, openAuthPrompt } = useCalls();
  const [ratings, setRatings] = useState<CareerRatingRecord[]>([]);
  const [myRating, setMyRating] = useState<number>(5);
  const [myReview, setMyReview] = useState<string>('');
  const [submittingRating, setSubmittingRating] = useState(false);

  useEffect(() => {
    const unsub = subscribeProfileRatings(profile.uid, (list) => {
      setRatings(list);
      if (authUser) {
        const existing = list.find((r) => r.raterUid === authUser.uid);
        if (existing) {
          setMyRating(existing.rating);
          setMyReview(existing.review || '');
        }
      }
    });
    return () => unsub();
  }, [profile.uid, authUser]);

  const handleRateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser || !authUser.emailVerified) {
      openAuthPrompt('signin');
      return;
    }
    if (isOwner) {
      showNotice('You cannot rate your own profile.');
      return;
    }

    setSubmittingRating(true);
    try {
      await rateCareerProfile({
        profileUid: profile.uid,
        rating: myRating,
        review: myReview,
      });
      showNotice('Rating submitted successfully!', 'success');
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to submit rating');
    } finally {
      setSubmittingRating(false);
    }
  };

  const handleShare = async () => {
    const shareText = `Check out ${profile.name} (${profile.title}) on Call Analyzer - ETH Career Directory! ★ ${profile.ratingAvg.toFixed(1)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: profile.name, text: shareText, url: window.location.href });
        return;
      } catch {
        // Fallback
      }
    }
    await navigator.clipboard.writeText(window.location.href);
    showNotice('Profile link copied to clipboard!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overscroll-contain">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden flex flex-col max-h-[90dvh]">
        <div className="px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between shrink-0 bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]">
          <div className="flex items-center gap-3 min-w-0">
            <CareerAvatar photoURL={profile.photoURL} name={profile.name} className="w-11 h-11 rounded-2xl" textClassName="text-base" />
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white flex items-center gap-1.5 truncate">
                {profile.name}
                <span title="Verified Professional Account">
                  <CheckCircle2 size={15} className="text-blue-500 fill-blue-500/15 shrink-0" />
                </span>
              </h2>
              <p className="text-xs font-semibold text-[#FF6A00] truncate">{profile.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isOwner && (
              <button
                type="button"
                onClick={() => {
                  if (!authUser || !authUser.emailVerified) {
                    openAuthPrompt('signin');
                    return;
                  }
                  onSendMessage(profile.uid, profile.name);
                }}
                className="min-h-[36px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm"
              >
                <MessageCircle size={14} />
                Send Message
              </button>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 hover:border-[#FF6A00]"
            >
              <Share2 size={14} />
              Share
            </button>
            {isOwner && (
              <button
                type="button"
                onClick={onEdit}
                className="min-h-[36px] px-3 rounded-xl bg-[#FF6A00] text-xs font-semibold text-white flex items-center gap-1.5"
              >
                <Edit3 size={14} />
                Edit
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* Quick Stats & Contacts */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                  Category
                </span>
                <span className="text-xs font-bold text-[#08246B] dark:text-white">{profile.category}</span>
              </div>
              {profile.location && (
                <div>
                  <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                    Location
                  </span>
                  <span className="text-xs font-bold text-[#08246B] dark:text-white">{profile.location}</span>
                </div>
              )}
              <div>
                <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                  Rating
                </span>
                <span className="text-xs font-bold text-[#FF6A00] flex items-center gap-1">
                  <Star size={13} className="fill-[#FF6A00]" />
                  {profile.ratingAvg.toFixed(1)} ({profile.ratingCount} ratings)
                </span>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="flex items-center gap-2">
              {profile.contacts?.phone && (
                <a
                  href={`tel:${profile.contacts.phone}`}
                  className="min-h-[36px] px-3 rounded-xl bg-[#08246B] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#061847]"
                >
                  <Phone size={13} />
                  Call
                </a>
              )}
              {profile.contacts?.telegram && (
                <a
                  href={`https://t.me/${profile.contacts.telegram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[36px] px-3 rounded-xl bg-[#229ED9] text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Send size={13} />
                  Telegram
                </a>
              )}
              {profile.contacts?.whatsapp && (
                <a
                  href={`https://wa.me/${profile.contacts.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[36px] px-3 rounded-xl bg-[#25D366] text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </a>
              )}
              {profile.contacts?.email && (
                <a
                  href={`mailto:${profile.contacts.email}`}
                  className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5"
                >
                  <Mail size={13} />
                  Email
                </a>
              )}
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
              About / Services
            </h3>
            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed whitespace-pre-wrap">
              {profile.bio}
            </p>
          </div>

          {/* Portfolio Links */}
          {profile.portfolioLinks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
                Portfolio & Works
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.portfolioLinks.map((link) => (
                  <a
                    key={link}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[36px] px-3.5 py-2 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-semibold flex items-center gap-2 hover:underline"
                  >
                    <ExternalLink size={13} />
                    {link.replace(/^https?:\/\//, '')}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {profile.experience.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
                Professional Experience
              </h3>
              <div className="space-y-2">
                {profile.experience.map((ex) => (
                  <div
                    key={ex.id}
                    className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-[#08246B] dark:text-white">{ex.role}</h4>
                      <span className="text-[11px] font-mono text-[#FF6A00]">{ex.period}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {ex.company}
                    </p>
                    {ex.highlights && (
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] pt-1">
                        {ex.highlights}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ratings & Reviews Section */}
          <div className="space-y-3 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
            <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
              Ratings & Reviews ({ratings.length})
            </h3>

            {!isOwner && (
              <form
                onSubmit={handleRateSubmit}
                className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">Rate this professional:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setMyRating(star)}
                        className="p-1 text-[#FF6A00]"
                      >
                        <Star size={18} className={star <= myRating ? 'fill-[#FF6A00]' : 'text-[#CBD5E1]'} />
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={myReview}
                  onChange={(e) => setMyReview(e.target.value)}
                  placeholder="Leave a short review (optional)..."
                  maxLength={300}
                  className="w-full min-h-[38px] px-3 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingRating}
                    className="px-4 py-1.5 rounded-lg bg-[#FF6A00] text-white text-xs font-semibold disabled:opacity-50"
                  >
                    {submittingRating ? 'Submitting...' : 'Submit Rating'}
                  </button>
                </div>
              </form>
            )}

            {ratings.length === 0 ? (
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] italic">
                No ratings or reviews yet. Be the first to rate!
              </p>
            ) : (
              <div className="space-y-2">
                {ratings.map((r) => (
                  <div
                    key={r.raterUid}
                    className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            className={s <= r.rating ? 'text-[#FF6A00] fill-[#FF6A00]' : 'text-[#CBD5E1]'}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-[#4B5563]">
                        {new Date(r.createdAtMs).toLocaleDateString()}
                      </span>
                    </div>
                    {r.review && (
                      <p className="text-xs text-[#08246B] dark:text-white pt-0.5">{r.review}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CareerMessageModal({
  recipientUid,
  recipientName,
  onClose,
}: {
  recipientUid: string;
  recipientName: string;
  onClose: () => void;
}) {
  const { showNotice } = useCalls();
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !text.trim()) {
      showNotice('Subject and message text are required.');
      return;
    }
    setSending(true);
    try {
      await sendCareerMessage({
        recipientUid,
        recipientName,
        subject: subject.trim(),
        text: text.trim(),
      });
      showNotice('Message sent successfully!', 'success');
      onClose();
    } catch (err: any) {
      showNotice(err?.message || 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center font-bold">
              <MessageCircle size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white">Message Professional</h2>
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">To: {recipientName}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1 text-[#8A93A0] hover:text-[#08246B]">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Design Project Inquiry"
              maxLength={100}
              required
              className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Message</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your professional inquiry or project details here..."
              rows={4}
              maxLength={800}
              required
              className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={sending}
              className="px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold shadow-md disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CareerMessagesCenterModal({
  messages,
  onClose,
  onReply,
}: {
  messages: CareerMessage[];
  onClose: () => void;
  onReply: (recipientUid: string, recipientName: string) => void;
}) {
  const { authUser, showNotice } = useCalls();
  const [activeTab, setActiveTab] = useState<'inbox' | 'outbox'>('inbox');
  const myUid = authUser?.uid;

  const inbox = messages.filter((m) => m.recipientUid === myUid);
  const outbox = messages.filter((m) => m.senderUid === myUid);
  const currentList = activeTab === 'inbox' ? inbox : outbox;

  useEffect(() => {
    if (activeTab === 'inbox') {
      inbox.forEach((m) => {
        if (!m.read) {
          markCareerMessageRead(m.id);
        }
      });
    }
  }, [activeTab, messages]);

  const handleDelete = async (id: string) => {
    try {
      await deleteCareerMessage(id);
      showNotice('Message deleted.');
    } catch {
      showNotice('Failed to delete message.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#08246B]/10 text-[#08246B] dark:text-white flex items-center justify-center font-bold">
              <MessageCircle size={18} className="text-[#FF6A00]" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white">Career Messages Center</h2>
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Manage your inquiries (Inbox & Outbox)</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1 text-[#8A93A0] hover:text-[#08246B]">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] pb-3 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('inbox')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'inbox'
                ? 'bg-[#08246B] text-white dark:bg-[#FF6A00]'
                : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-slate-100'
            }`}
          >
            Inbox ({inbox.length})
            {inbox.filter((m) => !m.read).length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#FF6A00] text-[10px] text-white font-bold">
                {inbox.filter((m) => !m.read).length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('outbox')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeTab === 'outbox'
                ? 'bg-[#08246B] text-white dark:bg-[#FF6A00]'
                : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-slate-100'
            }`}
          >
            Outbox ({outbox.length})
          </button>
        </div>

        {/* Message List */}
        <div className="space-y-3 overflow-y-auto flex-1 pr-1">
          {currentList.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <MessageCircle size={32} className="mx-auto text-[#8A93A0]" />
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] italic">
                No messages in {activeTab}.
              </p>
            </div>
          ) : (
            currentList.map((m) => (
              <div
                key={m.id}
                className={`p-3.5 rounded-xl border transition-all space-y-2 ${
                  !m.read && activeTab === 'inbox'
                    ? 'bg-[#FFF0E6]/40 dark:bg-[#FF6A00]/10 border-[#FF6A00]/50'
                    : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#08246B] dark:text-white">
                      {activeTab === 'inbox' ? `From: ${m.senderName}` : `To: ${m.recipientName}`}
                    </span>
                    {!m.read && activeTab === 'inbox' && (
                      <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-[9px] font-bold text-white uppercase">
                        New
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-[#4B5563]">
                    {new Date(m.createdAtMs).toLocaleString()}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#FF6A00]">{m.subject}</h4>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] pt-1 whitespace-pre-wrap leading-relaxed">
                    {m.text}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {activeTab === 'inbox' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onReply(m.senderUid, m.senderName);
                      }}
                      className="px-3 py-1 rounded-lg bg-[#08246B] text-white text-[11px] font-semibold flex items-center gap-1 hover:bg-[#061847]"
                    >
                      <Send size={11} /> Reply
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                    title="Delete Message"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
